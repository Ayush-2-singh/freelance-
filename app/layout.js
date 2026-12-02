import './globals.css'
import { Providers } from './providers'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const siteUrl = 'https://dot-portfolio-zeta.vercel.app'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'DOT — Ayush Singh | Freelance Web Developer',
    template: '%s | AYUSH DOT WEB',
  },
  description: 'I build modern, high-converting websites for startups, educators and local businesses in Lucknow, India. Portfolio, pricing and projects.',
  keywords: ['freelance web developer', 'Lucknow', 'Next.js', 'React', 'business website', 'landing page', 'Ayush Singh'],
  authors: [{ name: 'Ayush Singh', url: siteUrl }],
  creator: 'Ayush Singh',
  publisher: 'AYUSH DOT WEB',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'AYUSH DOT WEB',
    title: 'DOT — Ayush Singh | Freelance Web Developer',
    description: 'I build modern, high-converting websites for startups, educators and local businesses.',
    images: [{ url: '/projects/campus.webp', width: 1200, height: 630, alt: 'AYUSH DOT WEB portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DOT — Ayush Singh | Freelance Web Developer',
    description: 'I build modern, high-converting websites for startups, educators and local businesses.',
    images: ['/projects/campus.webp'],
    creator: '@ayushsinghtmd',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: '/icon.jpg',
    apple: '/apple-icon.jpg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className={`${inter.variable} font-sans bg-black text-white antialiased overflow-x-hidden`}>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  )
}
