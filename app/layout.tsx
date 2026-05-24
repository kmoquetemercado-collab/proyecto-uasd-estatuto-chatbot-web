import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Chatbot UASD - Consulta del Estatuto Orgánico',
  description: 'Sistema inteligente de consulta del Estatuto Orgánico de la Universidad Autónoma de Santo Domingo',
  viewport: 'width=device-width, initial-scale=1',
  icons: {
    icon: 'https://www.uasd.edu.do/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#667eea" />
      </head>
      <body>
        <div className="min-h-screen flex items-center justify-center p-4">
          {children}
        </div>
      </body>
    </html>
  )
}
