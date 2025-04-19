import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface AnimatedProgressProps {
  value: number;
  max?: number;
  className?: string;
  barClassName?: string;
  showValue?: boolean;
  valuePrefix?: string;
  valueSuffix?: string;
  animateOnView?: boolean;
  delay?: number;
}

export default function AnimatedProgress({
  value,
  max = 100,
  className,
  barClassName,
  showValue = false,
  valuePrefix = '',
  valueSuffix = '',
  animateOnView = true,
  delay = 0
}: AnimatedProgressProps) {
  const [currentValue, setCurrentValue] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    if (animateOnView) {
      // Animate from 0 to the target value
      let startValue = 0;
      const endValue = Math.min(value, max);
      const duration = 1.5; // seconds
      const frameDuration = 1000 / 60; // 60fps
      const totalFrames = Math.round(duration * 60);
      const valueIncrement = (endValue - startValue) / totalFrames;

      let currentFrame = 0;

      setTimeout(() => {
        const animation = setInterval(() => {
          currentFrame++;
          startValue += valueIncrement;
          setCurrentValue(Math.min(startValue, endValue));

          if (currentFrame >= totalFrames) {
            clearInterval(animation);
            setCurrentValue(endValue);
          }
        }, frameDuration);

        return () => clearInterval(animation);
      }, delay * 1000);

      // Animate the progress bar
      controls.start({
        width: `${(value / max) * 100}%`,
        transition: { duration: 1.5, delay: delay, ease: "easeInOut" }
      });
    } else {
      setCurrentValue(value);
      controls.start({
        width: `${(value / max) * 100}%`,
        transition: { duration: 0.3 }
      });
    }
  }, [value, max, animateOnView, controls, delay]);

  return (
    <div className={cn('w-full', className)}>
      <div className="flex justify-between items-center mb-1">
        <div className="relative w-full h-4 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className={cn("h-full bg-primary rounded-full", barClassName)}
            initial={{ width: 0 }}
            animate={controls}
          />
        </div>
        
        {showValue && (
          <div className="ml-4 text-sm font-medium whitespace-nowrap">
            {valuePrefix}{Math.round(currentValue)}{valueSuffix}
          </div>
        )}
      </div>
    </div>
  );
}