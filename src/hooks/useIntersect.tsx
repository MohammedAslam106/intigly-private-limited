import { useCallback, useEffect, useRef, useState } from "react";

interface UseIntersectOptions {
    root?: Element | null;
    rootMargin?: string;
    threshold?: number | number[];
    triggerOnce?: boolean;
    skip?: boolean;
}

export function useIntersect({
    root = null,
    rootMargin = "0px",
    threshold = 0,
    triggerOnce = false,
    skip = false,
}: UseIntersectOptions) {
    const [node, setNode] = useState<Element | null>(null);
    const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
    const observerRef = useRef<IntersectionObserver | null>(null);

    const refCallback = useCallback((element: Element | null) => {
        setNode(element);
    }, []);

    useEffect(() => {
        if (skip || !node) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const firstEntry = entries[0];
                setEntry(firstEntry);
                if (triggerOnce && firstEntry.isIntersecting) {
                    observer.disconnect();
                }
            },
            { root, rootMargin, threshold }
        );

        observer.observe(node);
        observerRef.current = observer;

        return () => {
            observer.disconnect();
        };
    }, [node, root, rootMargin, threshold, triggerOnce, skip]);

    return {
        ref: refCallback,
        entry,
        isIntersecting: entry?.isIntersecting ?? false,
        intersectionRatio: entry?.intersectionRatio ?? 0,
        boundingClientRect: entry?.boundingClientRect,
    };
}
