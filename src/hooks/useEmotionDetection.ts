import { useEffect, useState, useRef, RefObject } from 'react';
import { detectEmotion, loadModels, EmotionResult } from '../services/emotionDetection';

interface UseEmotionDetectionReturn {
  emotion: EmotionResult | null;
  isDetecting: boolean;
  modelsLoaded: boolean;
  loadingModels: boolean;
  noFaceDetected: boolean;
}

export function useEmotionDetection(
  videoRef: RefObject<HTMLVideoElement>,
  enabled: boolean
): UseEmotionDetectionReturn {
  const [emotion, setEmotion] = useState<EmotionResult | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [loadingModels, setLoadingModels] = useState(false);
  const [noFaceDetected, setNoFaceDetected] = useState(false);
  const detectionIntervalRef = useRef<number | null>(null);
  const noFaceTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const initModels = async () => {
      setLoadingModels(true);
      try {
        await loadModels();
        setModelsLoaded(true);
      } catch (error) {
        console.error('Failed to load models:', error);
      } finally {
        setLoadingModels(false);
      }
    };

    initModels();
  }, []);

  useEffect(() => {
    if (!enabled || !modelsLoaded || !videoRef.current) {
      if (detectionIntervalRef.current) {
        clearInterval(detectionIntervalRef.current);
        detectionIntervalRef.current = null;
      }
      setIsDetecting(false);
      return;
    }

    setIsDetecting(true);

    const detect = async () => {
      if (!videoRef.current) return;
      
      try {
        const result = await detectEmotion(videoRef.current);

        if (result) {
          setEmotion(result);
          setNoFaceDetected(false);

          if (noFaceTimeoutRef.current) {
            clearTimeout(noFaceTimeoutRef.current);
            noFaceTimeoutRef.current = null;
          }
        } else {
          if (!noFaceTimeoutRef.current) {
            noFaceTimeoutRef.current = window.setTimeout(() => {
              setNoFaceDetected(true);
            }, 1500);
          }
        }
      } catch (error) {
        console.error('Detection error:', error);
      }
    };

    detectionIntervalRef.current = window.setInterval(detect, 100);

    return () => {
      if (detectionIntervalRef.current) {
        clearInterval(detectionIntervalRef.current);
      }
      if (noFaceTimeoutRef.current) {
        clearTimeout(noFaceTimeoutRef.current);
      }
    };
  }, [enabled, modelsLoaded, videoRef]);

  return {
    emotion,
    isDetecting,
    modelsLoaded,
    loadingModels,
    noFaceDetected,
  };
}
