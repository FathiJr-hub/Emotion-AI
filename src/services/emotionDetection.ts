import * as faceapi from 'face-api.js';

export interface EmotionResult {
  emotion: string;
  confidence: number;
  allEmotions: Record<string, number>;
}

let modelsLoaded = false;

export async function loadModels(): Promise<void> {
  if (modelsLoaded) return;

  const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model';

  try {
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
      faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
    ]);
    modelsLoaded = true;
  } catch (error) {
    console.error('Error loading models:', error);
    throw new Error('Failed to load face detection models');
  }
}

export async function detectEmotion(
  videoElement: HTMLVideoElement
): Promise<EmotionResult | null> {
  if (!modelsLoaded) {
    throw new Error('Models not loaded. Call loadModels() first.');
  }

  try {
    const detection = await faceapi
      .detectSingleFace(videoElement, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();

    if (!detection) {
      return null;
    }

    const expressions = detection.expressions;
    const emotions = expressions.asSortedArray();

    if (emotions.length === 0) {
      return null;
    }

    const topEmotion = emotions[0];

    return {
      emotion: topEmotion.expression,
      confidence: topEmotion.probability,
      allEmotions: {
        happy: expressions.happy,
        sad: expressions.sad,
        angry: expressions.angry,
        surprised: expressions.surprised,
        neutral: expressions.neutral,
        disgusted: expressions.disgusted,
        fearful: expressions.fearful,
      },
    };
  } catch (error) {
    console.error('Error detecting emotion:', error);
    return null;
  }
}

export function isModelsLoaded(): boolean {
  return modelsLoaded;
}
