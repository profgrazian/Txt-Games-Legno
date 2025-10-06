
import { useState, useEffect } from 'react';

export const useDeviceDetection = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkForMobile = () => {
      if (typeof window !== 'undefined') {
        const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        // Also check for touch capabilities, which is a strong indicator
        const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        setIsMobile(isMobileDevice || hasTouch);
      }
    };
    
    checkForMobile();
    
    // Optional: Add resize listener if needed, though user agent is often enough
    // window.addEventListener('resize', checkForMobile);
    // return () => window.removeEventListener('resize', checkForMobile);
  }, []);

  return { isMobile };
};
