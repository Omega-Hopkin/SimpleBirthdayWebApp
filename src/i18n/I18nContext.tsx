import { createContext, useState, useCallback, type ReactNode } from 'react'
import en from './en.json'
import es from './es.json'

type Lang = 'en' | 'es'

const translations = { en, es } as const

function resolvePath(obj: Record<string, unknown>, path: string): string {
    const keys = path.split('.')
    let current: unknown = obj
    for (const key of keys) {
        if (current && typeof current === 'object' && key in current) {
            current = (current as Record<string, unknown>)[key]
        } else {
            return path
        }
    }
    return typeof current === 'string' ? current : path
}

export interface I18nContextValue {
    lang: Lang
    setLang: (lang: Lang) => void
    t: (key: string) => string
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>('en')

    const t = useCallback((key: string) => {
    return resolvePath(translations[lang] as unknown as Record<string, unknown>, key)
    }, [lang])

    return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
        {children}
    </I18nContext.Provider>
    )
}
