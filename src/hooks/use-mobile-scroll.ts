import { useEffect } from 'react';

export const useMobileScrollOptimizations = () => {
  useEffect(() => {
    // Only apply on mobile devices
    const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;
    
    if (!isMobile) return;

    // Prevent elastic scroll bounce on iOS
    const preventElasticScroll = (e: TouchEvent) => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      
      // Prevent bounce at top and bottom
      if (
        (scrollTop === 0 && e.touches[0].clientY > e.touches[0].clientY) ||
        (scrollTop + clientHeight >= scrollHeight && e.touches[0].clientY < e.touches[0].clientY)
      ) {
        e.preventDefault();
      }
    };

    // Optimize scroll performance
    const optimizeScroll = () => {
      // Add passive scroll listener
      document.addEventListener('touchmove', preventElasticScroll, { passive: false });
      
      // Set viewport meta tag for better mobile experience
      const viewport = document.querySelector('meta[name="viewport"]');
      if (viewport) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover');
      }
    };

    optimizeScroll();

    return () => {
      document.removeEventListener('touchmove', preventElasticScroll);
    };
  }, []);
};
