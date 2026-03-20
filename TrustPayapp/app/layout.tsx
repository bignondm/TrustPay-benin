import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'TrustPay - Paiement par QR Code pour PME',
  description: 'Application de paiement par QR code et Mobile Money pour les PME et microfinances au Bénin. Créez votre historique financier et accédez aux crédits bancaires.',
  icons: {
    icon: [
      {
        url: '/ico.jpeg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/ico.jpeg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/ico.jpeg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
