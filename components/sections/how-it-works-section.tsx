'use client'

import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import { CheckCircle, Upload, Zap, Sparkles, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

export function ModernHowItWorksSection() {
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  const steps = [
    {
      icon: CheckCircle,
      title: locale === 'en' ? '🎯 Choose Your Service' : '🎯 اختر خدمتك',
      description: locale === 'en' 
        ? 'Select from our premium TikTok growth services tailored to your goals and budget.'
        : 'اختر من خدمات نمو تيك توك المميزة المصممة خصيصاً لأهدافك وميزانيتك.',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20'
    },
    {
      icon: Upload,
      title: locale === 'en' ? '💳 Secure Payment' : '💳 دفع آمن',
      description: locale === 'en'
        ? 'Complete your order with our secure payment system and upload verification proof.'
        : 'أكمل طلبك مع نظام الدفع الآمن وارفع إثبات التحقق.',
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20'
    },
    {
      icon: Zap,
      title: locale === 'en' ? '🚀 Watch Growth' : '🚀 شاهد النمو',
      description: locale === 'en'
        ? 'Sit back and watch your TikTok account grow with real, organic engagement in real-time.'
        : 'استرخ وشاهد حساب تيك توك ينمو بتفاعل حقيقي وطبيعي في الوقت الفعلي.',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20'
    }
  ]

  return (
    <section id="how-it-works" className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-100/50 via-transparent to-pink-100/50 dark:from-indigo-950/20 dark:via-transparent dark:to-pink-950/20" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{locale === 'en' ? 'How It Works' : 'كيف يعمل'}</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-black mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            {locale === 'en' ? 'Get Started in 3 Easy Steps' : 'ابدأ في 3 خطوات سهلة'}
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {locale === 'en'
              ? '⚡ Our streamlined process makes growing your TikTok account as easy as 1-2-3!'
              : '⚡ عمليتنا المبسطة تجعل نمو حساب تيك توك سهلاً مثل 1-2-3!'
            }
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8 relative mb-16">
          {/* Connection Lines */}
          <div className="hidden md:block absolute top-1/2 left-1/3 right-1/3 h-1 bg-gradient-to-r from-blue-200 via-green-200 to-purple-200 dark:from-blue-800 dark:via-green-800 dark:to-purple-800 transform -translate-y-1/2 z-0 rounded-full" />
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="relative z-10 text-center group"
            >
              <div className={`bg-gradient-to-br ${step.bgGradient} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border-0 relative overflow-hidden`}>
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative mb-8"
                  >
                    <div className={`w-24 h-24 bg-gradient-to-br ${step.gradient} rounded-3xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                      <step.icon className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-full flex items-center justify-center text-lg font-black shadow-lg">
                      {index + 1}
                    </div>
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white group-hover:text-gray-800 dark:group-hover:text-gray-100 transition-colors">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA (removed "View Pricing") */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-200/50 dark:border-gray-700/50">
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              {locale === 'en' ? '🎉 Ready to Go Viral?' : '🎉 مستعد للانتشار؟'}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              {locale === 'en' 
                ? 'Join thousands of creators who have transformed their TikTok presence with our platform!'
                : 'انضم لآلاف المبدعين الذين غيروا حضورهم على تيك توك مع منصتنا!'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 group border-0"
              >
                {locale === 'en' ? '🚀 Start Growing Now' : '🚀 ابدأ النمو الآن'}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
