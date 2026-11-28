import { SAMPLE_VIDEOS } from "../constants/samples.constant";
import SamplePicker from "./SamplePicker";

export function VideoMainControls({
    file,
    isPlaying,
    isDetecting,
    onFileChange,
    onLoadSample,
    onPlayPause,
    onToggleDetection,
}) {
    return (
        <>
            {/* On phones each group takes a full row and its buttons share the
                width evenly; from sm up everything flows inline. */}
            <div className="relative flex w-full gap-3 sm:w-auto">
                <label className="flex-1 sm:flex-none cursor-pointer whitespace-nowrap rounded-full bg-white px-5 py-2 text-center text-sm font-medium text-black transition-opacity hover:opacity-80">
                    Upload Video
                    <input
                        type="file"
                        accept="video/*"
                        onChange={onFileChange}
                        className="hidden"
                    />
                </label>

                <SamplePicker
                    samples={SAMPLE_VIDEOS}
                    kind="video"
                    currentName={file?.name}
                    onSelect={onLoadSample}
                />
            </div>

            {file && (
                <>
                    <span className="w-full truncate text-xs text-white/40 sm:w-auto sm:max-w-48">
                        {file.name}
                    </span>

                    <div className="flex w-full gap-3 sm:w-auto">
                        <button
                            onClick={onPlayPause}
                            className="flex-1 sm:flex-none sm:w-24 shrink-0 rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            {isPlaying ? "Pause" : "Play"}
                        </button>

                        <button
                            onClick={onToggleDetection}
                            className="flex-[2] sm:flex-none sm:w-40 shrink-0 whitespace-nowrap rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
                        >
                            {isDetecting ? "Stop Detection" : "Start Detection"}
                        </button>
                    </div>
                </>
            )}
        </>
    );
}
