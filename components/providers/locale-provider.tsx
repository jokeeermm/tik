'use client'

import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { usePathname, useRouter } from 'next/navigation'

type Locale = 'en' | 'ar'

type LocaleContextType = {
  locale: Locale
  setLocale: (newLocale: Locale) => void
  toggleLocale: () => void
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined)

export default function LocaleProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [locale, setLocaleState] = useState<Locale>('en') // Default to 'en'

  useEffect(() => {
    // Attempt to get locale from URL or localStorage on initial load
    const pathLocale = pathname.split('/')[1] as Locale;
    if (pathLocale === 'en' || pathLocale === 'ar') {
      setLocaleState(pathLocale);
    } else {
      // Fallback to localStorage or default
      const storedLocale = localStorage.getItem('locale') as Locale;
      if (storedLocale === 'en' || storedLocale === 'ar') {
        setLocaleState(storedLocale);
      }
    }
  }, [pathname]);

  const setLocale = useCallback((newLocale: Locale) => {
    if (newLocale !== locale) {
      setLocaleState(newLocale)
      localStorage.setItem('locale', newLocale)
      // Update URL without full page reload
      const currentPathParts = pathname.split('/');
      currentPathParts[1] = newLocale; // Assuming locale is the first path segment
      router.replace(currentPathParts.join('/'));
    }
  }, [locale, pathname, router])

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'en' ? 'ar' : 'en')
  }, [locale, setLocale])

  useEffect(() => {
    // Set dir attribute on html tag for RTL support
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LocaleContext.Provider>
  )
}

export const useLocale = () => {
  const context = useContext(LocaleContext)
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider')
  }
  return context
}
