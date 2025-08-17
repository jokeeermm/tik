'use client'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import Link from 'next/link'
import { Star, TrendingUp, Users, Zap, ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export function ModernHeroSection() {
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-purple-500/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-gradient-to-br from-pink-400/30 to-blue-500/30 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-indigo-300/20 to-cyan-300/20 rounded-full blur-3xl animate-spin-slow" />
      </div>

      <div className="container relative z-10 py-20">
        <div className="text-center space-y-8">
          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 text-sm font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
              <Sparkles className="w-4 h-4" />
              <span>{locale === 'en' ? '🚀 #1 TikTok Growth Platform' : '🚀 منصة نمو تيك توك رقم 1'}</span>
            </Badge>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {locale === 'en' ? 'Grow Your' : 'اجعل'}
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">
                {locale === 'en' ? 'TikTok' : 'تيك توك'}
              </span>
              <br />
              <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
                {locale === 'en' ? 'Viral' : 'فايرال'}
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {locale === 'en' 
                ? '🎯 Get authentic followers, likes & views with our AI-powered growth system. Join 50K+ creators who trust TikTool!'
                : '🎯 احصل على متابعين وإعجابات ومشاهدات حقيقية مع نظام النمو المدعوم بالذكاء الاصطناعي. انضم لأكثر من 50 ألف منشئ محتوى يثقون في تيك تول!'
              }
            </p>
          </motion.div>

          {/* Interactive Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 py-8"
          >
            {[
              { icon: Users, value: '50K+', label: locale === 'en' ? 'Happy Creators' : 'منشئ سعيد', color: 'from-blue-500 to-cyan-500' },
              { icon: TrendingUp, value: '2M+', label: locale === 'en' ? 'Orders Delivered' : 'طلب مسلم', color: 'from-purple-500 to-pink-500' },
              { icon: Star, value: '4.9/5', label: locale === 'en' ? 'Rating' : 'تقييم', color: 'from-yellow-500 to-orange-500' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button (removed "Watch Demo") */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              asChild
            >
              <Link href="#services">
                <Zap className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                {locale === 'en' ? 'Start Growing Now' : 'ابدأ النمو الآن'}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 pt-8"
          >
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {locale === 'en' ? 'Rated 4.9/5 by 10,000+ users' : 'تقييم 4.9/5 من أكثر من 10,000 مستخدم'}
              </span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>{locale === 'en' ? '24/7 Live Support' : 'دعم مباشر 24/7'}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-bounce delay-1000">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
          <TrendingUp className="w-8 h-8 text-white" />
        </div>
      </div>
      
      <div className="absolute bottom-20 right-10 animate-bounce delay-2000">
        <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
          <Users className="w-8 h-8 text-white" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center animate-bounce">
          <div className="w-1 h-3 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full mt-2 animate-pulse"></div>
        </div>
      </motion.div>
    </section>
  )
}
