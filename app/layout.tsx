import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/providers/theme-provider'
import SupabaseProvider from '@/components/providers/supabase-provider'
import LocaleProvider from '@/components/providers/locale-provider'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TikTool - Boost Your TikTok Account with Real Services',
  description: 'Get authentic TikTok followers, likes, views, and engagement to grow your presence organically. Professional TikTok growth services with real results.',
  keywords: 'TikTok followers, TikTok likes, TikTok views, TikTok growth, social media marketing, buy TikTok followers, real TikTok engagement, TikTok agency',
  authors: [{ name: 'TikTool Team' }],
  creator: 'TikTool Team',
  publisher: 'TikTool Team',
  openGraph: {
    title: 'TikTool - Boost Your TikTok Account with Real Services',
    description: 'Get authentic TikTok followers, likes, views, and engagement to grow your presence organically. Professional TikTok growth services with real results.',
    url: 'https://www.tiktool.com', // Replace with your actual domain
    siteName: 'TikTool',
    images: [
      {
        url: '/placeholder.svg?height=630&width=1200&text=TikTool%20OpenGraph', // Replace with your actual OG image
        width: 1200,
        height: 630,
        alt: 'TikTool - TikTok Growth Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TikTool - Boost Your TikTok Account with Real Services',
    description: 'Get authentic TikTok followers, likes, views, and engagement to grow your presence organically. Professional TikTok growth services with real results.',
    images: ['/placeholder.svg?height=630&width=1200&text=TikTool%20Twitter%20Card'], // Replace with your actual Twitter card image
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SupabaseProvider>
            <LocaleProvider>
              {children}
              <Toaster />
            </LocaleProvider>
          </SupabaseProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
