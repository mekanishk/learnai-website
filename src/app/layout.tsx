import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'LearnAI - Discover and Master the Best AI Tools',
  description: 'LearnAI: Discover and Master the Best AI Tools to Become future ready. Your comprehensive directory for AI tools, resources, and learning aids.',
  keywords: 'AI tools, artificial intelligence, machine learning, productivity, education, creative AI',
  authors: [{ name: 'LearnAI Team' }],
  creator: 'LearnAI',
  publisher: 'LearnAI',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://learnai.tools'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'LearnAI - Discover and Master the Best AI Tools',
    description: 'LearnAI: Discover and Master the Best AI Tools to Become future ready. Your comprehensive directory for AI tools, resources, and learning aids.',
    url: 'https://learnai.tools',
    siteName: 'LearnAI',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'LearnAI - AI Tools Directory',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LearnAI - Discover and Master the Best AI Tools',
    description: 'LearnAI: Discover and Master the Best AI Tools to Become future ready.',
    images: ['/og-image.png'],
    creator: '@learnai',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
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
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
