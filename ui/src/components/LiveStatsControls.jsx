import StatusBadge from "./StatusBadge";

export function LiveStatsControls({
    cameraReady,
    isDetecting,
    loading,
    hasError,
    lastLatencyMs,
    sentFrameCount,
    sessionSeconds,
    effectiveFps,
}) {
    if (!cameraReady) return null;

    return (
        <div className="grid grid-cols-2 items-center gap-x-3 gap-y-2 sm:flex sm:flex-wrap">
            <span className="inline-block shrink-0 sm:w-32 text-xs text-white/50">
                Frames sent: {sentFrameCount}
            </span>

            <span className="inline-block shrink-0 sm:w-40 text-xs text-white/50">
                Last latency: {lastLatencyMs === null ? "-" : `${lastLatencyMs}ms`}
            </span>

            <span className="inline-block shrink-0 sm:w-24 text-xs text-white/50">
                Session: {sessionSeconds}s
            </span>

            <span className="inline-block shrink-0 sm:w-32 text-xs text-white/50">
                Effective FPS: {effectiveFps}
            </span>

            <span className="col-span-2 inline-flex shrink-0 sm:w-50 justify-start">
                {/* isVideo gives the steady "Detecting" label (vs per-frame
                    "Processing" flicker), which fits the continuous live loop too. */}
                <StatusBadge
                    hasError={hasError}
                    loading={loading}
                    isVideo
                    isDetecting={isDetecting}
                />
            </span>
        </div>
    );
}
