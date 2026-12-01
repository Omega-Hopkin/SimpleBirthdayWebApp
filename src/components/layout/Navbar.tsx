import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'
import { Cake, Sparkles, Mail } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Button } from '@/components/UI/Button'

interface ClayCardProps {
    children?: ReactNode,
    className?: string,
    color?: string,
    padding?: string
}

export const Navbar = ({
    className, 
    color = '#E6E2FF',
}: ClayCardProps) => {
    return (
        <>
            <div 
                className={cn(
                    'fixed bottom-0 right-0 left-0 z-50 pb-safe',
                    'rounded-t-[50px] mx-4 p-5', //24px, 40px //
                    'shadow-[0_8px_12px_rgba(0,0,0,0.25),inset_0_-8px_12px_rgba(0,0,0,0.2),inset_0_8px_12px_rgba(255,255,255,0.5)]',
                    className
                )}
                style={{ backgroundColor: color }}
            >
                {/* {children} */}
                <div className="flex justify-around">
                    <NavLink to="/">
                        { ({isActive}) => (
                            <Button variant="icon" className="p-3 rounded-full" isActive={isActive}>
                                <Cake className="w-6 h-6" />
                            </Button>
                        )}
                    </NavLink>

                    <NavLink to="/our-moments">
                        { ({isActive}) => (
                            <Button variant="icon" className="p-3 rounded-full" isActive={isActive}>
                                <Sparkles className="w-6 h-6" />
                            </Button>
                        )}
                    </NavLink>
                    
                    <NavLink to="/send-message">
                        { ({isActive}) => (
                            <Button variant="icon" className="p-3 rounded-full" isActive={isActive}>
                                <Mail className="w-6 h-6" />
                            </Button>
                        )}
                    </NavLink>

                    {/* <Heart className="w-6 h-6" /> */}
                </div>
            </div>
        </>
    )
}

export default Navbar;