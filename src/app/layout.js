import './globals.css'
import { SmoothScrollProvider } from './components/SmoothScrollContext'

export const metadata = {
  title: 'PROGASUR - Professionnel de Gardiennage et Sécurité',
  description: 'Votre partenaire de confiance pour des services de gardiennage, nettoyage et jardinage',
  verification: { google: "google27951cad47cb4edd", }, 
  openGraph: { title: 'PROGASUR',
     description: 'Votre partenaire de confiance pour des services de gardiennage, nettoyage et jardinage',
      images: ['/logo.png'], },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  )
}