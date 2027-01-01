import { useEffect, useState } from 'react';
import { isWebGLAvailable } from '@/lib/webgl';

export interface ViewportCapability {
  isMobile: boolean;
  isTouch: boolean;
  webglSupported: boolean;
}

export function useViewportCapability(): ViewportCapability {
  const [capability, setCapability] = useState<ViewportCapability>(() => ({
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
    isTouch:
      typeof window !== 'undefined'
        ? 'ontouchstart' in window || navigator.maxTouchPoints > 0
        : false,
    webglSupported: isWebGLAvailable(),
  }));

  useEffect(() => {
    const handleResize = () => {
      setCapability((prev) => ({
        ...prev,
        isMobile: window.innerWidth < 768,
      }));
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return capability;
}
