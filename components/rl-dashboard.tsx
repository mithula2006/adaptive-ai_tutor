'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import type { StudentState } from '@/lib/rl-engine'
import type { SessionMetrics } from '@/lib/session-manager'

interface RLDashboardProps {
  studentState: StudentState
  metrics: SessionMetrics
  lastAction: string
  decisionReasoning: string
  rewardScore: number
  rewardHistory: number[]
  performanceHistory: number[]
}

const emotionEmojis = {
  Focused: '🎯',
  Frustrated: '😤',
  Bored: '😐',
}

const emotionColors = {
  Focused: 'bg-green-100 text-green-800',
  Frustrated: 'bg-red-100 text-red-800',
  Bored: 'bg-yellow-100 text-yellow-800',
}

const actionDescriptions: Record<string, string> = {
  easier_question: '📉 Providing easier question to rebuild confidence',
  harder_question: '📈 Challenging with harder content to prevent boredom',
  give_hint: '💡 Offering hint to guide thinking process',
  show_explanation: '📖 Showing detailed explanation for better understanding',
  motivational_feedback: '🌟 Delivering motivational message',
  repeat_concept: '🔄 Repeating concept to strengthen understanding',
  none: 'Starting session...',
}

export function RLDashboard({
  studentState,
  metrics,
  lastAction,
  decisionReasoning,
  rewardScore,
  rewardHistory,
  performanceHistory,
}: RLDashboardProps) {
  // Safety checks to prevent NaN values
  const safeMetrics = {
    ...metrics,
    totalAttempts: Number.isFinite(metrics.totalAttempts) ? metrics.totalAttempts : 0,
    correctAnswers: Number.isFinite(metrics.correctAnswers) ? metrics.correctAnswers : 0,
    totalQuestions: Number.isFinite(metrics.totalQuestions) ? metrics.totalQuestions : 0,
    avgResponseTime: Number.isFinite(metrics.avgResponseTime) ? Math.round(metrics.avgResponseTime) : 0,
    correctRate: Number.isFinite(metrics.correctRate) ? Math.round(metrics.correctRate * 100) : 0,
  }

  // Ensure reward score is valid
  const safeRewardScore = Number.isFinite(rewardScore) ? Math.round(rewardScore * 10) / 10 : 0
  const safeRewardHistory = Array.isArray(rewardHistory) ? rewardHistory.filter(Number.isFinite) : []
  const safePerformanceHistory = Array.isArray(performanceHistory) ? performanceHistory.filter(Number.isFinite) : []

  const knowledgeColor = {
    Low: 'bg-red-100 text-red-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    High: 'bg-green-100 text-green-800',
  }

  // Prepare chart data
  const rewardChartData = safeRewardHistory.slice(-10).map((reward, index) => ({
    name: `Q${index + 1}`,
    reward: Math.max(0, Number.isFinite(reward) ? reward : 0),
  }))

  const performanceChartData = safePerformanceHistory.slice(-10).map((perf, index) => ({
    name: `Q${index + 1}`,
    correct: Number.isFinite(perf) && perf > 0 ? 1 : 0,
  }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 w-full">
      {/* Student State Card */}
      <Card className="bg-card border-border shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-foreground">Student State</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Knowledge Level</p>
            <Badge className={`${knowledgeColor[studentState.knowledgeLevel]} text-sm px-3 py-1`}>
              {studentState.knowledgeLevel}
            </Badge>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Detected Emotion</p>
            <Badge className={`${emotionColors[studentState.emotionState]} text-sm px-3 py-1`}>
              {emotionEmojis[studentState.emotionState]} {studentState.emotionState}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Metrics Card */}
      <Card className="bg-card border-border shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-foreground">Session Metrics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Questions Answered:</span>
            <span className="font-semibold text-foreground">{safeMetrics.totalQuestions ?? 0}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Correct Rate:</span>
            <span className="font-semibold text-foreground">{safeMetrics.correctRate}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Avg Response Time:</span>
            <span className="font-semibold text-foreground">{safeMetrics.avgResponseTime}ms</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total Attempts:</span>
            <span className="font-semibold text-foreground">{safeMetrics.totalAttempts ?? 0}</span>
          </div>
        </CardContent>
      </Card>

      {/* RL Action Card */}
      <Card className="bg-card border-border shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-foreground">RL Action</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-3 bg-primary/10 rounded-lg border border-primary/30">
            <p className="text-sm font-semibold text-primary mb-1">Current Action:</p>
            <p className="text-sm text-foreground">{actionDescriptions[lastAction]}</p>
          </div>
          <div className="p-3 bg-secondary/10 rounded-lg border border-secondary/30">
            <p className="text-sm font-semibold text-secondary mb-1">Reward Score:</p>
            <p className="text-lg font-bold text-foreground">{safeRewardScore.toString()}</p>
          </div>
        </CardContent>
      </Card>

      {/* Reward History Chart */}
      <Card className="bg-card border-border shadow-md lg:col-span-2">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-foreground">Reward History</CardTitle>
          <CardDescription>RL rewards over last 10 questions</CardDescription>
        </CardHeader>
        <CardContent>
          {rewardChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={rewardChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  cursor={{ fill: 'hsl(var(--primary)/0.1)' }}
                />
                <Bar dataKey="reward" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-muted-foreground text-center py-8">No data yet...</p>
          )}
        </CardContent>
      </Card>

      {/* Performance History Chart */}
      <Card className="bg-card border-border shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-foreground">Accuracy</CardTitle>
          <CardDescription>Correct/Incorrect over time</CardDescription>
        </CardHeader>
        <CardContent>
          {performanceChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={performanceChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" domain={[0, 1]} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  cursor={{ fill: 'hsl(var(--primary)/0.1)' }}
                />
                <Bar dataKey="correct" fill="hsl(var(--secondary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-muted-foreground text-center py-8">No data yet...</p>
          )}
        </CardContent>
      </Card>

      {/* Decision Reasoning */}
      {decisionReasoning && (
        <Card className="bg-card border-border shadow-md lg:col-span-3">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-foreground">RL Decision Reasoning</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground p-4 bg-accent/10 rounded-lg border border-accent/30">{decisionReasoning}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
