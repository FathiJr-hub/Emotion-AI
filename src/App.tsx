import { useCamera } from './hooks/useCamera';
import { useEmotionDetection } from './hooks/useEmotionDetection';
import { CameraView } from './components/CameraView';
import { EmotionDisplay } from './components/EmotionDisplay';
import { Brain } from 'lucide-react';

function App() {
  const { videoRef, isLoading, error, hasPermission, requestPermission } = useCamera();

  const { emotion, modelsLoaded, loadingModels, noFaceDetected } = useEmotionDetection(
    videoRef,
    hasPermission
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Emotion AI
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Real-time facial emotion recognition powered by AI
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Your privacy is protected - no data is stored or transmitted
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
          <div className="space-y-4">
            <CameraView
              videoRef={videoRef}
              hasPermission={hasPermission}
              isLoading={isLoading}
              error={error}
              onRequestPermission={requestPermission}
              loadingModels={loadingModels}
            />

            {hasPermission && modelsLoaded && (
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="font-medium">Detection Active</span>
                  <span className="text-gray-400">•</span>
                  <span>Analyzing in real-time</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-center">
            <div className="w-full bg-white rounded-2xl p-8 md:p-10 shadow-xl border border-gray-200">
              {!hasPermission ? (
                <div className="text-center space-y-4 py-12">
                  <div className="w-24 h-24 mx-auto rounded-full bg-gray-100 flex items-center justify-center">
                    <Brain className="w-12 h-12 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">
                      Ready to Start
                    </h3>
                    <p className="text-gray-500">
                      Enable your camera to begin emotion detection
                    </p>
                  </div>
                </div>
              ) : !modelsLoaded ? (
                <div className="text-center space-y-4 py-12">
                  <div className="w-24 h-24 mx-auto rounded-full bg-blue-50 flex items-center justify-center animate-pulse">
                    <Brain className="w-12 h-12 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">
                      Loading AI Models
                    </h3>
                    <p className="text-gray-500">Please wait a moment...</p>
                  </div>
                </div>
              ) : (
                <EmotionDisplay emotion={emotion} noFaceDetected={noFaceDetected} />
              )}
            </div>
          </div>
        </div>

        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>Built with face-api.js • Real-time browser-based AI</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
