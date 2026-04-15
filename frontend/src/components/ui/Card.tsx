import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn'

export default function Card({ children, className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      className={cn(
        "bg-secondary border border-border rounded-[2.5rem] p-8 shadow-premium",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}