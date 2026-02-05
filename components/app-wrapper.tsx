'use client'

import { useState, useEffect } from 'react'
import { MainDashboard } from './main-dashboard'
import { LandingPage } from './landing-page'
import { LoginPage } from './login-page'
import { SignupPage } from './signup-page'
import { authService, type User } from '@/lib/auth'
import { initializeDemoData } from '@/lib/demo-data'

type AppState = 'landing' | 'login' | 'signup' | 'dashboard'

export function AppWrapper() {
  const [appState, setAppState] = useState<AppState>('landing')
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Check if user is already logged in
  useEffect(() => {
    // Initialize demo data once
    initializeDemoData()

    const user = authService.getCurrentUser()
    if (user) {
      setCurrentUser(user)
      setAppState('dashboard')
    }
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg animate-pulse mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading NeuroTutor...</p>
        </div>
      </div>
    )
  }

  const handleGetStarted = () => {
    setAppState('login')
  }

  const handleLoginSuccess = (user: User) => {
    // Ensure user performance is initialized
    authService.initializePerformance(user.id)
    setCurrentUser(user)
    setAppState('dashboard')
  }

  const handleSignupSuccess = (user: User) => {
    // Initialize empty performance for new user
    authService.initializePerformance(user.id)
    setCurrentUser(user)
    setAppState('dashboard')
  }

  const handleLogout = () => {
    authService.logout()
    setCurrentUser(null)
    setAppState('landing')
  }

  const handleSwitchToLogin = () => {
    setAppState('login')
  }

  const handleSwitchToSignup = () => {
    setAppState('signup')
  }

  switch (appState) {
    case 'landing':
      return <LandingPage onGetStarted={handleGetStarted} />
    case 'login':
      return <LoginPage onLoginSuccess={handleLoginSuccess} onSwitchToSignup={handleSwitchToSignup} />
    case 'signup':
      return <SignupPage onSignupSuccess={handleSignupSuccess} onSwitchToLogin={handleSwitchToLogin} />
    case 'dashboard':
      return currentUser ? <MainDashboard user={currentUser} onLogout={handleLogout} /> : <LandingPage onGetStarted={handleGetStarted} />
  }
}
