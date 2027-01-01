import { useEffect, useRef, useState } from 'react';

/**
 * Tracks whether a section container is near the viewport so heavy WebGL
 * scenes can mount/unmount or pause rendering when off-screen.
 */
export function useInViewMount(rootMargin = '600px 0px') {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsNearViewport(entry.isIntersecting);
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, isNearViewport };
}
