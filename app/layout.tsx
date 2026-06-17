import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import RevealObserver from '@/components/RevealObserver'

export const metadata: Metadata = {
  title: {
    default: 'Néo Chef.fe Sénégal — Institut de la transmission culinaire',
    template: '%s — Néo Chef.fe Sénégal',
  },
  description:
    "Néo Chef.fe Sénégal accompagne l'hôtellerie, la restauration, le tourisme et la formation dans la transmission des savoir-faire et la montée en compétences. Former. Accompagner. Valoriser. Transmettre.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700;800&family=Hanken+Grotesk:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
        <RevealObserver />
      </body>
    </html>
  )
}
