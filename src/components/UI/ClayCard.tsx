import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface ClayCardProps {
    children: ReactNode,
    className?: string,
    color?: string,
}

export const ClayCard = ({ 
    children, 
    className, 
    color = '#E6E2FF' 
}: ClayCardProps) => {
  return (
    <div 
        className={cn(
            'rounded-[24px] p-6',
            'shadow-[0_12px_18px_rgba(0,0,0,0.3),inset_0_-12px_18px_rgba(0,0,0,0.3),inset_0_12px_18px_rgba(255,255,255,0.6)]',
            className
        )}
        style={{ backgroundColor: color }}
    >
        {children}
    </div>
  )
}