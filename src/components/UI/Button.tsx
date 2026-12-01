import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface ButtonProps extends React.HTMLAttributes<HTMLDivElement> {
    children: ReactNode
    onClick?: () => void
    type?: 'button' | 'submit' | 'reset'
    variant?: 'primary' | 'secondary' | 'white' | 'icon'
    color?: string
    size?: 'sm' | 'md' | 'lg'
    iconLeft?: ReactNode
    iconRight?: ReactNode
    className?: string
    disabled?: boolean
    shadow?: string
    isActive?: boolean
}

export const Button = ({
    children,
    onClick,
    type = 'button',
    variant = 'primary',
    color,
    size = 'md',
    iconLeft,
    iconRight,
    className,
    disabled = false,
    isActive = false,
    //shadow = 'shadow'
}: ButtonProps) => {
    const variants = {
        primary: `
        bg-[#8B5CF6]
        text-white
        shadow-[0_6px_12px_rgba(139,92,246,0.4),inset_0_-6px_12px_rgba(0,0,0,0.2),inset_0_6px_12px_rgba(255,255,255,0.3)]
        hover:shadow-[0_8px_16px_rgba(139,92,246,0.5),inset_0_-8px_16px_rgba(0,0,0,0.25),inset_0_8px_16px_rgba(255,255,255,0.4)]
        active:shadow-[inset_0_4px_8px_rgba(0,0,0,0.3)]`,
        secondary: `
        bg-white
        text-[#8B5CF6]
        shadow-[0_6px_12px_rgba(0,0,0,0.15),inset_0_-6px_12px_rgba(0,0,0,0.1),inset_0_6px_12px_rgba(255,255,255,0.9)]
        hover:shadow-[0_8px_16px_rgba(0,0,0,0.2),inset_0_-8px_16px_rgba(0,0,0,0.15),inset_0_8px_16px_rgba(255,255,255,1)]
        active:shadow-[inset_0_4px_8px_rgba(0,0,0,0.2)]`,
        white: `
        rounded-full
        bg-[#fbf3f3e0]
        p-2
        shadow-[0_4px_8px_rgba(0,0,0,0.2),inset_0_-4px_8px_rgba(0,0,0,0.15),inset_0_4px_8px_rgba(255,255,255,0.6)]
        hover:shadow-[0_6px_12px_rgba(0,0,0,0.25),inset_0_-6px_12px_rgba(0,0,0,0.2),inset_0_6px_12px_rgba(255,255,255,0.7)]
        active:scale-[0.98]
        active:shadow-[0_1px_3px_rgba(0,0,0,0.12),inset_0_4px_6px_rgba(0,0,0,0.15),inset_0_-3px_5px_rgba(255,255,255,0.3)]
        transition-[box-shadow,transform] duration-700 ease-out`,
        icon: `
        rounded-full
        bg-[#E6E2FF]
        p-2
        // shadow-[0_4px_8px_rgba(0,0,0,0.2),inset_0_-4px_8px_rgba(0,0,0,0.15),inset_0_4px_8px_rgba(255,255,255,0.6)]
        // hover:shadow-[0_6px_12px_rgba(0,0,0,0.25),inset_0_-6px_12px_rgba(0,0,0,0.2),inset_0_6px_12px_rgba(255,255,255,0.7)]
        // active:scale-[0.98]
        // active:shadow-[0_1px_3px_rgba(0,0,0,0.12),inset_0_4px_6px_rgba(0,0,0,0.15),inset_0_-3px_5px_rgba(255,255,255,0.3)]
        // transition-[box-shadow,transform] duration-700 ease-out
        /* default shadows */
        shadow-[0_5px_10px_rgba(0,0,0,0.22),inset_0_-4px_8px_rgba(0,0,0,0.15),inset_0_4px_8px_rgba(255,255,255,0.7)]
        
        /* transition globale */
        transition-[box-shadow,transform] duration-400 cubic-bezier(0.16,1,0.3,1)
        select-none
        
        /* hover */
        hover:shadow-[0_6px_12px_rgba(0,0,0,0.25),inset_0_-6px_12px_rgba(0,0,0,0.2),inset_0_6px_12px_rgba(255,255,255,0.7)]
        
        /* active */
        active:scale-[0.94]
        active:shadow-[0_2px_4px_rgba(0,0,0,0.15),inset_0_5px_8px_rgba(0,0,0,0.2),inset_0_-4px_6px_rgba(255,255,255,0.35)]
        active:duration-75
        select-none`,
    }

    const sizes = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-5 py-2.5 text-base',
        lg: 'px-7 py-3 text-lg',
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={cn(
                'inline-flex items-center justify-center gap-2',
                'font-nunito font-semibold',
                'rounded-xl',
                'transition-all duration-200',
                'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:shadow-none',
                'font-[PoppinsRegular]',
                variant === 'icon' ? '' : sizes[size],
                variants[variant],
                // shadows[shadow],
                isActive && `
                    scale-[0.98]
                    shadow-[inset_0_3px_6px_rgba(0,0,0,0.18),inset_0_-3px_6px_rgba(255,255,255,0.14),0_2px_4px_rgba(139,92,246,0.18)]
                `,
                className
            )}
            style={
                color ?
                    variant === 'icon'
                        ? {
                            backgroundColor: color,
                            boxShadow: `0 6px 12px ${color}66, inset 0 -6px 12px rgba(0,0,0,0.2), inset 0 6px 12px rgba(255,255,255,0.3)`,
                        } :
                        variant === 'primary'
                        ? {
                            backgroundColor: color,
                            boxShadow: `0 6px 12px ${color}66, inset 0 -6px 12px rgba(0,0,0,0.2), inset 0 6px 12px rgba(255,255,255,0.3)`
                        }
                    : undefined
                : undefined
            }
            >
            {iconLeft && <span className="flex-shrink-0">{iconLeft}</span>}
            {children}
            {iconRight && <span className="flex-shrink-0">{iconRight}</span>}
        </button>
    )
}