import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Samanyu Singh | AI & Backend Engineer',
  description: 'Computer Science undergraduate focused on building production-grade AI infrastructure and scalable Python backends. Experienced in RAG systems, LangChain, and cloud architectures.',
  keywords: ['Samanyu Singh', 'AI Engineer', 'Python Developer', 'LangChain', 'RAG', 'Portfolio'],
  authors: [{ name: 'Samanyu Singh' }],
  openGraph: {
    title: 'Samanyu Singh | AI & Backend Engineer',
    description: 'Building production-grade AI infrastructure and scalable Python backends',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
