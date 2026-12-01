// components/Letter.tsx
import { Card } from './UI/Card'
import { sparkle, ribbon, ribbon_lavender } from '../assets/images/images'
import { X } from 'lucide-react'
import { useI18n } from '@/hooks/useI18n'

interface LetterProps {
  isOpen: boolean
  onClose: () => void
}

export const Letter = ({ isOpen, onClose }: LetterProps) => {
    const { t } = useI18n()
    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-6" onClick={onClose}>
            <div onClick={(e) => e.stopPropagation()}>
                <Card
                    title={t("letter.title")}
                    description=""
                    variant="simple"
                    color="#f3f3d7ff"
                    gradient="to-r from-[#f3f3d7ff] via-[#f3f3d7ff] to-[#f3f3d7ff]"
                    className="p-6 relative"
                    iconRight={
                        <X 
                            onClick={onClose} 
                            className="absolute top-4 right-4 h-5 w-5 cursor-pointer text-gray-600 hover:text-black transition" 
                        />
                    }
                    >
                    <img 
                        src={sparkle} 
                        alt="sparkle" 
                        className="absolute top-[35px] left-[30px] sm:top-12 md:top-12 right-4 sm:right-8 md:right-10 lg:top-[30px] lg:left-[90px] w-10 sm:w-12 md:w-14 h-auto object-contain pointer-events-none select-none rotate-12" 
                    />
                    
                    <img
                        src={ribbon_lavender}
                        alt="ribbon"
                        className="absolute right-4 top-[40%] lg:top-[55%] -translate-y-1/2 w-12 sm:w-14 md:w-16 lg:w-20 h-auto object-contain pointer-events-none select-none -rotate-6"
                    />

                    <p className="relative text-center font-[caveat] font-bold text-xl z-10 break-words">
                        {t("letter.p1")}
                    </p>
                    <p className="relative text-center font-[caveat] font-bold text-xl z-10 break-words">
                        {t("letter.p2")}
                    </p>
                    <p className="relative text-center mb-8 font-[caveat] font-bold text-xl z-10 break-words">
                        {t("letter.p3")}
                    </p>

                    <p className="text-right font-[pacifico] text-[#2D264B]">{t("letter.signature")}</p>

                    <img
                        src={ribbon}
                        alt="ribbon"
                        className="absolute bottom-12 left-4 w-12 sm:w-14 md:w-16 lg:w-20 h-auto object-contain pointer-events-none select-none -rotate-[30deg]"
                    />
                </Card>
            </div>
        </div>
    )
}