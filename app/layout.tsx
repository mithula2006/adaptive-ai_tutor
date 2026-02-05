import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Adaptive AI Tutor - Reinforcement Learning',
  description:
    'An intelligent tutoring system with emotion-aware personalized learning powered by reinforcement learning and real-time RL adaptation.',
  generator: 'v0.app',
  keywords: ['AI Tutor', 'Reinforcement Learning', 'Personalized Learning', 'Education', 'Q-Learning'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
