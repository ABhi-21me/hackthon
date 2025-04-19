import { ButtonHTMLAttributes, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// Extend the Button props to include animation props
export interface AnimatedButtonProps 
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<any> {
  animation?: 'bounce' | 'pulse' | 'scale' | 'none';
  isLoading?: boolean;
  loadingText?: string;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
}

const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ 
    animation = 'scale', 
    isLoading = false, 
    loadingText = 'Loading...',
    variant = 'default',
    size = 'default',
    className = '',
    children,
    ...props 
  }, ref) => {
    // Animation variants based on the animation prop
    const getAnimationProps = () => {
      switch (animation) {
        case 'bounce':
          return {
            whileTap: { scale: 0.95 },
            whileHover: { scale: 1.05 },
            transition: {
              type: 'spring',
              stiffness: 400,
              damping: 10
            }
          };
        case 'pulse':
          return {
            whileHover: { 
              scale: [1, 1.05, 1], 
              transition: {
                duration: 0.5,
                repeat: Infinity
              }
            },
            whileTap: { scale: 0.95 }
          };
        case 'scale':
          return {
            whileHover: { scale: 1.05 },
            whileTap: { scale: 0.95 }
          };
        case 'none':
        default:
          return {};
      }
    };

    return (
      <motion.div
        {...getAnimationProps()}
        className="inline-block"
      >
        <Button
          ref={ref}
          variant={variant}
          size={size}
          className={cn(className)}
          disabled={isLoading || props.disabled}
          {...props}
        >
          {isLoading ? loadingText : children}
        </Button>
      </motion.div>
    );
  }
);

AnimatedButton.displayName = 'AnimatedButton';

export { AnimatedButton };