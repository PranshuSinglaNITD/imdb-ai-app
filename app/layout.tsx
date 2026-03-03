import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'IMDb Sentiment Analyzer',
  description: 'AI-powered movie review sentiment analysis',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}