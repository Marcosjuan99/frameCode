import './globals.css'

export const metadata = {
  title: 'Frame&Code - Soluções Digitais Inovadoras',
  description: 'Anúncios personalizados, gestão de tráfego pago, automação de processos e sites profissionais',
}

export default function RootLayout({ children }) {
 return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  )
}
