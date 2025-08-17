'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useSupabase } from '@/components/providers/supabase-provider'
import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import type { Service } from '@/lib/types'
import { Users, Heart, Play, MessageCircle, Radio, Star, CheckCircle, Sparkles, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const iconMap = {
  users: Users,
  heart: Heart,
  play: Play,
  'message-circle': MessageCircle,
  radio: Radio,
}

const gradients = [
  'from-blue-500 to-cyan-500',
  'from-purple-500 to-pink-500',
  'from-green-500 to-emerald-500',
  'from-orange-500 to-red-500',
  'from-indigo-500 to-purple-500',
]

export function ModernServicesSection() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const { supabase } = useSupabase()
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  useEffect(() => {
    const fetchServices = async () => {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('created_at')

      if (data && !error) {
        setServices(data)
      }
      setLoading(false)
    }

    fetchServices()
  }, [supabase])

  if (loading) {
    return (
      <section id="services" className="py-20 relative overflow-hidden">
        <div className="container">
          <div className="text-center mb-16">
            <div className="h-8 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-full w-48 mx-auto mb-6 animate-pulse" />
            <div className="h-12 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-2xl w-96 mx-auto mb-4 animate-pulse" />
            <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-xl w-[600px] mx-auto animate-pulse" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="animate-pulse border-0 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700">
                <CardHeader>
                  <div className="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-3xl mb-4" />
                  <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-3/4" />
                  <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full" />
                </CardHeader>
                <CardContent>
                  <div className="h-12 bg-gray-300 dark:bg-gray-600 rounded-xl" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-blue-400/30 to-purple-500/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-gradient-to-br from-pink-400/30 to-orange-500/30 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{locale === 'en' ? 'Our Premium Services' : 'خدماتنا المميزة'}</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-black mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            {locale === 'en' ? 'Boost Your TikTok Game' : 'عزز لعبة تيك توك الخاصة بك'}
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {locale === 'en' 
              ? '🚀 Choose from our AI-powered growth services designed to skyrocket your TikTok presence with authentic engagement.'
              : '🚀 اختر من خدمات النمو المدعومة بالذكاء الاصطناعي المصممة لإطلاق حضورك على تيك توك مع التفاعل الأصيل.'
            }
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Users
            const serviceName = locale === 'ar' ? service.name_ar : service.name
            const serviceDescription = locale === 'ar' ? service.description_ar : service.description
            const gradient = gradients[index % gradients.length]
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <Card className="group relative h-full border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  {/* Popular Badge */}
                  {service.category === 'followers' && (
                    <div className="absolute top-4 right-4 z-20">
                      <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 shadow-lg">
                        <Star className="w-3 h-3 mr-1" />
                        {locale === 'en' ? '🔥 Popular' : '🔥 الأكثر طلباً'}
                      </Badge>
                    </div>
                  )}

                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                  <CardHeader className="pb-4 relative z-10">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className={`w-20 h-20 bg-gradient-to-br ${gradient} rounded-3xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                    >
                      <IconComponent className="w-10 h-10 text-white" />
                    </motion.div>
                    
                    <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-gray-800 dark:group-hover:text-gray-100 transition-colors">
                      {serviceName}
                    </CardTitle>
                    
                    <CardDescription className="text-gray-600 dark:text-gray-300">
                      {serviceDescription}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-6 relative z-10">
                    {/* Pricing */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className={`text-3xl font-black bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                          ${service.price_per_unit}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {locale === 'en' ? 'per unit' : 'لكل وحدة'}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {locale === 'en' ? 'Min:' : 'الحد الأدنى:'} {service.min_quantity.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {locale === 'en' ? 'Max:' : 'الحد الأقصى:'} {service.max_quantity.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-3">
                      {[
                        locale === 'en' ? '✨ Real & Active Users' : '✨ مستخدمون حقيقيون ونشطون',
                        locale === 'en' ? '⚡ Instant Delivery' : '⚡ تسليم فوري',
                        locale === 'en' ? '🛡️ 100% Safe & Secure' : '🛡️ آمن ومحمي 100%',
                        locale === 'en' ? '🎯 Targeted Growth' : '🎯 نمو مستهدف'
                      ].map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <Button 
                      className={`w-full bg-gradient-to-r ${gradient} hover:shadow-lg text-white py-6 text-lg font-bold rounded-2xl transition-all duration-300 group/btn border-0`}
                      asChild
                    >
                      <Link href={`/dashboard/order?service=${service.id}`}>
                        {locale === 'en' ? '🚀 Order Now' : '🚀 اطلب الآن'}
                        <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Removed "Need a Custom Package?" CTA */}
      </div>
    </section>
  )
}
