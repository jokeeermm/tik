'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useSupabase } from '@/components/providers/supabase-provider'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { User } from '@supabase/supabase-js'
import { LanguageToggle } from '@/components/ui/language-toggle'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import { Menu, X, LayoutDashboard, LogIn, UserPlus, Settings, LogOut, Home, Users, DollarSign, Package, ShieldCheck } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export function Header() {
  const { supabase } = useSupabase()
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      if (user) {
        const { data: profile, error } = await supabase
          .from('users')
          .select('role')
          .eq('id', user.id)
          .single()

        if (profile && profile.role === 'admin') {
          setIsAdmin(true)
        } else {
          setIsAdmin(false)
        }
      }
    }

    getUser()

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null)
      if (session?.user) {
        supabase
          .from('users')
          .select('role')
          .eq('id', session.user.id)
          .single()
          .then(({ data: profile, error }) => {
            if (profile && profile.role === 'admin') {
              setIsAdmin(true)
            } else {
              setIsAdmin(false)
            }
          })
      } else {
        setIsAdmin(false)
      }
    })

    return () => {
      authListener.unsubscribe()
    }
  }, [supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const navLinks = [
    { href: '/', label: t('appName'), icon: Home },
    { href: '#benefits', label: t('benefits.title'), icon: ShieldCheck },
    { href: '#services', label: t('services.title'), icon: Package },
    { href: '#how-it-works', label: t('how_it_works.title'), icon: Settings },
    { href: '#pricing', label: t('pricing.title'), icon: DollarSign },
    { href: '#testimonials', label: t('testimonials.title'), icon: Users },
    { href: '#faq', label: t('faq.title'), icon: HelpCircle },
  ];

  const dashboardLinks = [
    { href: '/dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { href: '/dashboard/orders', label: t('orders'), icon: Package },
    { href: '/dashboard/profile', label: t('profile'), icon: Users },
  ];

  const adminLinks = [
    { href: '/admin', label: t('adminPanel'), icon: LayoutDashboard },
    { href: '/admin/users', label: t('users'), icon: Users },
    { href: '/admin/services', label: t('services'), icon: Package },
    { href: '/admin/orders', label: t('orders'), icon: Package },
    { href: '/admin/payments', label: t('payments'), icon: DollarSign },
    { href: '/admin/settings', label: t('settings'), icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <img src="/placeholder.svg?height=24&width=24" alt="TikTool Logo" className="h-6 w-6" />
          {t('appName')}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium hover:text-primary transition-colors">
              {link.label}
            </Link>
          ))}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.user_metadata?.avatar_url || "/placeholder.svg?height=32&width=32&text=U"} alt={user.email || "User"} />
                    <AvatarFallback>{user.email?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.email}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.user_metadata?.full_name || t('profile')}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {isAdmin && (
                  <>
                    <DropdownMenuItem asChild>
                      <Link href="/admin">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        {t('adminPanel')}
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                  </>
                )}
                <DropdownMenuItem asChild>
                  <Link href="/dashboard">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    {t('dashboard')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  {t('logout')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost">{t('login')}</Button>
              </Link>
              <Link href="/signup">
                <Button>{t('signup')}</Button>
              </Link>
            </>
          )}
          <LanguageToggle />
          <ThemeToggle />
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 py-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 text-lg font-medium hover:text-primary transition-colors"
                    onClick={() => setIsSheetOpen(false)}
                  >
                    <link.icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                ))}
                <div className="border-t pt-4 mt-4">
                  {user ? (
                    <>
                      <div className="flex items-center gap-3 text-lg font-medium mb-4">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={user.user_metadata?.avatar_url || "/placeholder.svg?height=32&width=32&text=U"} alt={user.email || "User"} />
                          <AvatarFallback>{user.email?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
                        </Avatar>
                        <span>{user.email}</span>
                      </div>
                      {isAdmin && (
                        <Link
                          href="/admin"
                          className="flex items-center gap-3 text-lg font-medium hover:text-primary transition-colors mb-4"
                          onClick={() => setIsSheetOpen(false)}
                        >
                          <LayoutDashboard className="h-5 w-5" />
                          {t('adminPanel')}
                        </Link>
                      )}
                      <Link
                        href="/dashboard"
                        className="flex items-center gap-3 text-lg font-medium hover:text-primary transition-colors mb-4"
                        onClick={() => setIsSheetOpen(false)}
                      >
                        <LayoutDashboard className="h-5 w-5" />
                        {t('dashboard')}
                      </Link>
                      <Button onClick={handleLogout} className="w-full flex items-center gap-3 text-lg font-medium">
                        <LogOut className="h-5 w-5" />
                        {t('logout')}
                      </Button>
                    </>
                  ) : (
                    <>
                      <Link href="/login" onClick={() => setIsSheetOpen(false)}>
                        <Button variant="ghost" className="w-full flex items-center gap-3 text-lg font-medium">
                          <LogIn className="h-5 w-5" />
                          {t('login')}
                        </Button>
                      </Link>
                      <Link href="/signup" onClick={() => setIsSheetOpen(false)}>
                        <Button className="w-full flex items-center gap-3 text-lg font-medium mt-2">
                          <UserPlus className="h-5 w-5" />
                          {t('signup')}
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
