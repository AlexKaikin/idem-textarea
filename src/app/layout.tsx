import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './assets/styles/globals.css'

const fontInter = Inter({ variable: '--font-inter', subsets: ['latin'] })
export const metadata: Metadata = { title: 'App' }

type Props = Readonly<{ children: React.ReactNode }>

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en" className="dark">
      <body className={`${fontInter.variable}`}>{children}</body>
    </html>
  )
}
