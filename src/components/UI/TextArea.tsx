import { cn } from '@/lib/utils'
import type React from 'react';
import { useEffect, useRef, useState } from 'react'

export interface InputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    className?: string
    maxLength?: number 
}

const TextArea = ({className, maxLength = 500, ...props }: InputProps) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [charCount, setCharCount] = useState(0)

    useEffect(() => {
        const el = textareaRef.current;
        if (!el) return;

        const resize = () => {
            el.style.height = 'auto'
            
            //new height
            const newHeight = el.scrollHeight
            
            //max height (120px : ~6 lignes)
            const maxHeight = 120
            
            if (newHeight > maxHeight) {
                el.style.height = `${maxHeight}px`
                el.style.overflowY = 'auto'
            } else {
                el.style.height = `${newHeight}px`
                el.style.overflowY = 'hidden'
            }
        };

        el.addEventListener('input', resize);
        resize(); //initial resize

        return () => el.removeEventListener('input', resize);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const value = e.target.value
        setCharCount(value.length)
        
        props.onChange?.(e)
    }

    return (
        <>
            <div className={cn(
                "flex items-center justify-between w-full bg-[#F6F4FC] rounded-xl pl-4 pr-0 py-4 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] border border-[#EBE8F5]",
                className
            )}>
                <textarea
                    ref={textareaRef}
                    maxLength={maxLength}
                    onChange={handleChange}
                    rows={1}
                    className="w-full bg-transparent text-[#5C596F] placeholder:text-[#9A96B1] focus:outline-none text-base pr-4 resize-none min-h-[1.5rem] placeholder:text-sm"
                    {...props}
                />
            </div>

            <div className="flex justify-end mt-1">
                <span className={cn(
                "text-xs font-nunito transition-colors",
                charCount > maxLength * 0.9 ? "text-orange-500" : "text-gray-400",
                charCount >= maxLength && "text-red-500"
                )}>
                {charCount}/{maxLength}
                </span>
            </div>
        </>
    )
}

export default TextArea;