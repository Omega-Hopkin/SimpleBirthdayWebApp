import { cn } from '@/lib/utils'
import type React from 'react';
import type { ReactNode } from 'react'
import { Button } from '@/components/UI/Button';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    icon?: ReactNode,
    className?: string,
    type: 'text' | 'image',
    disabled?: boolean
}

const Input = ({type = 'text', icon, disabled = false, className, ...props }: InputProps) => {
    return (
        <div className={cn(
            // "flex items-center justify-between w-full max-w-2xl bg-white rounded-full pl-6 pr-2 py-2 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100/50",
            "flex items-center justify-between w-full max-w-2xl bg-[#F6F4FC] rounded-full pl-6 pr-2 py-1 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] border border-[#EBE8F5]",
            className
        )}>
            {/* <input
                className={cn('flex items-center gap-2')}
                type="file" id="image" name="image" accept="image/*"
                {...props}
            />

            <Button>
                Send {icon && <span>{icon}</span>}
            </Button> */}

            <input
                type={type === 'image' ? 'file' : 'text'}
                id={type === 'image' ? 'image' : undefined}
                name={type === 'image' ? 'image' : undefined}
                accept={type === 'image' ? 'image/*' : undefined}
                className="w-full bg-transparent text-[#5C596F] placeholder:text-[#9A96B1] focus:outline-none text-base pr-4 placeholder:text-sm"
                disabled={disabled}
                {...props}
            />

            <Button variant="icon" className="flex items-center justify-center h-11 w-11 rounded-full bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] hover:from-[#906FFA] hover:to-[#6D28D9] text-white shadow-[0_4px_12px_rgba(124,58,237,0.35)] active:scale-95 transition-all p-0 shrink-0">
                {icon && <span className="flex items-center justify-center">{icon}</span>}
            </Button>
        </div>
    )
}

export default Input;