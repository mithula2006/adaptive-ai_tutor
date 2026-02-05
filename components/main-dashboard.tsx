'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AppLayout } from './app-layout'
import { UserProfile } from './user-profile'
import { Achievements } from './achievements'
import { Leaderboard } from './leaderboard'
import { AdvancedAnalytics } from './advanced-analytics'
import { ChallengeModes } from './challenge-modes'
import { TutorPage } from './tutor-page'
import { ContentLibrary } from './content-library'
import { StudyTools } from './study-tools'
import { UserPerformanceAnalytics } from './user-performance-analytics'
import { PerformanceReport } from './performance-report'
import { Flame, BookOpen, Zap, TrendingUp, Clock, AlertCircle, LogOut } from 'lucide-react'
import { type User } from '@/lib/auth'

interface MainDashboardProps {
  user?: User
  onLogout?: () => void
}

export function MainDashboard({ user, onLogout }: MainDashboardProps) {
  const [activePage, setActivePage] = useState<
    'dashboard' | 'learn' | 'library' | 'tools' | 'analytics' | 'leaderboard' | 'achievements' | 'settings'
  >('dashboard')

  const leaderboardEntries = [
    { rank: 1, name: 'Alex Chen', score: 5280, streak: 28, level: 'Expert', avatar: '👨‍💼' },
    { rank: 2, name: 'Maria Garcia', score: 4950, streak: 25, level: 'Advanced', avatar: '👩‍💼' },
    { rank: 3, name: 'James Wilson', score: 4620, streak: 21, level: 'Advanced', avatar: '👨‍🎓' },
    { rank: 4, name: 'Sophie Brown', score: 4300, streak: 18, level: 'Intermediate', avatar: '👩‍🎓' },
    { rank: 5, name: 'David Lee', score: 4100, streak: 15, level: 'Intermediate', avatar: '👨‍🏫' },
    { rank: 6, name: 'Emma Davis', score: 3850, streak: 12, level: 'Intermediate', avatar: '👩‍🏫' },
    { rank: 7, name: 'You', score: 2450, streak: 7, level: 'Intermediate', avatar: '🎯' },
    { rank: 8, name: 'Lucas Martin', score: 2300, streak: 5, level: 'Beginner', avatar: '📚' },
  ]

  // Render page content based on active page
  const renderPageContent = () => {
    switch (activePage) {
      case 'learn':
        return <TutorPage />
      case 'library':
        return <ContentLibrary />
      case 'tools':
        return <StudyTools />
      case 'analytics':
        return user ? (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Your Analytics</h1>
              <p className="text-muted-foreground">Real-time performance metrics based on your learning activity</p>
            </div>
            <UserPerformanceAnalytics userId={user.id} />
            <PerformanceReport user={user} />
          </div>
        ) : null
      case 'leaderboard':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Leaderboard</h1>
              <p className="text-muted-foreground">See how you rank against other learners worldwide</p>
            </div>
            <Leaderboard entries={leaderboardEntries} currentUserRank={7} />
          </div>
        )
      case 'achievements':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Achievements</h1>
              <p className="text-muted-foreground">Track your accomplishments and unlock badges</p>
            </div>
            <Achievements />
          </div>
        )
      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
              <p className="text-muted-foreground">Customize your learning experience</p>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Coming Soon</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Settings page is under development</p>
              </CardContent>
            </Card>
          </div>
        )
      default:
        return (
          <div className="space-y-8">
            {/* Welcome Section */}
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Welcome back, Student!</h1>
              <p className="text-lg text-muted-foreground">Continue your learning journey with adaptive AI tutoring</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-200/50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Learning Streak</p>
                      <p className="text-3xl font-bold text-green-600 mt-2">7 days</p>
                    </div>
                    <Flame className="w-8 h-8 text-green-500 opacity-50" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-200/50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Today's Sessions</p>
                      <p className="text-3xl font-bold text-blue-600 mt-2">2 / 3</p>
                    </div>
                    <BookOpen className="w-8 h-8 text-blue-500 opacity-50" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-200/50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">This Week's XP</p>
                      <p className="text-3xl font-bold text-purple-600 mt-2">2,450</p>
                    </div>
                    <Zap className="w-8 h-8 text-purple-500 opacity-50" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500/10 to-orange-600/5 border-orange-200/50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Accuracy</p>
                      <p className="text-3xl font-bold text-orange-600 mt-2">82%</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-orange-500 opacity-50" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Profile and Recent Activity */}
              <div className="lg:col-span-2 space-y-6">
                {/* User Profile */}
                <UserProfile
                  name="Student"
                  email="student@neurotutor.com"
                  level="Intermediate"
                  proficiency={65}
                  streak={7}
                  totalXP={2450}
                  sessionsCompleted={23}
                />

                {/* Recommended Next Steps */}
                <Card className="bg-card border-border shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-primary" />
                      Recommended Next Steps
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg border border-border">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">Complete Geometry Module</p>
                        <p className="text-sm text-muted-foreground mt-1">You're 72% done. Finish this for a badge!</p>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="ml-auto flex-shrink-0 bg-transparent"
                        onClick={() => setActivePage('learn')}
                      >
                        Continue
                      </Button>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg border border-border">
                      <div className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">Join Study Group</p>
                        <p className="text-sm text-muted-foreground mt-1">3 friends are studying Calculus now</p>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="ml-auto flex-shrink-0 bg-transparent"
                        onClick={() => setActivePage('tools')}
                      >
                        Join
                      </Button>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg border border-border">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">Daily Challenge Available</p>
                        <p className="text-sm text-muted-foreground mt-1">Algebra Advanced - 18h 42m remaining</p>
                      </div>
                      <Button 
                        size="sm" 
                        className="ml-auto flex-shrink-0"
                        onClick={() => setActivePage('learn')}
                      >
                        Start
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Mini Stats and Leaderboard */}
              <div className="space-y-6">
                {/* Mini Leaderboard */}
                <Card className="bg-card border-border shadow-md">
                  <CardHeader>
                    <CardTitle className="text-lg">Top Performers</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {leaderboardEntries.slice(0, 5).map((entry) => (
                      <div key={entry.rank} className="flex items-center justify-between p-2 hover:bg-muted/50 rounded transition-colors">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-muted-foreground">#{entry.rank}</span>
                          <span className="text-sm font-semibold text-foreground">{entry.name}</span>
                        </div>
                        <span className="text-sm font-bold text-primary">{entry.score}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Recent Achievements */}
                <Card className="bg-card border-border shadow-md">
                  <CardHeader>
                    <CardTitle className="text-lg">Recent Achievements</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-lg">
                      <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white text-sm">
                        🎯
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-foreground">Accuracy Master</p>
                        <p className="text-xs text-muted-foreground">2024-02-03</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-secondary/10 rounded-lg">
                      <div className="w-8 h-8 rounded bg-secondary flex items-center justify-center text-white text-sm">
                        🔥
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-foreground">On Fire</p>
                        <p className="text-xs text-muted-foreground">2024-02-05</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Challenges Section */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Available Challenges</h2>
              <ChallengeModes />
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                size="lg" 
                className="h-20 flex-col"
                onClick={() => setActivePage('learn')}
              >
                <BookOpen className="w-5 h-5 mb-2" />
                Start Learning
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-20 flex-col bg-transparent"
                onClick={() => setActivePage('learn')}
              >
                <Zap className="w-5 h-5 mb-2" />
                Daily Challenge
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-20 flex-col bg-transparent"
                onClick={() => setActivePage('analytics')}
              >
                <TrendingUp className="w-5 h-5 mb-2" />
                View Analytics
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-20 flex-col bg-transparent"
                onClick={() => setActivePage('tools')}
              >
                <Clock className="w-5 h-5 mb-2" />
                Study Tools
              </Button>
            </div>
          </div>
        )
    }
  }

  return (
    <AppLayout 
      activePage={activePage} 
      userName={user?.name || 'Student'} 
      userLevel="Intermediate" 
      onNavigate={setActivePage}
      onLogout={onLogout}
    >
      {renderPageContent()}
    </AppLayout>
  )
}
