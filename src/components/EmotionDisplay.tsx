import { Smile, Frown, Angry, Zap, Meh, Skull, AlertCircle } from 'lucide-react';
import { EmotionResult } from '../services/emotionDetection';

interface EmotionDisplayProps {
  emotion: EmotionResult | null;
  noFaceDetected: boolean;
}

const emotionConfig = {
  happy: {
    icon: Smile,
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
    label: 'Happy',
  },
  sad: {
    icon: Frown,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    label: 'Sad',
  },
  angry: {
    icon: Angry,
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
    label: 'Angry',
  },
  surprised: {
    icon: Zap,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
    label: 'Surprised',
  },
  neutral: {
    icon: Meh,
    color: 'text-gray-500',
    bgColor: 'bg-gray-500/10',
    borderColor: 'border-gray-500/30',
    label: 'Neutral',
  },
  disgusted: {
    icon: Skull,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    label: 'Disgusted',
  },
  fearful: {
    icon: AlertCircle,
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/30',
    label: 'Fearful',
  },
};

export function EmotionDisplay({ emotion, noFaceDetected }: EmotionDisplayProps) {
  if (noFaceDetected) {
    return (
      <div className="text-center space-y-4 animate-pulse">
        <div className="w-24 h-24 mx-auto rounded-full bg-gray-200 flex items-center justify-center">
          <AlertCircle className="w-12 h-12 text-gray-400" />
        </div>
        <div>
          <p className="text-gray-500 font-medium">No Face Detected</p>
          <p className="text-sm text-gray-400 mt-1">Position your face in front of the camera</p>
        </div>
      </div>
    );
  }

  if (!emotion) {
    return (
      <div className="text-center space-y-4">
        <div className="w-24 h-24 mx-auto rounded-full bg-gray-100 animate-pulse" />
        <p className="text-gray-500">Analyzing...</p>
      </div>
    );
  }

  const config = emotionConfig[emotion.emotion as keyof typeof emotionConfig];
  const Icon = config.icon;
  const confidence = Math.round(emotion.confidence * 100);

  return (
    <div className="text-center space-y-6 transition-all duration-500 ease-out">
      <div
        className={`w-32 h-32 mx-auto rounded-full ${config.bgColor} ${config.borderColor} border-4 flex items-center justify-center transition-all duration-500 transform hover:scale-105`}
      >
        <Icon className={`w-16 h-16 ${config.color} transition-all duration-500`} strokeWidth={2} />
      </div>

      <div className="space-y-2">
        <h2 className={`text-3xl font-bold ${config.color} transition-colors duration-500`}>
          {config.label}
        </h2>
        <div className="flex items-center justify-center gap-2">
          <div className="h-2 w-48 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full ${config.bgColor.replace('/10', '')} transition-all duration-500 ease-out`}
              style={{ width: `${confidence}%` }}
            />
          </div>
          <span className="text-sm font-medium text-gray-600">{confidence}%</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
        {Object.entries(emotion.allEmotions)
          .sort(([, a], [, b]) => b - a)
          .slice(0, 4)
          .map(([name, value]) => {
            const emotionConf = emotionConfig[name as keyof typeof emotionConfig];
            return (
              <div
                key={name}
                className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
              >
                <span className="text-sm font-medium text-gray-700 capitalize">{name}</span>
                <span className="text-xs text-gray-500">{Math.round(value * 100)}%</span>
              </div>
            );
          })}
      </div>
    </div>
  );
}
