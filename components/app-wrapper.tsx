'use client'

import { useState } from 'react'
import { MainDashboard } from './main-dashboard'
import { LandingPage } from './landing-page'

export function AppWrapper() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleGetStarted = () => {
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
  }

  if (!isLoggedIn) {
    return <LandingPage onGetStarted={handleGetStarted} />
  }

  return <MainDashboard />
}
