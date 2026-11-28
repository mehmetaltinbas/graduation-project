export function LiveMainControls({
    cameras,
    cameraId,
    cameraReady,
    isDetecting,
    onStartCamera,
    onToggleDetection,
}) {
    return (
        <div className="flex w-full gap-3 sm:w-auto">
            {cameraReady ? (
                <select
                    value={cameraId ?? ""}
                    onChange={(e) => onStartCamera(e.target.value)}
                    disabled={isDetecting}
                    className="min-w-0 flex-1 sm:flex-none sm:max-w-64 truncate rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    {cameras.map((cam, i) => (
                        <option key={cam.deviceId || i} value={cam.deviceId} className="bg-black">
                            {cam.label || `Camera ${i + 1}`}
                        </option>
                    ))}
                </select>
            ) : (
                <button
                    onClick={() => onStartCamera(null)}
                    className="w-full sm:w-auto rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition-opacity hover:opacity-80"
                >
                    Enable Camera
                </button>
            )}

            {cameraReady && (
                <button
                    onClick={onToggleDetection}
                    className="w-40 shrink-0 whitespace-nowrap rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
                >
                    {isDetecting ? "Stop Detection" : "Start Detection"}
                </button>
            )}
        </div>
    );
}
