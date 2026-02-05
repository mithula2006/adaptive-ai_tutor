'use client'

import React from "react"

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Trophy,
  Settings,
  LogOut,
  Menu,
  X,
  Zap,
  Library,
  Lightbulb,
  Flame,
} from 'lucide-react'

interface AppLayoutProps {
  children: React.ReactNode
  activePage: 'dashboard' | 'learn' | 'analytics' | 'leaderboard' | 'library' | 'tools' | 'achievements' | 'settings'
  userName?: string
  userLevel?: string
  onNavigate?: (page: string) => void
  onLogout?: () => void
}

export function AppLayout({
  children,
  activePage,
  userName = 'Student',
  userLevel = 'Intermediate',
  onNavigate,
  onLogout,
}: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { id: 'learn', label: 'Learn & Tutor', icon: BookOpen, path: '/#learn' },
    { id: 'library', label: 'Content Library', icon: Library, path: '/#library' },
    { id: 'tools', label: 'Study Tools', icon: Lightbulb, path: '/#tools' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/#analytics' },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy, path: '/#leaderboard' },
    { id: 'achievements', label: 'Achievements', icon: Flame, path: '/#achievements' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/#settings' },
  ]

  const handleNavClick = (id: string) => {
    onNavigate?.(id)
    setSidebarOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Mobile Navbar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-card border-b border-border backdrop-blur-xl">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg text-foreground">NeuroTutor</span>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {sidebarOpen && (
          <div className="border-t border-border bg-card">
            <nav className="flex flex-col">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = activePage === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-3 px-4 py-3 transition-all border-l-2 ${
                      isActive
                        ? 'bg-primary/10 border-primary text-primary'
                        : 'border-transparent text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        )}
      </div>

      <div className="flex h-screen pt-20 md:pt-0">
        {/* Sidebar */}
        <div className="hidden md:flex w-64 bg-card border-r border-border flex-col backdrop-blur-xl">
          {/* Logo */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-foreground">NeuroTutor</h1>
                <p className="text-xs text-muted-foreground">AI Learning Platform</p>
              </div>
            </div>
          </div>

          {/* User Profile */}
          <div className="p-4 border-b border-border">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground">{userName}</p>
              <p className="text-xs text-muted-foreground mt-1">{userLevel}</p>
              <div className="flex gap-2 mt-3">
                <div className="flex-1 bg-primary/20 rounded h-2">
                  <div className="bg-primary h-2 rounded" style={{ width: '65%' }} />
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">65% Proficiency</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-3 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activePage === (item.id as typeof activePage)
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-lg'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border space-y-2">
            <Button 
              variant="outline" 
              className="w-full justify-start bg-transparent"
              onClick={onLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-8 max-w-7xl mx-auto">{children}</div>
        </div>
      </div>
    </div>
  )
}
