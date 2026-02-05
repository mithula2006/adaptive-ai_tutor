'use client'

import { useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { authService, type UserPerformance, type QuestionAttempt } from '@/lib/auth'
import { TrendingUp, Target, Clock, Zap } from 'lucide-react'

interface UserPerformanceAnalyticsProps {
  userId: string
}

export function UserPerformanceAnalytics({ userId }: UserPerformanceAnalyticsProps) {
  const performanceData = useMemo(() => {
    const perf = authService.getUserPerformance(userId)
    const attempts = authService.getUserAttempts(userId)

    if (!perf || attempts.length === 0) {
      return {
        hasData: false,
        performance: perf,
        attempts: [],
      }
    }

    return {
      hasData: true,
      performance: perf,
      attempts,
    }
  }, [userId])

  if (!performanceData.hasData || !performanceData.performance) {
    return (
      <div className="space-y-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">No performance data yet. Start practicing to see analytics!</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const perf = performanceData.performance
  const attempts = performanceData.attempts

  // Calculate statistics
  const totalQuestions = perf.totalQuestionsAttempted
  const correctCount = perf.correctAnswers
  const accuracyRate = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0
  const avgTime = totalQuestions > 0 ? perf.totalTimeSpent / totalQuestions : 0

  // Get top topics
  const topicsList = Object.values(perf.topicsProgress).sort(
    (a, b) => b.questionsAttempted - a.questionsAttempted,
  )

  // Create timeline data for the last 20 attempts
  const timelineData = attempts
    .slice(-20)
    .map((attempt, index) => ({
      attempt: index + 1,
      correct: attempt.correct ? 1 : 0,
      responseTime: Math.round(attempt.responseTime / 1000),
    }))

  // Create topic accuracy data
  const topicAccuracyData = topicsList.map((topic) => ({
    name: topic.topicName,
    accuracy: (topic.correctAnswers / topic.questionsAttempted) * 100,
    attempted: topic.questionsAttempted,
  }))

  // Create skill distribution
  const skillDistribution = [
    {
      name: 'Beginner',
      value: topicsList.filter((t) => t.skillLevel === 'Beginner').length,
      color: '#ef4444',
    },
    {
      name: 'Intermediate',
      value: topicsList.filter((t) => t.skillLevel === 'Intermediate').length,
      color: '#eab308',
    },
    {
      name: 'Advanced',
      value: topicsList.filter((t) => t.skillLevel === 'Advanced').length,
      color: '#22c55e',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Accuracy Card */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Target className="w-4 h-4" />
              Accuracy Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">{accuracyRate.toFixed(1)}%</p>
            <p className="text-xs text-muted-foreground mt-1">
              {correctCount} of {totalQuestions} correct
            </p>
          </CardContent>
        </Card>

        {/* Total Questions Card */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Questions Attempted
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">{totalQuestions}</p>
            <p className="text-xs text-muted-foreground mt-1">Total practice questions</p>
          </CardContent>
        </Card>

        {/* Average Response Time Card */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Avg Response Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">{Math.round(avgTime / 1000)}s</p>
            <p className="text-xs text-muted-foreground mt-1">Average per question</p>
          </CardContent>
        </Card>

        {/* Session Count Card */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">{perf.sessionCount}</p>
            <p className="text-xs text-muted-foreground mt-1">Total study sessions</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Accuracy Timeline */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Accuracy Timeline</CardTitle>
            <CardDescription>Last 20 questions</CardDescription>
          </CardHeader>
          <CardContent>
            {timelineData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="attempt" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" domain={[0, 1]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                    formatter={(value) => (value === 1 ? 'Correct' : 'Incorrect')}
                  />
                  <Bar dataKey="correct" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-muted-foreground py-8">No data yet</p>
            )}
          </CardContent>
        </Card>

        {/* Response Time Trend */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Response Time Trend</CardTitle>
            <CardDescription>Last 20 questions (in seconds)</CardDescription>
          </CardHeader>
          <CardContent>
            {timelineData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="attempt" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="responseTime"
                    stroke="hsl(var(--secondary))"
                    dot={{ fill: 'hsl(var(--secondary))' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-muted-foreground py-8">No data yet</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Topic Performance */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Topic Performance</CardTitle>
          <CardDescription>Your accuracy by topic</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topicsList.length > 0 ? (
              topicsList.map((topic) => {
                const accuracy = (topic.correctAnswers / topic.questionsAttempted) * 100
                const skillColors = {
                  Beginner: 'text-red-600',
                  Intermediate: 'text-yellow-600',
                  Advanced: 'text-green-600',
                }
                return (
                  <div key={topic.topicId} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">{topic.topicName}</p>
                        <p className="text-xs text-muted-foreground">{topic.questionsAttempted} questions attempted</p>
                      </div>
                      <Badge className={skillColors[topic.skillLevel]}>
                        {topic.skillLevel}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={accuracy} className="flex-1" />
                      <p className="text-sm font-semibold text-foreground w-12 text-right">{accuracy.toFixed(0)}%</p>
                    </div>
                  </div>
                )
              })
            ) : (
              <p className="text-center text-muted-foreground py-4">No topics practiced yet</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Skill Distribution */}
      {skillDistribution.some((s) => s.value > 0) && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Skill Distribution</CardTitle>
            <CardDescription>Topics by skill level</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={skillDistribution.filter((s) => s.value > 0)}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {skillDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
