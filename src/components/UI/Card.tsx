// import { cn } from '@/lib/utils'
// import type { ReactNode } from 'react'

// interface CardProps {
//     title: string,
//     description: string,
//     image?: string,
//     children: ReactNode,
//     className?: string,
//     variant?: string,
//     props?: any,
// }

// export const Card: React.FC<CardProps> = ({ 
//     children, 
//     className, 
//     variant,
//     props
// }: CardProps) => {
//     const variants = {
//         //ceci est juste des exemples de styles!
//         default: `
//         bg-[#F5F1F0] 
//         shadow-[20px_20px_60px_#d1c7c7,-20px_-20px_60px_#ffffff] 
//         border border-white/40`,
//         rainbow: `
//         bg-[#F5F1F0] 
//         shadow-[inset_10px_10px_20px_#d1c7c7,inset_-10px_-10px_20px_#ffffff]
//         border border-white/30`,
//         third: `
//         bg-[#F5F1F0] 
//         shadow-[inset_10px_10px_20px_#d1c7c7,inset_-10px_-10px_20px_#ffffff]
//         border border-white/30`
//     }

//     return (
//         <div 
//             className={cn(
//                 'rounded-[24px] p-6',
//                 'shadow-[0_12px_18px_rgba(0,0,0,0.3),inset_0_-12px_18px_rgba(0,0,0,0.3),inset_0_12px_18px_rgba(255,255,255,0.6)]',
//                 className,
//                 variants[variant]
//             )}
//             variant={variants}
//             {...props}
//         >
//             {children}
//         </div>
//     )
// }


// src/components/UI/Card.tsx
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string
    description: string
    image?: string
    children?: ReactNode
    className?: string
    variant?: 'default' | 'gradient' | 'simple' | 'accented'
    gradient?: string
    color?: string
    rounded?: 'xl' | '2xl' | '3xl'
    iconRight?: ReactNode
    hideImageOnDesktop?: boolean
    onClick?: () => void
}

export const Card = ({
    title,
    description,
    image,
    children,
    className,
    variant = 'default',
    color,
    rounded = '3xl',
    iconRight,
    onClick
}: CardProps) => {
    const variants = {
        default: `
            bg-[#F5F1F0]
            shadow-[0_12px_18px_rgba(0,0,0,0.3),inset_0_-12px_18px_rgba(0,0,0,0.3),inset_0_12px_18px_rgba(255,255,255,0.6)]
        `,
        simple : `
            bg-gradient-to-br from-purple-100 via-blue-50 to-purple-50
            shadow-[0_12px_18px_rgba(0,0,0,0.2),inset_0_-12px_18px_rgba(255,255,255,0.5),inset_0_12px_18px_rgba(255,255,255,0.8)]
            border border-white/60
        `,
        gradient: ``,
        accented: `
            bg-[#FAF8F7]
            shadow-[0_8px_16px_rgba(0,0,0,0.15),inset_0_-8px_16px_rgba(255,255,255,0.6),inset_0_8px_16px_rgba(255,255,255,0.9)]
            border-t-4 border-t-cyan-300 border-l border-r border-b border-white/40
        `
    }

    const roundedClasses = {
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        '3xl': 'rounded-[24px]',
    }

    return (
        <div
            className={cn(
                //'relative p-6 transition-all duration-300',
                'relative p-6 transition-all duration-300 transform-gpu will-change-transform [backface-visibility:hidden]',
                roundedClasses[rounded],
                variants[variant],
                className
            )}
            style={
            variant === 'gradient'
                ? {
                    background: `linear-gradient(135deg, ${color ?? '#8B5CF6'} 0%, #f3e8ff 50%, #fff9f0 100%)`,
                    boxShadow: `
                    0 20px 40px rgba(0,0,0,0.08),
                    inset 0 -8px 12px rgba(0,0,0,0.05),
                    inset 0 8px 12px rgba(255,255,255,0.8)
                    `,
                }
                : color && variant === 'default'
                ? { backgroundColor: color }
                : undefined
            }
            onClick={onClick}
            >
            
            <div className={cn(
                'flex gap-2 mb-2',
                variant === 'simple'
                ? 'flex-col items-center'
                : 'items-center'
            )}>
                {image && (
                    <img src={image} alt="" className="w-10 h-11 md:w-9 md:h-9 lg:w-10 lg:h-10 object-contain" />
                )}
            <h3
                className={cn(
                    'relative font-space-grotesk text-xl font-bold text-gray-800 z-20',
                    variant === 'simple' && 'mt-8 flex justify-center text-center font-bold font-[pacifico] text-[1.2rem] text-xl sm:text-[1.5rem]'
                )}
                >
                {title}
            </h3>
            </div>

            {/* Description */}
            <p className="mb-4 font-nunito text-sm text-gray-600 break-words">{description}</p>

            {/* Children (contenu personnalisé) */}
            {children && <div className="mb-4">{children}</div>}

            {/* Icon Right */}
            {/* {iconRight && <div className="absolute top-4 right-4">{iconRight}</div>} */}
            {iconRight && (
                <div className="text-gray-400 shrink-0 self-start mt-1">
                    {iconRight}
                </div>
            )}
        </div>
    )
}