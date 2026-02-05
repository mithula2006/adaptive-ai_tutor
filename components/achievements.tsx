'use client'

import React from "react"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Star, Zap, Target, Brain, TrendingUp, Clock, Users, Shield } from 'lucide-react'

interface Achievement {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  unlocked: boolean
  progress?: number
  maxProgress?: number
  date?: string
}

export function Achievements() {
  const achievements: Achievement[] = [
    {
      id: 'first-session',
      name: 'First Steps',
      description: 'Complete your first tutoring session',
      icon: <Zap className="w-5 h-5" />,
      unlocked: true,
      date: '2024-01-15',
    },
    {
      id: 'accuracy-master',
      name: 'Accuracy Master',
      description: 'Achieve 90% accuracy rate',
      icon: <Target className="w-5 h-5" />,
      unlocked: true,
      date: '2024-02-03',
    },
    {
      id: 'streak-7',
      name: 'On Fire',
      description: 'Maintain a 7-day learning streak',
      icon: <Flame className="w-5 h-5" />,
      unlocked: true,
      date: '2024-02-05',
    },
    {
      id: 'speedster',
      name: 'Speedster',
      description: 'Answer a question in under 5 seconds',
      icon: <Clock className="w-5 h-5" />,
      unlocked: true,
    },
    {
      id: 'brain-power',
      name: 'Brain Power',
      description: 'Unlock all topics mastery',
      icon: <Brain className="w-5 h-5" />,
      unlocked: false,
      progress: 6,
      maxProgress: 8,
    },
    {
      id: 'rising-star',
      name: 'Rising Star',
      description: 'Reach Advanced level',
      icon: <Star className="w-5 h-5" />,
      unlocked: false,
      progress: 65,
      maxProgress: 100,
    },
    {
      id: 'social-learner',
      name: 'Social Learner',
      description: 'Join a study group',
      icon: <Users className="w-5 h-5" />,
      unlocked: false,
    },
    {
      id: 'protector',
      name: 'Protector',
      description: 'Complete 30 consecutive sessions',
      icon: <Shield className="w-5 h-5" />,
      unlocked: false,
      progress: 18,
      maxProgress: 30,
    },
  ]

  const unlockedCount = achievements.filter((a) => a.unlocked).length

  return (
    <div className="space-y-6">
      {/* Achievement Summary */}
      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Achievements Unlocked</p>
              <p className="text-3xl font-bold text-foreground mt-1">
                {unlockedCount} / {achievements.length}
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-primary">{Math.round((unlockedCount / achievements.length) * 100)}%</p>
              <p className="text-xs text-muted-foreground">Complete</p>
            </div>
          </div>
          <div className="w-full bg-muted rounded-full h-3 mt-4">
            <div
              className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full"
              style={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {achievements.map((achievement) => (
          <Card
            key={achievement.id}
            className={`transition-all cursor-pointer ${
              achievement.unlocked
                ? 'bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/30 hover:shadow-lg'
                : 'bg-card border-border hover:border-muted-foreground/50 opacity-60'
            }`}
          >
            <CardContent className="pt-6 text-center">
              <div
                className={`w-12 h-12 rounded-lg mx-auto mb-3 flex items-center justify-center ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-primary to-secondary text-white'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {achievement.icon}
              </div>

              <h3 className="font-semibold text-foreground">{achievement.name}</h3>
              <p className="text-xs text-muted-foreground mt-2">{achievement.description}</p>

              {achievement.unlocked && achievement.date && (
                <Badge variant="outline" className="mt-3 text-xs">
                  {new Date(achievement.date).toLocaleDateString()}
                </Badge>
              )}

              {!achievement.unlocked && achievement.progress && (
                <div className="mt-3">
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${(achievement.progress / achievement.maxProgress!) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {achievement.progress} / {achievement.maxProgress}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function Flame({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8m3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5m-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11m3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
    </svg>
  )
}
