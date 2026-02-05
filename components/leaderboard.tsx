'use client'

import { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trophy, Medal, Flame } from 'lucide-react'
import { authService, type UserPerformance } from '@/lib/auth'

interface LeaderboardEntry {
  rank: number
  name: string
  score: number
  streak: number
  level: string
  avatar: string
}

interface LeaderboardProps {
  entries?: LeaderboardEntry[]
  currentUserRank?: number
  useRealData?: boolean
}

export function Leaderboard({ entries: providedEntries, currentUserRank, useRealData = true }: LeaderboardProps) {
  const entries = useMemo(() => {
    if (!useRealData || providedEntries) {
      return providedEntries || []
    }

    // Get real data from auth service
    const allPerf = authService.getAllUsersPerformance()
    const sorted = allPerf
      .sort((a, b) => b.correctAnswers - a.correctAnswers)
      .slice(0, 10)
      .map((perf, index) => {
        const accuracy = perf.totalQuestionsAttempted > 0
          ? (perf.correctAnswers / perf.totalQuestionsAttempted) * 100
          : 0
        const skillLevel = accuracy >= 80 ? 'Advanced' : accuracy >= 60 ? 'Intermediate' : 'Beginner'
        const score = Math.round(perf.correctAnswers * 100 + perf.totalQuestionsAttempted * 10)
        return {
          rank: index + 1,
          name: 'User ' + (index + 1),
          score,
          streak: perf.sessionCount,
          level: skillLevel,
          avatar: String.fromCodePoint(0x1f600 + (index % 10)),
        }
      })

    return sorted
  }, [providedEntries, useRealData])
  const getMedalIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-amber-500" />
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-700" />
    return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>
  }

  const getLevelColor = (level: string) => {
    const colors: Record<string, string> = {
      Beginner: 'bg-blue-100 text-blue-800',
      Intermediate: 'bg-green-100 text-green-800',
      Advanced: 'bg-purple-100 text-purple-800',
      Expert: 'bg-amber-100 text-amber-800',
    }
    return colors[level] || 'bg-gray-100 text-gray-800'
  }

  return (
    <Card className="bg-gradient-to-br from-card to-card/50 border-border/50 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          Global Leaderboard
        </CardTitle>
        <CardDescription>Top performers this month</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {entries.map((entry, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                entry.rank === currentUserRank
                  ? 'bg-primary/10 border-primary/50 ring-2 ring-primary/30'
                  : 'bg-muted/50 border-border hover:bg-muted'
              }`}
            >
              {/* Rank and Name */}
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-8">{getMedalIcon(entry.rank)}</div>

                <div>
                  <p className="font-semibold text-foreground">{entry.name}</p>
                  <p className="text-xs text-muted-foreground">{entry.level}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-semibold text-foreground">{entry.streak}</span>
                </div>

                <div className="text-right">
                  <p className="text-lg font-bold text-primary">{entry.score.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">XP</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Current User Highlight */}
        {currentUserRank && currentUserRank > 10 && (
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground mb-3">YOUR RANKING</p>
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 border border-primary/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">You</p>
                  <p className="text-sm text-muted-foreground mt-1">Ranked #{currentUserRank}</p>
                </div>
                <p className="text-2xl font-bold text-primary">2,450 XP</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
