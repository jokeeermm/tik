'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Users, Package, DollarSign, Settings } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { ScrollArea } from '@/components/ui/scroll-area'

export function AdminSidebar() {
  const pathname = usePathname()
  const { locale } = useLocale()
  const t = (key: string) => getTranslation(locale, key)

  const navItems = [
    {
      href: '/admin',
      icon: LayoutDashboard,
      label: t('adminPanel'),
    },
    {
      href: '/admin/users',
      icon: Users,
      label: t('users'),
    },
    {
      href: '/admin/services',
      icon: Package,
      label: t('services'),
    },
    {
      href: '/admin/orders',
      icon: Package,
      label: t('orders'),
    },
    {
      href: '/admin/payments',
      icon: DollarSign,
      label: t('payments'),
    },
    {
      href: '/admin/settings',
      icon: Settings,
      label: t('settings'),
    },
  ]

  return (
    <aside className="hidden md:block w-64 border-r bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-4">
      <ScrollArea className="h-[calc(100vh-80px)]">
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                pathname === item.href && 'bg-muted text-primary'
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
        </nav>
      </ScrollArea>
    </aside>
  )
}
