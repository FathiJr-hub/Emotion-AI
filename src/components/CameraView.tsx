import { Camera, Loader2 } from 'lucide-react';

interface CameraViewProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  hasPermission: boolean;
  isLoading: boolean;
  error: string | null;
  onRequestPermission: () => void;
  loadingModels: boolean;
}

export function CameraView({
  videoRef,
  hasPermission,
  isLoading,
  error,
  onRequestPermission,
  loadingModels,
}: CameraViewProps) {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
        <video
          ref={videoRef}
          className={`w-full h-full object-cover scale-x-[-1] ${
            hasPermission ? 'opacity-100' : 'opacity-0'
          } transition-opacity duration-500`}
          autoPlay
          playsInline
          muted
        />

        {!hasPermission && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
            <div className="text-center space-y-6 p-8">
              <div className="w-20 h-20 mx-auto rounded-full bg-white/10 flex items-center justify-center">
                <Camera className="w-10 h-10 text-white" />
              </div>

              {error ? (
                <>
                  <div className="space-y-2">
                    <p className="text-red-400 font-semibold">{error}</p>
                    <p className="text-gray-400 text-sm">
                      Please check your browser settings and try again
                    </p>
                  </div>
                  <button
                    onClick={onRequestPermission}
                    disabled={isLoading}
                    className="px-6 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Try Again
                  </button>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white">Camera Access Required</h3>
                    <p className="text-gray-300">
                      We need access to your camera to detect facial emotions
                    </p>
                    <p className="text-sm text-gray-400">
                      Your privacy is important - no images or videos are stored
                    </p>
                  </div>
                  <button
                    onClick={onRequestPermission}
                    disabled={isLoading || loadingModels}
                    className="px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center gap-2 mx-auto"
                  >
                    {isLoading || loadingModels ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {loadingModels ? 'Loading Models...' : 'Starting Camera...'}
                      </>
                    ) : (
                      <>
                        <Camera className="w-5 h-5" />
                        Enable Camera
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {hasPermission && loadingModels && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <div className="text-center space-y-4">
              <Loader2 className="w-12 h-12 text-white animate-spin mx-auto" />
              <p className="text-white font-medium">Loading AI models...</p>
            </div>
          </div>
        )}
      </div>

      {hasPermission && (
        <div className="absolute top-4 right-4 px-3 py-1 bg-red-500 rounded-full flex items-center gap-2 animate-pulse">
          <div className="w-2 h-2 bg-white rounded-full" />
          <span className="text-white text-sm font-medium">LIVE</span>
        </div>
      )}
    </div>
  );
}
