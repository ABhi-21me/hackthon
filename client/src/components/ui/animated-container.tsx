import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AnimatedContainerProps {
  children: ReactNode;
  animation?: 'fade' | 'slide' | 'scale' | 'bounce' | 'pulse' | 'none';
  delay?: number;
  duration?: number;
  className?: string;
  onClick?: () => void;
  isVisible?: boolean;
}

export default function AnimatedContainer({
  children,
  animation = 'fade',
  delay = 0,
  duration = 0.3,
  className = '',
  onClick,
  isVisible = true,
}: AnimatedContainerProps) {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Animation variants
  const variants = {
    fade: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration } },
      exit: { opacity: 0, transition: { duration: duration / 2 } }
    },
    slide: {
      hidden: { x: -20, opacity: 0 },
      visible: { x: 0, opacity: 1, transition: { duration } },
      exit: { x: 20, opacity: 0, transition: { duration: duration / 2 } }
    },
    scale: {
      hidden: { scale: 0.9, opacity: 0 },
      visible: { scale: 1, opacity: 1, transition: { duration } },
      exit: { scale: 0.9, opacity: 0, transition: { duration: duration / 2 } }
    },
    bounce: {
      hidden: { scale: 0.8, opacity: 0 },
      visible: { 
        scale: 1, 
        opacity: 1, 
        transition: { 
          type: 'spring', 
          stiffness: 300, 
          damping: 15, 
          duration 
        }
      },
      exit: { scale: 0.8, opacity: 0, transition: { duration: duration / 2 } }
    },
    pulse: {
      hidden: { scale: 1, opacity: 1 },
      visible: { 
        scale: [1, 1.05, 1], 
        opacity: 1, 
        transition: { 
          duration: duration * 2, 
          times: [0, 0.5, 1],
          repeat: Infinity,
          repeatType: "reverse"
        } 
      },
      exit: { opacity: 0, transition: { duration: duration / 2 } }
    },
    none: {
      hidden: {},
      visible: {},
      exit: {}
    }
  };

  if (!mounted) return null;

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          className={className}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={variants[animation]}
          onClick={onClick}
          transition={{ delay }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}