import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers/Providers';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: {
    default: 'MEV Mitigation Platform',
    template: '%s | MEV Mitigation Platform'
  },
  description: 'Uma plataforma descentralizada para mitigação de MEV (Maximal Extractable Value) no Ethereum, implementando ordenação justa de transações através de esquemas commit-reveal.',
  keywords: [
    'MEV', 
    'Blockchain', 
    'Ethereum', 
    'DeFi', 
    'Transaction Ordering', 
    'Commit-Reveal',
    'Descentralização',
    'Fair Ordering'
  ],
  authors: [{ name: 'Pedro Brito' }],
  creator: 'Pedro Brito',
  publisher: 'MEV Mitigation Platform',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: 'MEV Mitigation Platform',
    title: 'MEV Mitigation Platform',
    description: 'Plataforma para mitigação de MEV e ordenação justa de transações',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MEV Mitigation Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MEV Mitigation Platform',
    description: 'Plataforma para mitigação de MEV e ordenação justa de transações',
    images: ['/images/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/icons/favicon.ico',
    shortcut: '/icons/favicon-16x16.png',
    apple: '/icons/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'hsl(var(--card))',
                color: 'hsl(var(--card-foreground))',
                border: '1px solid hsl(var(--border))',
              },
              success: {
                iconTheme: {
                  primary: '#10b981',
                  secondary: 'white',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: 'white',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}




