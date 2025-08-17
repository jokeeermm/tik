'use client'

import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
Accordion,
AccordionContent,
AccordionItem,
AccordionTrigger,
} from '@/components/ui/accordion'
import { MessageCircle, Sparkles, HelpCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export function ModernFAQSection() {
const { locale } = useLocale()
const t = (key: string) => getTranslation(locale, key)

const faqs = locale === 'en' ? [
  {
    question: '🚀 What makes TikTool different from other services?',
    answer: 'TikTool uses advanced AI algorithms and real human networks to deliver authentic engagement. Unlike other services that use bots, we provide genuine followers who are actually interested in your content, ensuring sustainable growth and better algorithm performance.'
  },
  {
    question: '⚡ How quickly will I see results?',
    answer: 'Most users start seeing results within 24-48 hours! Our turbo-charged delivery system begins working immediately after payment verification. Full delivery typically completes within 3-7 days depending on your package size.'
  },
  {
    question: '🛡️ Is TikTool completely safe for my account?',
    answer: 'We use only organic growth methods that comply with TikTok\'s terms of service. Our AI-powered system mimics natural growth patterns, and we never use bots or fake accounts that could harm your profile.'
  },
  {
    question: '💳 What payment methods do you accept?',
    answer: 'We accept multiple secure payment methods including USDT (TRC20), Vodafone Cash, and RedotPay. All transactions are encrypted and secure. You\'ll need to upload payment proof for verification to ensure maximum security.'
  },
  {
    question: '🔄 Do you offer refunds if I\'re not satisfied?',
    answer: 'Yes! We offer a 30-day money-back guarantee. If we can\'t deliver the results as promised, we\'ll provide a full refund. Our success rate is 99.9%, so we\'re confident you\'ll love the results!'
  },
  {
    question: '📊 Can I track my order progress in real-time?',
    answer: 'Your personal dashboard provides real-time tracking of your order progress. You\'ll see live updates as followers, likes, and views are delivered to your account, plus detailed analytics and growth insights.'
  },
  {
    question: '🎯 Can you help me target specific audiences?',
    answer: 'Yes! Our advanced targeting system can focus on specific demographics, interests, and geographic locations. This ensures you get followers who are genuinely interested in your content niche for better engagement rates.'
  },
  {
    question: '🔧 What if I need help or have questions?',
    answer: 'Our AI-powered support team is available 24/7 through multiple channels including live chat, email, and our smart chatbot. We also provide personalized growth strategies and tips to maximize your TikTok success!'
  }
] : [
  {
    question: '🚀 ما الذي يجعل تيك تول مختلفاً عن الخدمات الأخرى؟',
    answer: 'يستخدم تيك تول خوارزميات ذكية متقدمة وشبكات بشرية حقيقية لتقديم تفاعل أصيل. على عكس الخدمات الأخرى التي تستخدم الروبوتات، نقدم متابعين حقيقيين مهتمين فعلاً بمحتواك، مما يضمن نمواً مستداماً وأداءً أفضل للخوارزمية.'
  },
  {
    question: '⚡ كم سرعة ظهور النتائج؟',
    answer: 'معظم المستخدمين يبدأون في رؤية النتائج خلال 24-48 ساعة! نظام التسليم فائق السرعة يبدأ العمل فوراً بعد التحقق من الدفع. التسليم الكامل عادة ما يكتمل خلال 3-7 أيام حسب حجم الباقة.'
  },
  {
    question: '🛡️ هل تيك تول آمن تماماً لحسابي؟',
    answer: 'بالطبع! نستخدم فقط طرق النمو الطبيعي التي تتوافق مع شروط خدمة تيك توك. نظامنا المدعوم بالذكاء الاصطناعي يحاكي أنماط النمو الطبيعية، ولا نستخدم أبداً روبوتات أو حسابات وهمية قد تضر بملفك الشخصي.'
  },
  {
    question: '💳 ما طرق الدفع التي تقبلونها؟',
    answer: 'نقبل طرق دفع آمنة متعددة بما في ذلك USDT (TRC20) وفودافون كاش وريدوت باي. جميع المعاملات مشفرة وآمنة. ستحتاج لرفع إثبات الدفع للتحقق لضمان الأمان الأقصى.'
  },
  {
    question: '🔄 هل تقدمون استرداد الأموال إذا لم أكن راضياً؟',
    answer: 'نعم! نقدم ضمان استرداد الأموال لمدة 30 يوماً. إذا لم نتمكن من تحقيق النتائج كما هو موعود، سنقدم استرداداً كاملاً. معدل نجاحنا 99.9%، لذا نحن واثقون أنك ستحب النتائج!'
  },
  {
    question: '📊 هل يمكنني تتبع تقدم طلبي في الوقت الفعلي؟',
    answer: 'بالطبع! لوحة التحكم الشخصية توفر تتبعاً في الوقت الفعلي لتقدم طلبك. ستشاهد تحديثات مباشرة أثناء تسليم المتابعين والإعجابات والمشاهدات لحسابك، بالإضافة لتحليلات مفصلة ورؤى النمو.'
  },
  {
    question: '🎯 هل يمكنكم مساعدتي في استهداف جماهير محددة؟',
    answer: 'نعم! نظام الاستهداف المتقدم يمكنه التركيز على ديموغرافيات واهتمامات ومواقع جغرافية محددة. هذا يضمن حصولك على متابعين مهتمين حقاً بمحتوى تخصصك لمعدلات تفاعل أفضل.'
  },
  {
    question: '🔧 ماذا لو احتجت مساعدة أو لدي أسئلة؟',
    answer: 'فريق الدعم المدعوم بالذكاء الاصطناعي متاح 24/7 عبر قنوات متعددة بما في ذلك الدردشة المباشرة والبريد الإلكتروني والروبوت الذكي. نقدم أيضاً استراتيجيات نمو شخصية ونصائح لتعظيم نجاحك على تيك توك!'
  }
]

return (
  <section id="faq" className="py-20 relative overflow-hidden">
    {/* Background Pattern */}
    <div className="absolute inset-0 opacity-30">
      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-purple-400/30 to-pink-500/30 rounded-full blur-3xl" />
    </div>

    <div className="container relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          <span>{locale === 'en' ? 'FAQ' : 'الأسئلة الشائعة'}</span>
        </div>
        
        <h2 className="text-4xl lg:text-5xl font-black mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          {locale === 'en' ? 'Got Questions? We\'ve Got Answers!' : 'لديك أسئلة؟ لدينا الإجابات!'}
        </h2>
        
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          {locale === 'en'
            ? '🤔 Find answers to the most common questions about our TikTok growth services and platform.'
            : '🤔 اعثر على إجابات للأسئلة الأكثر شيوعاً حول خدمات نمو تيك توك ومنصتنا.'
          }
        </p>
      </motion.div>
      
      <div className="max-w-4xl mx-auto mb-16">
        <Accordion type="single" collapsible className="space-y-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <AccordionItem 
                value={`item-${index}`} 
                className="border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <AccordionTrigger className="text-left hover:no-underline px-8 py-6 text-lg font-bold text-gray-900 dark:text-white group">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <HelpCircle className="w-5 h-5 text-white" />
                    </div>
                    <span>{faq.question}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-6 text-gray-600 dark:text-gray-300 leading-relaxed text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>

      {/* Removed "Still Have Questions?" CTA */}
    </div>
  </section>
)
}
