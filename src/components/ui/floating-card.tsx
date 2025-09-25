import { ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';

interface FloatingCardProps {
  children: ReactNode;
  className?: string;
  glowEffect?: boolean;
  magneticEffect?: boolean;
}

const FloatingCard = ({ 
  children, 
  className, 
  glowEffect = false, 
  magneticEffect = false 
}: FloatingCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={cn(
        "card-3d rounded-xl bg-card-gradient backdrop-blur-sm border border-white/10",
        "transition-all duration-500 hover:shadow-elegant",
        glowEffect && "hover:glow",
        magneticEffect && "magnetic",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered && magneticEffect 
          ? 'translateY(-8px) scale(1.02)' 
          : 'translateY(0) scale(1)',
      }}
    >
      <div className="relative overflow-hidden rounded-xl">
        {glowEffect && isHovered && (
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-secondary/20 animate-gradient-shift" />
        )}
        <div className="relative z-10">
          {children}
        </div>
      </div>
    </div>
  );
};

export default FloatingCard;