'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { useSupabase } from '@/components/providers/supabase-provider'
import { useToast } from '@/hooks/use-toast'
import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import { Loader2 } from 'lucide-react'

// This is a placeholder for actual settings. In a real app, you'd fetch/update from DB.
type AppSettings = {
  allow_new_registrations: boolean;
  min_order_value: number;
  contact_email: string;
  site_name_en: string;
  site_name_ar: string;
}

export default function AdminSettingsPage() {
  const { supabase } = useSupabase()
  const { toast } = useToast()
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  const [settings, setSettings] = useState<AppSettings>({
    allow_new_registrations: true,
    min_order_value: 1.00,
    contact_email: 'support@tiktool.com',
    site_name_en: 'TikTool',
    site_name_ar: 'تيك تول',
  })
  const [loading, setLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // In a real application, you would fetch these settings from a database
  // For now, we'll simulate loading
  useEffect(() => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      // Load dummy settings or from a global config table in Supabase
      setSettings({
        allow_new_registrations: true,
        min_order_value: 1.00,
        contact_email: 'support@tiktool.com',
        site_name_en: 'TikTool',
        site_name_ar: 'تيك تول',
      })
      setLoading(false)
    }, 500)
  }, [])

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // In a real application, you would update these settings in your Supabase database
    // For now, we'll just simulate a save operation
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success(t('success'), { description: t('admin.settings.save_success') })
    } catch (error: any) {
      toast.error(t('error'), { description: error.message || t('admin.settings.save_error') })
    } finally {
      setIsSubmitting(false)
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
        <CardTitle>{t('admin.settings.app_settings')}</CardTitle>
        <CardDescription>{t('admin.settings.manage_app_configuration')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSaveSettings} className="space-y-6">
          <div className="grid gap-2">
            <Label htmlFor="siteNameEn">{t('admin.settings.site_name_en')}</Label>
            <Input
              id="siteNameEn"
              value={settings.site_name_en}
              onChange={(e) => setSettings({ ...settings, site_name_en: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="siteNameAr">{t('admin.settings.site_name_ar')}</Label>
            <Input
              id="siteNameAr"
              value={settings.site_name_ar}
              onChange={(e) => setSettings({ ...settings, site_name_ar: e.target.value })}
            />
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="allowRegistrations"
              checked={settings.allow_new_registrations}
              onCheckedChange={(checked) => setSettings({ ...settings, allow_new_registrations: checked })}
            />
            <Label htmlFor="allowRegistrations">{t('admin.settings.allow_new_registrations')}</Label>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="minOrderValue">{t('admin.settings.min_order_value')}</Label>
            <Input
              id="minOrderValue"
              type="number"
              step="0.01"
              value={settings.min_order_value}
              onChange={(e) => setSettings({ ...settings, min_order_value: parseFloat(e.target.value) })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="contactEmail">{t('admin.settings.contact_email')}</Label>
            <Input
              id="contactEmail"
              type="email"
              value={settings.contact_email}
              onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
            />
          </div>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t('admin.settings.saving')}
              </>
            ) : (
              t('save')
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
