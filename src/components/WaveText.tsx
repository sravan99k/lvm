import { motion, useAnimation } from 'framer-motion';
import React, { useEffect, useState } from 'react';

interface WaveTextProps {
  text: string;
  className?: string;
}

export const WaveText = ({ text, className = '' }: WaveTextProps) => {
  const letters = Array.from(text);
  const [isMounted, setIsMounted] = useState(false);

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.5,
        ease: "easeOut"
      }
    }),
    hidden: (i: number) => ({
      opacity: 0,
      y: -20,
      transition: {
        delay: i * 0.05,
        duration: 0.5,
        ease: "easeIn"
      }
    })
  } as const;

  // Animation controls
  const controls = useAnimation();

  // Mark component as mounted
  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    let isCancelled = false;
    
    const sequence = async () => {
      // Wait a bit more to ensure everything is ready
      await new Promise(resolve => setTimeout(resolve, 200));
      
      while (isMounted && !isCancelled) {
        try {
          await controls.start("visible");
          await new Promise(resolve => setTimeout(resolve, 2000)); // Show for 2 seconds
          if (isCancelled) break;
          await controls.start("hidden");
          await new Promise(resolve => setTimeout(resolve, 500)); // Hide for 0.5 seconds
        } catch (error) {
          // If component unmounts during animation, break the loop
          break;
        }
      }
    };

    sequence();

    return () => {
      isCancelled = true;
    };
  }, [controls, isMounted]);

  // Define the style object with proper TypeScript types
  const letterStyle: React.CSSProperties = {
    display: 'inline-block',
    background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899)',
    WebkitBackgroundClip: 'text' as const,
    WebkitTextFillColor: 'transparent',
    backgroundSize: '200% auto',
    animation: 'gradient 3s linear infinite',
  };

  return (
    <motion.div
      style={{ display: 'flex', overflow: 'hidden' }}
      variants={container}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          custom={index}
          variants={child}
          initial="hidden"
          animate={controls}
          style={letterStyle}
          className="inline-block"
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </motion.div>
  );
};
