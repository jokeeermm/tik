'use client'

import Link from 'next/link'
import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'

export function Footer() {
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 md:py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white">
            <img src="/placeholder.svg?height=24&width=24" alt="TikTool Logo" className="h-6 w-6" />
            {t('appName')}
          </Link>
          <p className="text-sm leading-relaxed">
            {locale === 'en' ? 'Your ultimate partner for TikTok growth. Get real followers, likes, and views with our advanced AI-powered platform.' : 'شريكك الأمثل لنمو تيك توك. احصل على متابعين وإعجابات ومشاهدات حقيقية مع منصتنا المتقدمة المدعومة بالذكاء الاصطناعي.'}
          </p>
          <div className="flex space-x-4">
            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
              <Facebook className="h-6 w-6" />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
              <Instagram className="h-6 w-6" />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
              <Twitter className="h-6 w-6" />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
              <Youtube className="h-6 w-6" />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">{locale === 'en' ? 'Quick Links' : 'روابط سريعة'}</h3>
          <ul className="space-y-2">
            <li><Link href="#benefits" className="text-sm hover:text-white transition-colors">{t('benefits.title')}</Link></li>
            <li><Link href="#services" className="text-sm hover:text-white transition-colors">{t('services.title')}</Link></li>
            <li><Link href="#pricing" className="text-sm hover:text-white transition-colors">{t('pricing.title')}</Link></li>
            <li><Link href="#faq" className="text-sm hover:text-white transition-colors">{t('faq.title')}</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">{locale === 'en' ? 'Support' : 'الدعم'}</h3>
          <ul className="space-y-2">
            <li><Link href="/dashboard" className="text-sm hover:text-white transition-colors">{t('dashboard')}</Link></li>
            <li><Link href="/login" className="text-sm hover:text-white transition-colors">{t('login')}</Link></li>
            <li><Link href="/signup" className="text-sm hover:text-white transition-colors">{t('signup')}</Link></li>
            {/* Removed external contact link */}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">{locale === 'en' ? 'Legal' : 'قانوني'}</h3>
          <ul className="space-y-2">
            <li><Link href="#" className="text-sm hover:text-white transition-colors">{locale === 'en' ? 'Privacy Policy' : 'سياسة الخصوصية'}</Link></li>
            <li><Link href="#" className="text-sm hover:text-white transition-colors">{locale === 'en' ? 'Terms of Service' : 'شروط الخدمة'}</Link></li>
            <li><Link href="#" className="text-sm hover:text-white transition-colors">{locale === 'en' ? 'Refund Policy' : 'سياسة الاسترداد'}</Link></li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 text-center border-t border-gray-700 mt-8 pt-8">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {t('appName')}. {locale === 'en' ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}
        </p>
      </div>
    </footer>
  )
}
