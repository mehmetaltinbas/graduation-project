import { useEffect, useRef, useState } from "react";
import { sampleUrl } from "../utils/fetch-sample.util";

// "Try a Sample" button that opens a thumbnail grid so the visitor can choose
// which sample image/video to load.
export default function SamplePicker({ samples, kind, currentName, onSelect }) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef(null);

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (e) => {
            if (!rootRef.current?.contains(e.target)) setOpen(false);
        };
        const onKeyDown = (e) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    const choose = (name) => {
        setOpen(false);
        onSelect(name);
    };

    return (
        <div ref={rootRef} className="flex-1 sm:relative sm:flex-none">
            <button
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="w-full whitespace-nowrap rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
            >
                Try a Sample
            </button>

            {open && (
                <div className="absolute inset-x-0 top-full z-20 mt-2 sm:right-auto sm:w-md max-h-[70vh] overflow-y-auto rounded-2xl border border-white/10 bg-neutral-900 p-3 shadow-xl">
                    <p className="mb-2 px-1 text-xs text-white/50">
                        Choose a sample {kind}
                    </p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {samples.map((name, i) => (
                            <button
                                key={name}
                                onClick={() => choose(name)}
                                className={`group overflow-hidden rounded-lg border text-left transition-colors ${
                                    name === currentName
                                        ? "border-white"
                                        : "border-white/10 hover:border-white/40"
                                }`}
                            >
                                {kind === "video" ? (
                                    <video
                                        src={`${sampleUrl(name)}#t=0.5`}
                                        preload="metadata"
                                        muted
                                        playsInline
                                        className="aspect-video w-full bg-black object-cover"
                                    />
                                ) : (
                                    <img
                                        src={sampleUrl(name)}
                                        alt={`Sample ${kind} ${i + 1}`}
                                        loading="lazy"
                                        className="aspect-video w-full bg-black object-cover"
                                    />
                                )}
                                <span className="block px-2 py-1 text-xs text-white/60 group-hover:text-white">
                                    Sample {i + 1}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
