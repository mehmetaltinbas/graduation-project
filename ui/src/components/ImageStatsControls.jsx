import StatusBadge from "./StatusBadge";

export function ImageStatsControls({
    file,
    loading,
    hasError,
    lastLatencyMs,
}) {
    if (!file) return null;

    return (
        <div className="grid grid-cols-2 items-center gap-x-3 gap-y-2 sm:flex sm:flex-wrap">
            <span className="inline-block shrink-0 sm:w-40 text-xs text-white/50">
                Last latency: {lastLatencyMs === null ? "-" : `${lastLatencyMs}ms`}
            </span>

            <span className="col-span-2 inline-flex shrink-0 sm:w-50 justify-start">
                <StatusBadge hasError={hasError} loading={loading} isVideo={false} />
            </span>
        </div>
    );
}
