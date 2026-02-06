'use client'

import React from "react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Zap, Timer, Trophy, Brain, TrendingUp, Users, Lock } from 'lucide-react'

interface ChallengeMode {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert'
  duration: number
  rewards: number
  participants?: number
  locked: boolean
  bestScore?: number
}

interface ChallengeModesProps {
  onStartChallenge?: (challengeId: string) => void
}

export function ChallengeModes({ onStartChallenge }: ChallengeModesProps) {
  const handleChallengeClick = (challengeId: string, locked: boolean) => {
    if (!locked) {
      console.log(`Starting challenge: ${challengeId}`)
      onStartChallenge?.(challengeId)
    }
  }

  const challenges: ChallengeMode[] = [
    {
      id: 'speed-round',
      title: 'Speed Round',
      description: 'Answer as many questions as possible in 5 minutes',
      icon: <Timer className="w-6 h-6" />,
      difficulty: 'Medium',
      duration: 5,
      rewards: 250,
      participants: 1234,
      locked: false,
      bestScore: 18,
    },
    {
      id: 'accuracy-master',
      title: 'Accuracy Master',
      description: 'Get 10 questions correct in a row without mistakes',
      icon: <Trophy className="w-6 h-6" />,
      difficulty: 'Hard',
      duration: 15,
      rewards: 500,
      participants: 567,
      locked: false,
      bestScore: 8,
    },
    {
      id: 'brain-storm',
      title: 'Brain Storm',
      description: 'Solve the hardest problems in our database',
      icon: <Brain className="w-6 h-6" />,
      difficulty: 'Expert',
      duration: 30,
      rewards: 1000,
      participants: 234,
      locked: false,
    },
    {
      id: 'daily-boost',
      title: 'Daily Boost',
      description: 'Complete the daily challenge for bonus rewards',
      icon: <Zap className="w-6 h-6" />,
      difficulty: 'Medium',
      duration: 10,
      rewards: 300,
      participants: 5678,
      locked: false,
    },
    {
      id: 'topic-master',
      title: 'Topic Master',
      description: 'Master all questions in a specific topic',
      icon: <TrendingUp className="w-6 h-6" />,
      difficulty: 'Hard',
      duration: 45,
      rewards: 750,
      participants: 456,
      locked: true,
    },
    {
      id: 'leaderboard-battle',
      title: 'Leaderboard Battle',
      description: 'Compete with other students in real-time',
      icon: <Users className="w-6 h-6" />,
      difficulty: 'Expert',
      duration: 20,
      rewards: 800,
      participants: 892,
      locked: true,
    },
  ]

  const getDifficultyColor = (difficulty: string) => {
    const colors: Record<string, string> = {
      Easy: 'bg-green-100 text-green-800',
      Medium: 'bg-blue-100 text-blue-800',
      Hard: 'bg-orange-100 text-orange-800',
      Expert: 'bg-red-100 text-red-800',
    }
    return colors[difficulty] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-6">
      {/* Challenge Header */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-lg p-6 border border-primary/20">
        <h2 className="text-2xl font-bold text-foreground mb-2">Challenges & Competitions</h2>
        <p className="text-muted-foreground">Test your skills and compete with others for amazing rewards!</p>
      </div>

      {/* Challenge Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {challenges.map((challenge) => (
          <Card
            key={challenge.id}
            className={`relative overflow-hidden transition-all hover:shadow-lg ${challenge.locked
                ? 'bg-card/50 border-muted opacity-60 cursor-not-allowed'
                : 'bg-gradient-to-br from-card to-card/50 border-border/50 hover:border-primary/50 cursor-pointer'
              }`}
          >
            {/* Lock Badge */}
            {challenge.locked && (
              <div className="absolute top-4 right-4">
                <div className="bg-muted rounded-full p-2">
                  <Lock className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            )}

            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  {challenge.icon}
                </div>
                <Badge className={getDifficultyColor(challenge.difficulty)}>{challenge.difficulty}</Badge>
              </div>
              <CardTitle className="text-lg">{challenge.title}</CardTitle>
              <CardDescription className="line-clamp-2">{challenge.description}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Challenge Stats */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-semibold text-foreground">{challenge.duration} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reward</span>
                  <span className="font-semibold text-primary">{challenge.rewards} XP</span>
                </div>
                {challenge.participants && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Participants</span>
                    <span className="font-semibold text-foreground">{challenge.participants.toLocaleString()}</span>
                  </div>
                )}
                {challenge.bestScore && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Your Best</span>
                    <span className="font-semibold text-secondary">{challenge.bestScore}</span>
                  </div>
                )}
              </div>

              {/* Progress Bar (if applicable) */}
              {challenge.bestScore && challenge.bestScore < 20 && (
                <div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${(challenge.bestScore / 20) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Progress to goal</p>
                </div>
              )}

              {/* Action Button */}
              <Button
                className="w-full mt-4"
                disabled={challenge.locked}
                variant={challenge.locked ? 'outline' : 'default'}
                onClick={() => handleChallengeClick(challenge.id, challenge.locked)}
              >
                {challenge.locked ? 'Unlock' : 'Start Challenge'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active Challenge Section */}
      <Card className="bg-gradient-to-r from-primary to-secondary text-white border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Today's Daily Challenge
          </CardTitle>
          <CardDescription className="text-white/80">Complete within 24 hours for bonus rewards</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-white/80 text-sm">Topic</p>
              <p className="text-xl font-bold text-white mt-1">Algebra Advanced</p>
            </div>

            <div>
              <p className="text-white/80 text-sm">Time Remaining</p>
              <p className="text-xl font-bold text-white mt-1">18h 42m</p>
            </div>

            <div>
              <p className="text-white/80 text-sm">Reward</p>
              <p className="text-xl font-bold text-white mt-1">500 XP + 100 Bonus</p>
            </div>
          </div>

          <Button
            className="w-full mt-6 bg-white text-primary hover:bg-white/90"
            onClick={() => handleChallengeClick('daily-challenge', false)}
          >
            Start Daily Challenge
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
