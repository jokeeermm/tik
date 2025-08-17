'use client'

import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import { Shield, Zap, Users, TrendingUp, Clock, Award, Sparkles } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { motion } from 'framer-motion'

export function ModernBenefitsSection() {
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  const benefits = [
    {
      icon: Shield,
      title: locale === 'en' ? '100% Safe & Secure' : '100% آمن ومحمي',
      description: locale === 'en' 
        ? 'Advanced AI algorithms ensure your account safety with organic growth methods.'
        : 'خوارزميات ذكية متقدمة تضمن أمان حسابك مع طرق النمو الطبيعي.',
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20'
    },
    {
      icon: Zap,
      title: locale === 'en' ? 'Lightning Fast Results' : 'نتائج سريعة كالبرق',
      description: locale === 'en'
        ? 'See real growth within 24 hours with our turbo-charged delivery system.'
        : 'شاهد النمو الحقيقي خلال 24 ساعة مع نظام التسليم فائق السرعة.',
      gradient: 'from-yellow-500 to-orange-500',
      bgGradient: 'from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20'
    },
    {
      icon: Users,
      title: locale === 'en' ? 'Real Human Engagement' : 'تفاعل بشري حقيقي',
      description: locale === 'en'
        ? 'Connect with genuine TikTok users who are interested in your content.'
        : 'تواصل مع مستخدمي تيك توك الحقيقيين المهتمين بمحتواك.',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20'
    },
    {
      icon: TrendingUp,
      title: locale === 'en' ? 'Algorithm Optimization' : 'تحسين الخوارزمية',
      description: locale === 'en'
        ? 'Boost your content visibility with our algorithm-friendly growth strategies.'
        : 'عزز رؤية المحتوى مع استراتيجيات النمو المتوافقة مع الخوارزمية.',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20'
    },
    {
      icon: Clock,
      title: locale === 'en' ? '24/7 Smart Support' : 'دعم ذكي 24/7',
      description: locale === 'en'
        ? 'AI-powered support team available around the clock for instant assistance.'
        : 'فريق دعم مدعوم بالذكاء الاصطناعي متاح على مدار الساعة للمساعدة الفورية.',
      gradient: 'from-indigo-500 to-blue-500',
      bgGradient: 'from-indigo-50 to-blue-50 dark:from-indigo-950/20 dark:to-blue-950/20'
    },
    {
      icon: Award,
      title: locale === 'en' ? 'Success Guarantee' : 'ضمان النجاح',
      description: locale === 'en'
        ? 'We guarantee results or your money back - no questions asked!'
        : 'نضمن النتائج أو نسترد أموالك - بدون أسئلة!',
      gradient: 'from-red-500 to-pink-500',
      bgGradient: 'from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20'
    }
  ]

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-100/50 via-transparent to-purple-100/50 dark:from-blue-950/20 dark:via-transparent dark:to-purple-950/20" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{locale === 'en' ? 'Why Choose TikTool?' : 'لماذا تختار تيك تول؟'}</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-black mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            {locale === 'en' ? 'Supercharge Your Growth' : 'عزز نموك بقوة خارقة'}
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {locale === 'en'
              ? 'Experience the most advanced TikTok growth platform with cutting-edge AI technology and guaranteed results.'
              : 'اختبر أكثر منصات نمو تيك توك تقدماً مع تقنية الذكاء الاصطناعي المتطورة والنتائج المضمونة.'
            }
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <Card className={`group h-full border-0 bg-gradient-to-br ${benefit.bgGradient} hover:shadow-2xl transition-all duration-500 overflow-hidden relative`}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-gray-800/50 dark:to-transparent" />
                
                <CardContent className="p-8 text-center relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`w-20 h-20 bg-gradient-to-br ${benefit.gradient} rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                  >
                    <benefit.icon className="w-10 h-10 text-white" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white group-hover:text-gray-800 dark:group-hover:text-gray-100 transition-colors">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-white/20 dark:via-gray-800/10 dark:to-gray-800/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-lg">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-gray-700 dark:text-gray-300 font-medium">
              {locale === 'en' ? '🔥 Join 50,000+ successful creators today!' : '🔥 انضم لأكثر من 50,000 منشئ محتوى ناجح اليوم!'}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
