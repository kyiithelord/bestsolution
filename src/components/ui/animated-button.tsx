import { ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button, ButtonProps } from './button';

interface AnimatedButtonProps extends ButtonProps {
  children: ReactNode;
  shimmer?: boolean;
  magnetic?: boolean;
  glow?: boolean;
}

const AnimatedButton = ({ 
  children, 
  className, 
  shimmer = false, 
  magnetic = false,
  glow = false,
  ...props 
}: AnimatedButtonProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Button
      className={cn(
        "relative overflow-hidden transition-all duration-300",
        magnetic && "magnetic",
        glow && "hover:shadow-glow",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {shimmer && (
        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      )}
      
      {glow && isHovered && (
        <div className="absolute inset-0 bg-primary/20 blur-xl" />
      )}
      
      <span className="relative z-10">
        {children}
      </span>
    </Button>
  );
};

export default AnimatedButton;