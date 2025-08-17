'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useSupabase } from '@/components/providers/supabase-provider'
import { useToast } from '@/hooks/use-toast'
import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import type { Service } from '@/lib/types'
import { Loader2 } from 'lucide-react'

export default function OrderPage() {
  const { supabase } = useSupabase()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  const [services, setServices] = useState<Service[]>([])
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [tiktokLink, setTiktokLink] = useState('')
  const [quantity, setQuantity] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('')
  const [notes, setNotes] = useState('')
  const [totalAmount, setTotalAmount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true)
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }
      setUser(user)

      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('name')

      if (data && !error) {
        setServices(data)
        const serviceIdFromUrl = searchParams.get('service')
        if (serviceIdFromUrl) {
          const preSelected = data.find(s => s.id === serviceIdFromUrl)
          if (preSelected) {
            setSelectedService(preSelected)
          }
        }
      } else if (error) {
        toast.error(t('error'), { description: t('order.fetch_services_error') })
      }
      setLoading(false)
    }

    fetchInitialData()
  }, [supabase, router, searchParams, toast, t])

  useEffect(() => {
    if (selectedService && quantity) {
      const qty = parseInt(quantity)
      if (!isNaN(qty) && qty >= selectedService.min_quantity && qty <= selectedService.max_quantity) {
        setTotalAmount(qty * selectedService.price_per_unit)
      } else {
        setTotalAmount(0)
      }
    } else {
      setTotalAmount(0)
    }
  }, [selectedService, quantity])

  const handleServiceChange = (serviceId: string) => {
    const service = services.find(s => s.id === serviceId)
    setSelectedService(service || null)
    setQuantity('') // Reset quantity when service changes
  }

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuantity(value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedService || !user) return

    const qty = parseInt(quantity)

    if (!tiktokLink || !qty || !paymentMethod) {
      toast.error(t('error'), { description: t('order.fill_all_fields') })
      return
    }

    if (qty < selectedService.min_quantity || qty > selectedService.max_quantity) {
      toast.error(t('error'), {
        description: t('order.quantity_range_error', {
          min: selectedService.min_quantity,
          max: selectedService.max_quantity,
        }),
      })
      return
    }

    setSubmitting(true)

    try {
      const { data, error } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          service_id: selectedService.id,
          tiktok_link: tiktokLink,
          quantity: qty,
          total_amount: totalAmount,
          payment_method: paymentMethod,
          notes: notes || null,
          status: 'pending', // Initial status
        })

      if (error) {
        toast.error(t('error'), { description: error.message })
      } else {
        toast.success(t('success'), { description: t('order.order_placed_success') })
        router.push('/dashboard/orders')
      }
    } catch (err) {
      toast.error(t('error'), { description: t('order.unexpected_error') })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">{t('loading')}</span>
      </div>
    )
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{t('order.place_new_order')}</CardTitle>
        <CardDescription>{t('order.fill_order_details')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-2">
            <Label htmlFor="service">{t('order.service')}</Label>
            <Select onValueChange={handleServiceChange} value={selectedService?.id || ''}>
              <SelectTrigger id="service">
                <SelectValue placeholder={t('order.select_service')} />
              </SelectTrigger>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service.id} value={service.id}>
                    {locale === 'ar' ? service.name_ar : service.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedService && (
            <>
              <div className="grid gap-2">
                <Label htmlFor="tiktokLink">{t('order.tiktok_link')}</Label>
                <Input
                  id="tiktokLink"
                  type="url"
                  placeholder={t('order.tiktok_link_placeholder')}
                  value={tiktokLink}
                  onChange={(e) => setTiktokLink(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="quantity">{t('order.quantity')}</Label>
                <Input
                  id="quantity"
                  type="number"
                  placeholder={`${selectedService.min_quantity} - ${selectedService.max_quantity}`}
                  value={quantity}
                  onChange={handleQuantityChange}
                  min={selectedService.min_quantity}
                  max={selectedService.max_quantity}
                  required
                />
                {quantity && (parseInt(quantity) < selectedService.min_quantity || parseInt(quantity) > selectedService.max_quantity) && (
                  <p className="text-sm text-red-500">
                    {t('order.quantity_range_error', {
                      min: selectedService.min_quantity,
                      max: selectedService.max_quantity,
                    })}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="paymentMethod">{t('order.payment_method')}</Label>
                <Select onValueChange={setPaymentMethod} value={paymentMethod}>
                  <SelectTrigger id="paymentMethod">
                    <SelectValue placeholder={t('order.select_payment_method')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usdt_trc20">USDT (TRC20)</SelectItem>
                    <SelectItem value="vodafone_cash">Vodafone Cash</SelectItem>
                    <SelectItem value="redotpay">RedotPay</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="notes">{t('order.notes_optional')}</Label>
                <Textarea
                  id="notes"
                  placeholder={t('order.notes_placeholder')}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-between border-t pt-4">
                <span className="text-lg font-semibold">{t('order.total_amount')}</span>
                <span className="text-2xl font-bold text-primary">${totalAmount.toFixed(2)}</span>
              </div>

              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t('order.submitting')}
                  </>
                ) : (
                  t('order.place_order')
                )}
              </Button>
            </>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
