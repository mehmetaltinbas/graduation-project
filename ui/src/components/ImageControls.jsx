import { SAMPLE_IMAGES } from "../constants/samples.constant";
import SamplePicker from "./SamplePicker";

export function ImageMainControls({
    file,
    loading,
    onFileChange,
    onLoadSample,
    onDetect,
}) {
    return (
        <>
            {/* On phones each group takes a full row and its buttons share the
                width evenly; from sm up everything flows inline. */}
            <div className="relative flex w-full gap-3 sm:w-auto">
                <label className="flex-1 sm:flex-none cursor-pointer whitespace-nowrap rounded-full bg-white px-5 py-2 text-center text-sm font-medium text-black transition-opacity hover:opacity-80">
                    Upload Image
                    <input
                        type="file"
                        accept="image/*"
                        onChange={onFileChange}
                        className="hidden"
                    />
                </label>

                <SamplePicker
                    samples={SAMPLE_IMAGES}
                    kind="image"
                    currentName={file?.name}
                    onSelect={onLoadSample}
                />
            </div>

            {file && (
                <div className="flex w-full min-w-0 items-center gap-3 sm:w-auto">
                    <span className="min-w-0 flex-1 truncate text-xs text-white/40 sm:max-w-48 sm:flex-none">
                        {file.name}
                    </span>

                    <button
                        onClick={onDetect}
                        disabled={loading}
                        className="shrink-0 rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        {loading ? "Detecting..." : "Detect"}
                    </button>
                </div>
            )}
        </>
    );
}
