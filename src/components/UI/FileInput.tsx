import { cn } from '@/lib/utils'
import { ImagePlus, X, FileImage } from 'lucide-react'
import { useState, useRef } from 'react'
import { useI18n } from "@/hooks/useI18n";

interface FileInputProps {
    name?: string
    id?: string
    accept?: string
    maxSizeMB?: number // Optionnel : validation taille
    onFileSelect?: (file: File | null) => void // Callback pour prévisualisation/etc.
    className?: string
    disabled?: boolean
}

export const FileInput = ({
    name = 'image',
    id = 'image-upload',
    accept = 'image/*',
    maxSizeMB,
    onFileSelect,
    className,
    disabled = false,
}: FileInputProps) => {
    const [fileName, setFileName] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)
    const inputRef = useRef<HTMLInputElement>(null)
    const { t } = useI18n()

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        setError(null)

        if (!file) {
        setFileName(null)
        onFileSelect?.(null)
        return
        }

        //validation taille
        if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
            setError(`File too large. Max ${maxSizeMB}MB.`)
            setFileName(null)
            onFileSelect?.(null)
        if (inputRef.current) inputRef.current.value = ''
            return
        }

        setFileName(file.name)
        onFileSelect?.(file)
    }

    const handleRemove = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setFileName(null)
        setError(null)
        onFileSelect?.(null)
        if (inputRef.current) inputRef.current.value = ''
    }

    const triggerInput = () => {
        if (!disabled) inputRef.current?.click()
    }

    return (
        <div className={cn('w-full', className)}>
            {/* input natif caché */}
            <input
                ref={inputRef}
                type="file"
                id={id}
                name={name}
                accept={accept}
                className="hidden"
                onChange={handleFileChange}
                disabled={disabled}
            />

            <div
                onClick={triggerInput}
                className={cn(
                    'flex items-center justify-between w-full',
                    'bg-[#F6F4FC] rounded-xl px-5 h-16',
                    'shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] border border-[#EBE8F5]',
                    'cursor-pointer transition-all duration-200', 
                    disabled && 'opacity-50 cursor-not-allowed',
                    error && 'border-red-300 bg-red-50/50'
                )}
            >
                {/* left : Icone + Texte ou Nom de fichier */}
                <div className="flex items-center gap-3 min-w-0">
                    {fileName ? (
                        <>
                            <FileImage className="w-5 h-5 text-purple-500 flex-shrink-0" />
                            <span className="text-sm text-[#5C596F] font-nunito truncate"> {/* text-gray-700 -> text-[#5C596F] */}
                                {fileName}
                            </span>
                        </>
                    ) : (
                        <>
                            <ImagePlus className="w-5 h-5 text-[#9A96B1] flex-shrink-0" /> {/* text-gray-400 -> text-[#9A96B1] */}
                            <span className="text-sm text-[#9A96B1] font-nunito italic text-sm"> {/* text-gray-400 -> text-[#9A96B1] */}
                                {t("message.addImg")} <span className="hidden sm:inline">(optional)</span>
                            </span>
                        </>
                    )}
                </div>

                {/* right : Bouton de suppression X */}
                <div className="flex items-center">
                    {fileName ? (
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation(); 
                                handleRemove(e);
                            }}
                            className="p-1.5 rounded-full hover:bg-gray-200/50 transition-colors"
                            aria-label="Remove file"
                        >
                            <X className="w-4 h-4 text-[#5C596F]" /> {/* text-gray-500 -> text-[#5C596F] */}
                        </button>
                    ) : (
                        <span className="text-xs text-purple-500 font-semibold font-nunito select-none text-sm">
                            {t("message.browse")}
                        </span>
                    )}
                </div>
            </div>

            {/* message d'erreur */}
            {error && (
                <p className="mt-2 text-sm text-red-500 font-nunito">{error}</p>
            )}
        </div>
    )
}

export default FileInput;