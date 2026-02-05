'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Award, Flame, Target, TrendingUp } from 'lucide-react'

interface UserProfileProps {
  name: string
  email: string
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
  proficiency: number
  streak: number
  totalXP: number
  sessionsCompleted: number
}

export function UserProfile({
  name,
  email,
  level,
  proficiency,
  streak,
  totalXP,
  sessionsCompleted,
}: UserProfileProps) {
  const levelColors = {
    Beginner: 'bg-blue-100 text-blue-800',
    Intermediate: 'bg-green-100 text-green-800',
    Advanced: 'bg-purple-100 text-purple-800',
    Expert: 'bg-amber-100 text-amber-800',
  }

  return (
    <Card className="bg-gradient-to-br from-card to-card/50 border-border/50 shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl text-foreground">{name}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{email}</p>
          </div>
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <Award className="w-8 h-8 text-white" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Level and Proficiency */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-foreground">Proficiency Level</span>
            <Badge className={levelColors[level]}>{level}</Badge>
          </div>
          <div className="w-full bg-muted rounded-full h-3">
            <div
              className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-500"
              style={{ width: `${proficiency}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">{proficiency}% Complete</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <Flame className="w-5 h-5 text-orange-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-foreground">{streak}</p>
            <p className="text-xs text-muted-foreground">Day Streak</p>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <Target className="w-5 h-5 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold text-foreground">{sessionsCompleted}</p>
            <p className="text-xs text-muted-foreground">Sessions</p>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <TrendingUp className="w-5 h-5 text-green-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-foreground">{totalXP}</p>
            <p className="text-xs text-muted-foreground">Total XP</p>
          </div>
        </div>

        {/* Next Level Progress */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 border border-primary/20">
          <p className="text-xs font-semibold text-primary mb-2">Next Level in 250 XP</p>
          <div className="w-full bg-primary/20 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
