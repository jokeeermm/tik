'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { useSupabase } from '@/components/providers/supabase-provider'
import { useToast } from '@/hooks/use-toast'
import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import type { Service } from '@/lib/types'
import { Loader2, PlusCircle, Edit, Trash2 } from 'lucide-react'

export default function AdminServicesPage() {
  const { supabase } = useSupabase()
  const { toast } = useToast()
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)

  // Form states
  const [name, setName] = useState('')
  const [nameAr, setNameAr] = useState('')
  const [description, setDescription] = useState('')
  const [descriptionAr, setDescriptionAr] = useState('')
  const [category, setCategory] = useState('')
  const [pricePerUnit, setPricePerUnit] = useState('')
  const [minQuantity, setMinQuantity] = useState('')
  const [maxQuantity, setMaxQuantity] = useState('')
  const [isActive, setIsActive] = useState(true)

  const fetchServices = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('created_at', { ascending: false })

    if (data && !error) {
      setServices(data)
    } else if (error) {
      toast.error(t('error'), { description: t('admin.services.fetch_error') })
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchServices()
  }, [supabase, toast, t])

  const resetForm = () => {
    setEditingService(null)
    setName('')
    setNameAr('')
    setDescription('')
    setDescriptionAr('')
    setCategory('')
    setPricePerUnit('')
    setMinQuantity('')
    setMaxQuantity('')
    setIsActive(true)
  }

  const handleEdit = (service: Service) => {
    setEditingService(service)
    setName(service.name)
    setNameAr(service.name_ar)
    setDescription(service.description || '')
    setDescriptionAr(service.description_ar || '')
    setCategory(service.category)
    setPricePerUnit(service.price_per_unit.toString())
    setMinQuantity(service.min_quantity.toString())
    setMaxQuantity(service.max_quantity.toString())
    setIsActive(service.is_active)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const serviceData = {
      name,
      name_ar: nameAr,
      description: description || null,
      description_ar: descriptionAr || null,
      category,
      price_per_unit: parseFloat(pricePerUnit),
      min_quantity: parseInt(minQuantity),
      max_quantity: parseInt(maxQuantity),
      is_active: isActive,
    }

    let error = null
    if (editingService) {
      const { error: updateError } = await supabase
        .from('services')
        .update(serviceData)
        .eq('id', editingService.id)
      error = updateError
    } else {
      const { error: insertError } = await supabase
        .from('services')
        .insert(serviceData)
      error = insertError
    }

    if (error) {
      toast.error(t('error'), { description: error.message })
    } else {
      toast.success(t('success'), {
        description: editingService
          ? t('admin.services.update_success')
          : t('admin.services.add_success'),
      })
      resetForm()
      fetchServices()
    }
    setIsSubmitting(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm(t('admin.services.confirm_delete'))) return

    setIsSubmitting(true)
    const { error } = await supabase.from('services').delete().eq('id', id)

    if (error) {
      toast.error(t('error'), { description: error.message })
    } else {
      toast.success(t('success'), { description: t('admin.services.delete_success') })
      fetchServices()
    }
    setIsSubmitting(false)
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
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{editingService ? t('admin.services.edit_service') : t('admin.services.add_new_service')}</CardTitle>
          <CardDescription>{t('admin.services.manage_service_details')}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="name">{t('admin.services.service_name_en')}</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="nameAr">{t('admin.services.service_name_ar')}</Label>
              <Input id="nameAr" value={nameAr} onChange={(e) => setNameAr(e.target.value)} required />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="description">{t('admin.services.description_en')}</Label>
              <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="descriptionAr">{t('admin.services.description_ar')}</Label>
              <Textarea id="descriptionAr" value={descriptionAr} onChange={(e) => setDescriptionAr(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="category">{t('admin.services.category')}</Label>
              <Select onValueChange={setCategory} value={category} required>
                <SelectTrigger id="category">
                  <SelectValue placeholder={t('admin.services.select_category')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="followers">{t('admin.services.category_followers')}</SelectItem>
                  <SelectItem value="likes">{t('admin.services.category_likes')}</SelectItem>
                  <SelectItem value="views">{t('admin.services.category_views')}</SelectItem>
                  <SelectItem value="comments">{t('admin.services.category_comments')}</SelectItem>
                  <SelectItem value="live_viewers">{t('admin.services.category_live_viewers')}</SelectItem>
                  <SelectItem value="shares">{t('admin.services.category_shares')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="pricePerUnit">{t('admin.services.price_per_unit')}</Label>
              <Input id="pricePerUnit" type="number" step="0.0001" value={pricePerUnit} onChange={(e) => setPricePerUnit(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="minQuantity">{t('admin.services.min_quantity')}</Label>
              <Input id="minQuantity" type="number" value={minQuantity} onChange={(e) => setMinQuantity(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="maxQuantity">{t('admin.services.max_quantity')}</Label>
              <Input id="maxQuantity" type="number" value={maxQuantity} onChange={(e) => setMaxQuantity(e.target.value)} required />
            </div>
            <div className="flex items-center space-x-2 md:col-span-2">
              <Switch id="isActive" checked={isActive} onCheckedChange={setIsActive} />
              <Label htmlFor="isActive">{t('admin.services.is_active')}</Label>
            </div>
            <div className="md:col-span-2 flex gap-2">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t('admin.services.submitting')}
                  </>
                ) : editingService ? (
                  t('admin.services.update_service')
                ) : (
                  t('admin.services.add_service')
                )}
              </Button>
              {editingService && (
                <Button type="button" variant="outline" onClick={resetForm} disabled={isSubmitting}>
                  {t('cancel')}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('admin.services.existing_services')}</CardTitle>
          <CardDescription>{t('admin.services.overview_existing_services')}</CardDescription>
        </CardHeader>
        <CardContent>
          {services.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('admin.services.name')}</TableHead>
                    <TableHead>{t('admin.services.category')}</TableHead>
                    <TableHead>{t('admin.services.price')}</TableHead>
                    <TableHead>{t('admin.services.quantity_range')}</TableHead>
                    <TableHead>{t('admin.services.status')}</TableHead>
                    <TableHead className="text-right">{t('admin.services.actions')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {services.map((service) => (
                    <TableRow key={service.id}>
                      <TableCell className="font-medium">{locale === 'ar' ? service.name_ar : service.name}</TableCell>
                      <TableCell>{service.category}</TableCell>
                      <TableCell>${service.price_per_unit.toFixed(4)}</TableCell>
                      <TableCell>{service.min_quantity} - {service.max_quantity}</TableCell>
                      <TableCell>
                        <Badge variant={service.is_active ? 'success' : 'destructive'}>
                          {service.is_active ? t('admin.services.active') : t('admin.services.inactive')}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="icon" onClick={() => handleEdit(service)}>
                            <Edit className="h-4 w-4" />
                            <span className="sr-only">{t('edit')}</span>
                          </Button>
                          <Button variant="destructive" size="icon" onClick={() => handleDelete(service.id)}>
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">{t('delete')}</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <p className="text-muted-foreground">{t('admin.services.no_services_found')}</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
