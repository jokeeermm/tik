'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useSupabase } from '@/components/providers/supabase-provider'
import { useToast } from '@/hooks/use-toast'
import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import { Loader2 } from 'lucide-react'

export default function SignupPage() {
  const { supabase } = useSupabase()
  const router = useRouter()
  const { toast } = useToast()
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })

    if (error) {
      toast.error(t('signup.error_title'), { description: error.message })
    } else if (data.user) {
      // Insert user into public.users table
      const { error: insertError } = await supabase
        .from('users')
        .insert({ id: data.user.id, email: data.user.email, full_name: fullName })

      if (insertError) {
        console.error('Error inserting user into public.users:', insertError)
        toast.error(t('signup.error_title'), { description: t('signup.user_creation_error') })
        // Optionally, you might want to delete the auth user if public.users insert fails
        await supabase.auth.admin.deleteUser(data.user.id)
      } else {
        toast.success(t('signup.success_title'), { description: t('signup.success_description') })
        router.push('/dashboard')
      }
    } else {
      toast.success(t('signup.success_title'), { description: t('signup.check_email_verification') })
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>{t('signup.title')}</CardTitle>
          <CardDescription>{t('signup.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="fullName">{t('signup.full_name_label')}</Label>
              <Input
                id="fullName"
                type="text"
                placeholder={t('signup.full_name_placeholder')}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">{t('signup.email_label')}</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">{t('signup.password_label')}</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t('signup.signing_up')}
                </>
              ) : (
                t('signup.signup_button')
              )}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            {t('signup.already_have_account_prompt')}{' '}
            <Link href="/login" className="underline">
              {t('signup.login_link')}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
