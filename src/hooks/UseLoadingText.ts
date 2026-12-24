import { useEffect, useState } from "react";
 
const TEXT = "loading...";
 
/** Types "loading...", waits for the data, erases it, then reports ready. */
export function useLoadingText(isLoading: boolean, skip: boolean, speed: number) {
    const [phase, setPhase] = useState<"typing" | "erasing" | "ready">(skip ? "ready" : "typing");
    const [length, setLength] = useState(0);
 
    useEffect(() => {
        let id: number | undefined;
 
        if (phase === "typing") {
            if (length < TEXT.length) {
                // Blank screen with only the cursor for a moment before the first letter.
                id = window.setTimeout(() => setLength(length + 1), length === 0 ? 700 : speed);
            } else if (!isLoading) {
                id = window.setTimeout(() => setPhase("erasing"), 700);
            }
        } else if (phase === "erasing") {
            if (length > 0) {
                id = window.setTimeout(() => setLength(length - 1), speed);
            } else {
                id = window.setTimeout(() => setPhase("ready"), 300);
            }
        }
 
        return () => window.clearTimeout(id);
    }, [phase, length, isLoading, speed]);
 
    const moving =
        (phase === "typing" && length > 0 && length < TEXT.length) || (phase === "erasing" && length > 0);
 
    return { text: TEXT.slice(0, length), ready: phase === "ready", moving };
}