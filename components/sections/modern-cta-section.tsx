'use client'

import { Button } from '@/components/ui/button'
import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import { ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export function ModernCtaSection() {
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  return (
    <section className="py-20 md:py-24 bg-gradient-to-br from-purple-600 to-pink-600 relative z-10">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center space-x-2 bg-white/20 text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{locale === 'en' ? 'Ready to Transform Your TikTok?' : 'مستعد لتحويل تيك توك الخاص بك؟'}</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-white drop-shadow-lg">
            {locale === 'en' ? 'Join Thousands of Happy Creators Today!' : 'انضم لآلاف المبدعين السعداء اليوم!'}
          </h2>
          
          <p className="text-lg text-purple-100 mb-10 max-w-2xl mx-auto">
            {locale === 'en' 
              ? 'Unlock unparalleled growth and engagement with our cutting-edge AI-powered platform. Your viral journey starts here.'
              : 'اطلق العنان لنمو وتفاعل لا مثيل لهما مع منصتنا المتطورة المدعومة بالذكاء الاصطناعي. رحلتك نحو الانتشار تبدأ هنا.'
            }
          </p>
          
          <Link href="/signup">
            <Button
              size="lg"
              className="bg-white text-purple-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform duration-300 hover:scale-105"
            >
              {locale === 'en' ? 'Get Started Now' : 'ابدأ الآن'}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
