'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { useLocale } from '@/components/providers/locale-provider'
import { Star, Quote, Sparkles, TrendingUp, Users, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

export function ModernTestimonialsSection() {
  const { locale } = useLocale()

  const testimonials = locale === 'en' ? [
    {
      name: 'Sarah Johnson',
      username: '@sarahcreates',
      avatar: '/placeholder.svg?height=60&width=60&text=SJ',
      rating: 5,
      content: '🚀 TikTool is absolutely incredible! I went from 500 to 50K followers in just 3 months. The engagement is 100% real and my videos are now reaching millions!',
      followers: '52.3K',
      verified: true,
      growth: '+5000%',
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      name: 'Mike Chen',
      username: '@mikefitness',
      avatar: '/placeholder.svg?height=60&width=60&text=MC',
      rating: 5,
      content: '💪 As a fitness creator, authentic engagement was crucial. TikTool delivered exactly what they promised - real followers who actually engage with my content!',
      followers: '128K',
      verified: true,
      growth: '+2500%',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Emma Rodriguez',
      username: '@emmadances',
      avatar: '/placeholder.svg?height=60&width=60&text=ER',
      rating: 5,
      content: '✨ The growth was organic and sustainable! I\'ve been using TikTool for 6 months and my account keeps growing naturally. Best investment ever!',
      followers: '89.7K',
      verified: true,
      growth: '+1800%',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      name: 'David Kim',
      username: '@davidcooks',
      avatar: '/placeholder.svg?height=60&width=60&text=DK',
      rating: 5,
      content: '🍳 My cooking channel exploded after using TikTool! The followers are genuinely interested in my recipes and the engagement rates are through the roof!',
      followers: '76.2K',
      verified: true,
      growth: '+3200%',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      name: 'Lisa Thompson',
      username: '@lisalifestyle',
      avatar: '/placeholder.svg?height=60&width=60&text=LT',
      rating: 5,
      content: '🌟 TikTool\'s customer service is phenomenal! They guided me through everything and delivered amazing results. My lifestyle content is now viral!',
      followers: '94.5K',
      verified: true,
      growth: '+4100%',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Alex Martinez',
      username: '@alextech',
      avatar: '/placeholder.svg?height=60&width=60&text=AM',
      rating: 5,
      content: '🔥 I was skeptical at first, but TikTool completely changed my tech channel! Real followers, real engagement, real results. Absolutely recommend!',
      followers: '67.8K',
      verified: true,
      growth: '+2800%',
      gradient: 'from-indigo-500 to-purple-500'
    }
  ] : [
    {
      name: 'سارة أحمد',
      username: '@sarahcreates',
      avatar: '/placeholder.svg?height=60&width=60&text=سا',
      rating: 5,
      content: '🚀 تيك تول رائع بشكل لا يصدق! انتقلت من 500 إلى 50 ألف متابع في 3 أشهر فقط. التفاعل حقيقي 100% وفيديوهاتي تصل الآن للملايين!',
      followers: '52.3K',
      verified: true,
      growth: '+5000%',
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      name: 'محمد علي',
      username: '@mikefitness',
      avatar: '/placeholder.svg?height=60&width=60&text=مع',
      rating: 5,
      content: '💪 كمنشئ محتوى رياضي، كان التفاعل الأصيل أمراً بالغ الأهمية. تيك تول قدم بالضبط ما وعد به - متابعون حقيقيون يتفاعلون فعلاً مع المحتوى!',
      followers: '128K',
      verified: true,
      growth: '+2500%',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'فاطمة حسن',
      username: '@emmadances',
      avatar: '/placeholder.svg?height=60&width=60&text=فح',
      rating: 5,
      content: '✨ النمو كان طبيعياً ومستداماً! أستخدم تيك تول منذ 6 أشهر وحسابي يستمر في النمو بشكل طبيعي. أفضل استثمار على الإطلاق!',
      followers: '89.7K',
      verified: true,
      growth: '+1800%',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      name: 'أحمد محمود',
      username: '@davidcooks',
      avatar: '/placeholder.svg?height=60&width=60&text=أم',
      rating: 5,
      content: '🍳 قناة الطبخ الخاصة بي انفجرت بعد استخدام تيك تول! المتابعون مهتمون حقاً بوصفاتي ومعدلات التفاعل عالية جداً!',
      followers: '76.2K',
      verified: true,
      growth: '+3200%',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      name: 'نور الدين',
      username: '@lisalifestyle',
      avatar: '/placeholder.svg?height=60&width=60&text=ند',
      rating: 5,
      content: '🌟 خدمة العملاء في تيك تول استثنائية! أرشدوني خلال كل شيء وحققوا نتائج مذهلة. محتوى نمط الحياة الخاص بي أصبح فايرال!',
      followers: '94.5K',
      verified: true,
      growth: '+4100%',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      name: 'عبدالله سالم',
      username: '@alextech',
      avatar: '/placeholder.svg?height=60&width=60&text=عس',
      rating: 5,
      content: '🔥 كنت متشككاً في البداية، لكن تيك تول غير قناة التقنية الخاصة بي تماماً! متابعون حقيقيون، تفاعل حقيقي، نتائج حقيقية. أنصح به بشدة!',
      followers: '67.8K',
      verified: true,
      growth: '+2800%',
      gradient: 'from-indigo-500 to-purple-500'
    }
  ]

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-rose-100/50 via-transparent to-blue-100/50 dark:from-rose-950/20 dark:via-transparent dark:to-blue-950/20" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-rose-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{locale === 'en' ? 'Success Stories' : 'قصص النجاح'}</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-black mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            {locale === 'en' ? 'Creators Love TikTool' : 'المبدعون يحبون تيك تول'}
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {locale === 'en'
              ? '🎉 Join 50,000+ successful creators who have transformed their TikTok presence with our platform!'
              : '🎉 انضم لأكثر من 50,000 منشئ محتوى ناجح غيروا حضورهم على تيك توك مع منصتنا!'
            }
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <Card className="group relative h-full border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
                {/* Quote Icon */}
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote className="w-12 h-12 text-gray-600" />
                </div>

                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                <CardContent className="p-8 relative z-10">
                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed font-medium">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-14 h-14 ring-2 ring-gray-200 dark:ring-gray-700">
                        <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                        <AvatarFallback className={`bg-gradient-to-br ${testimonial.gradient} text-white font-bold`}>
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.name}</h4>
                          {testimonial.verified && (
                            <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.username}</p>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Badge className={`bg-gradient-to-r ${testimonial.gradient} text-white border-0`}>
                      <Users className="w-3 h-3 mr-1" />
                      {testimonial.followers}
                    </Badge>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {testimonial.growth}
                    </Badge>
                  </div>
                </CardContent>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent dark:from-gray-800/10 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl font-bold mb-8">
              {locale === 'en' ? '🏆 Trusted by Creators Worldwide' : '🏆 موثوق من قبل المبدعين حول العالم'}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-black mb-2">50K+</div>
                <div className="text-blue-100 text-sm">
                  {locale === 'en' ? 'Happy Creators' : 'مبدع سعيد'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black mb-2">2M+</div>
                <div className="text-blue-100 text-sm">
                  {locale === 'en' ? 'Orders Delivered' : 'طلب مسلم'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black mb-2">4.9/5</div>
                <div className="text-blue-100 text-sm">
                  {locale === 'en' ? 'Average Rating' : 'متوسط التقييم'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black mb-2">99.9%</div>
                <div className="text-blue-100 text-sm">
                  {locale === 'en' ? 'Success Rate' : 'معدل النجاح'}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
