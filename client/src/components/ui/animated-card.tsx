import { ReactNode } from 'react';
import { motion, MotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedCardProps extends MotionProps {
  children: ReactNode;
  className?: string;
  animationType?: 'hover-lift' | 'hover-glow' | 'hover-slide' | 'hover-scale' | 'hover-rotate' | 'none';
  onClick?: () => void;
}

export default function AnimatedCard({
  children,
  className,
  animationType = 'hover-lift',
  onClick,
  ...props
}: AnimatedCardProps) {
  // Animation variants based on the animation type
  const getAnimationProps = () => {
    switch (animationType) {
      case 'hover-lift':
        return {
          whileHover: { 
            y: -8,
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" 
          },
          transition: { duration: 0.2 }
        };
      case 'hover-glow':
        return {
          whileHover: { 
            boxShadow: "0 0 15px 5px rgba(59, 130, 246, 0.3)"
          },
          transition: { duration: 0.2 }
        };
      case 'hover-slide':
        return {
          whileHover: { 
            x: 10
          },
          transition: { duration: 0.2 }
        };
      case 'hover-scale':
        return {
          whileHover: { 
            scale: 1.05
          },
          transition: { duration: 0.2 }
        };
      case 'hover-rotate':
        return {
          whileHover: { 
            rotate: 2
          },
          transition: { duration: 0.2 }
        };
      case 'none':
      default:
        return {};
    }
  };

  return (
    <motion.div
      className={cn(
        'bg-white rounded-xl shadow-md overflow-hidden', 
        className
      )}
      {...getAnimationProps()}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
}