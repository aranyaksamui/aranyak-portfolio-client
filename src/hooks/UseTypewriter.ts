import { useEffect, useState } from "react";

/** delays[i] = milliseconds to wait before typing character i. */
export function useTypewriter(delays: number[], start: boolean, skip: boolean) {
    const [count, setCount] = useState(skip ? delays.length : 0);
    const done = count >= delays.length;

    useEffect(() => {
        if (!start || done) return;
        const id = window.setTimeout(() => setCount((c) => c + 1), delays[count]);
        return () => window.clearTimeout(id);
    }, [start, done, count, delays]);

    return { count, done };
}