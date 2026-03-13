import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

// Hook to detect mobile devices
export const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      // Check if mobile based on screen width and touch capability
      const mobileWidth = window.innerWidth < 768;
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(mobileWidth || hasTouch);
    };

    checkMobile();
    // Debounce resize events for better performance
    const debouncedCheck = setTimeout(() => {
      window.addEventListener('resize', checkMobile, { passive: true });
    }, 100);
    
    return () => {
      clearTimeout(debouncedCheck);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return isMobile;
};

export const ThreeBackground = () => {
  const isMobile = useIsMobile();

  // On mobile, show simplified background (no heavy animations)
  if (isMobile) {
    return (
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Lightweight static gradients for mobile */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full bg-primary/15 blur-[120px]"
          style={{ top: '-10%', left: '-10%' }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full bg-primary/10 blur-[100px]"
          style={{ bottom: '10%', right: '-5%' }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full bg-primary/8 blur-[80px]"
          style={{ top: '40%', left: '30%' }}
        />
      </div>
    );
  }

  // On desktop, show full animated background
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px]"
        animate={{
          x: ['-10%', '10%', '-10%'],
          y: ['-10%', '20%', '-10%'],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ top: '-10%', left: '-10%' }}
      />

      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-primary/15 blur-[100px]"
        animate={{
          x: ['10%', '-15%', '10%'],
          y: ['10%', '-10%', '10%'],
          scale: [1.1, 0.9, 1.1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ bottom: '10%', right: '-5%' }}
      />

      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full bg-primary/10 blur-[80px]"
        animate={{
          x: ['-5%', '15%', '-5%'],
          y: ['5%', '-15%', '5%'],
          scale: [0.9, 1.15, 0.9],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ top: '40%', left: '30%' }}
      />

      {/* Floating 3D-like shapes */}
      <motion.div
        className="absolute w-24 h-24 border border-primary/20 rounded-lg"
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          top: '20%',
          left: '15%',
          transformStyle: 'preserve-3d',
          perspective: '1000px',
        }}
      />

      <motion.div
        className="absolute w-16 h-16 border border-primary/15 rounded-full"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.3, 1],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ top: '60%', right: '20%' }}
      />

      <motion.div
        className="absolute w-20 h-20 border border-primary/10"
        animate={{
          rotateZ: [0, 180, 360],
          y: [0, -40, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          bottom: '25%',
          left: '10%',
          clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
};
