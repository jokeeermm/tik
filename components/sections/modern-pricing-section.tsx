'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import { CheckCircle, Star, Zap, Sparkles, ArrowRight, Crown } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export function ModernPricingSection() {
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  const pricingPlans = [
    {
      id: 'starter',
      name: locale === 'en' ? '🌟 Starter' : '🌟 المبتدئ',
      description: locale === 'en' ? 'Perfect for new creators' : 'مثالي للمبدعين الجدد',
      price: '$29',
      originalPrice: '$49',
      features: [
        locale === 'en' ? '1,000 TikTok Followers' : '1,000 متابع تيك توك',
        locale === 'en' ? '5,000 Likes' : '5,000 إعجاب',
        locale === 'en' ? '10,000 Views' : '10,000 مشاهدة',
        locale === 'en' ? 'Basic Analytics' : 'تحليلات أساسية',
        locale === 'en' ? 'Email Support' : 'دعم بريد إلكتروني',
      ],
      popular: false,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20'
    },
    {
      id: 'growth',
      name: locale === 'en' ? '🚀 Growth Pro' : '🚀 النمو المحترف',
      description: locale === 'en' ? 'Most popular choice' : 'الخيار الأكثر شعبية',
      price: '$79',
      originalPrice: '$129',
      features: [
        locale === 'en' ? '5,000 TikTok Followers' : '5,000 متابع تيك توك',
        locale === 'en' ? '25,000 Likes' : '25,000 إعجاب',
        locale === 'en' ? '50,000 Views' : '50,000 مشاهدة',
        locale === 'en' ? '500 Comments' : '500 تعليق',
        locale === 'en' ? 'Advanced Analytics' : 'تحليلات متقدمة',
        locale === 'en' ? 'Priority Support' : 'دعم أولوية',
        locale === 'en' ? 'Growth Strategy Guide' : 'دليل استراتيجية النمو',
      ],
      popular: true,
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20'
    },
    {
      id: 'pro',
      name: locale === 'en' ? '👑 Elite' : '👑 النخبة',
      description: locale === 'en' ? 'For viral creators' : 'للمبدعين الفايراليين',
      price: '$199',
      originalPrice: '$299',
      features: [
        locale === 'en' ? '15,000 TikTok Followers' : '15,000 متابع تيك توك',
        locale === 'en' ? '75,000 Likes' : '75,000 إعجاب',
        locale === 'en' ? '150,000 Views' : '150,000 مشاهدة',
        locale === 'en' ? '2,000 Comments' : '2,000 تعليق',
        locale === 'en' ? 'Live Stream Boost' : 'تعزيز البث المباشر',
        locale === 'en' ? 'Premium Analytics' : 'تحليلات مميزة',
        locale === 'en' ? '24/7 VIP Support' : 'دعم VIP 24/7',
        locale === 'en' ? 'Personal Growth Manager' : 'مدير نمو شخصي',
      ],
      popular: false,
      gradient: 'from-yellow-500 to-orange-500',
      bgGradient: 'from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20'
    }
  ]

  return (
    <section id="pricing" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-purple-400/30 to-pink-500/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-cyan-500/30 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{locale === 'en' ? 'Pricing Plans' : 'خطط الأسعار'}</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-black mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            {locale === 'en' ? 'Choose Your Growth Plan' : 'اختر خطة النمو الخاصة بك'}
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {locale === 'en'
              ? '💎 Unlock your TikTok potential with our premium growth packages designed for every creator level.'
              : '💎 اطلق إمكانات تيك توك مع باقات النمو المميزة المصممة لكل مستوى من المبدعين.'
            }
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`relative ${plan.popular ? 'scale-105 z-10' : ''}`}
            >
              <Card className={`group relative h-full border-0 bg-gradient-to-br ${plan.bgGradient} hover:shadow-2xl transition-all duration-500 overflow-hidden`}>
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-2 text-sm font-bold shadow-lg border-0">
                      <Crown className="w-4 h-4 mr-1" />
                      {locale === 'en' ? '🔥 Most Popular' : '🔥 الأكثر شعبية'}
                    </Badge>
                  </div>
                )}

                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                <CardHeader className="text-center pb-8 relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`w-20 h-20 bg-gradient-to-br ${plan.gradient} rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                  >
                    {plan.id === 'starter' && <Star className="w-10 h-10 text-white" />}
                    {plan.id === 'growth' && <Zap className="w-10 h-10 text-white" />}
                    {plan.id === 'pro' && <Crown className="w-10 h-10 text-white" />}
                  </motion.div>
                  
                  <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {plan.name}
                  </CardTitle>
                  
                  <CardDescription className="text-gray-600 dark:text-gray-300 mb-6">
                    {plan.description}
                  </CardDescription>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2">
                      <span className={`text-5xl font-black bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                        {plan.price}
                      </span>
                      <div className="text-left">
                        <div className="text-sm text-gray-500 line-through">{plan.originalPrice}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{locale === 'en' ? 'one-time' : 'دفعة واحدة'}</div>
                      </div>
                    </div>
                    <div className="mt-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                        {locale === 'en' ? '💰 Save 40%' : '💰 وفر 40%'}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6 relative z-10">
                  <div className="space-y-4">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    className={`w-full bg-gradient-to-r ${plan.gradient} hover:shadow-lg text-white py-6 text-lg font-bold rounded-2xl transition-all duration-300 group/btn border-0`}
                    asChild
                  >
                    <Link href="/signup">
                      <Zap className="w-5 h-5 mr-2" />
                      {locale === 'en' ? '🚀 Get Started' : '🚀 ابدأ الآن'}
                      <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>

                  <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                    {locale === 'en' ? '✅ No monthly fees • One-time payment' : '✅ بدون رسوم شهرية • دفعة واحدة'}
                  </p>
                </CardContent>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent dark:from-gray-800/10 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl font-bold mb-4">
              {locale === 'en' ? '🛡️ 100% Money-Back Guarantee' : '🛡️ ضمان استرداد الأموال 100%'}
            </h3>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              {locale === 'en' 
                ? 'Try TikTool risk-free! If you\'re not completely satisfied with your results, we\'ll refund every penny within 30 days.'
                : 'جرب تيك تول بدون مخاطر! إذا لم تكن راضياً تماماً عن النتائج، سنسترد كل قرش خلال 30 يوماً.'
              }
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-300" />
                <span>{locale === 'en' ? '30-Day Guarantee' : 'ضمان 30 يوم'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-300" />
                <span>{locale === 'en' ? '24/7 Support' : 'دعم 24/7'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-300" />
                <span>{locale === 'en' ? 'Instant Delivery' : 'تسليم فوري'}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
