import { useEffect, useRef, useState, type ReactNode } from 'react';

interface InView3DProps {
  children: ReactNode;
  className?: string;
  rootMargin?: string;
}

/**
 * Mounts WebGL children only when the container is near or inside the viewport,
 * preventing simultaneous WebGL context exhaustion and keeping scroll 60fps.
 */
export function InView3D({ children, className = 'h-full w-full', rootMargin = '40px' }: InView3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={className}>
      {isVisible ? children : null}
    </div>
  );
}
