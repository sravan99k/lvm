import { motion, useScroll, useSpring } from 'framer-motion';
import { useIsMobile } from './ThreeBackground';

export const ScrollProgress = () => {
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Disable scroll progress on mobile for better performance
  if (isMobile) {
    return null;
  }

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-primary z-[100] origin-left"
      style={{ scaleX }}
    />
  );
};
