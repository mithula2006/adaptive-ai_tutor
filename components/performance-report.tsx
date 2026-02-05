'use client'

import { useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { authService, type User } from '@/lib/auth'
import { Download, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PerformanceReportProps {
  user: User
}

export function PerformanceReport({ user }: PerformanceReportProps) {
  const reportData = useMemo(() => {
    const perf = authService.getUserPerformance(user.id)
    const attempts = authService.getUserAttempts(user.id)

    if (!perf || attempts.length === 0) {
      return null
    }

    // Calculate stats
    const totalQuestions = perf.totalQuestionsAttempted
    const correctCount = perf.correctAnswers
    const accuracy = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0
    const avgTime = totalQuestions > 0 ? perf.totalTimeSpent / totalQuestions : 0

    // Calculate trends (last 10 vs previous 10)
    const recent = attempts.slice(-10)
    const previous = attempts.slice(-20, -10)

    const recentAccuracy = recent.length > 0 
      ? (recent.filter(a => a.correctAnswers).length / recent.length) * 100 
      : 0
    const prevAccuracy = previous.length > 0
      ? (previous.filter(a => a.correct).length / previous.length) * 100
      : 0

    const accuracyTrend = recentAccuracy - prevAccuracy

    // Topic analysis
    const topicsList = Object.values(perf.topicsProgress).sort(
      (a, b) => b.questionsAttempted - a.questionsAttempted,
    )

    const strongTopics = topicsList
      .filter(t => (t.correctAnswers / t.questionsAttempted) >= 0.8)
      .map(t => t.topicName)

    const weakTopics = topicsList
      .filter(t => (t.correctAnswers / t.questionsAttempted) < 0.6)
      .map(t => t.topicName)

    // Learning velocity
    const hoursSpent = perf.totalTimeSpent / (1000 * 60 * 60)
    const learningVelocity = totalQuestions / (hoursSpent || 1)

    // Recommendations
    const recommendations: string[] = []
    if (weakTopics.length > 0) {
      recommendations.push(`Focus on improving ${weakTopics.slice(0, 2).join(' and ')} - these topics need more practice`)
    }
    if (accuracy < 60) {
      recommendations.push('Your accuracy is below 60%. Try reviewing concepts before attempting questions')
    }
    if (avgTime > 30000) {
      recommendations.push('Your average response time is high. Try to work faster while maintaining accuracy')
    }
    if (strongTopics.length > 0) {
      recommendations.push(`Great job on ${strongTopics[0]}! Try more advanced content in this area`)
    }
    if (recommendations.length === 0) {
      recommendations.push('Consistent performer! Keep up the good work')
    }

    return {
      user,
      totalQuestions,
      correctCount,
      accuracy,
      avgTime,
      accuracyTrend,
      hoursSpent,
      learningVelocity,
      topicsList,
      strongTopics,
      weakTopics,
      recommendations,
      lastUpdated: perf.lastUpdated,
    }
  }, [user])

  if (!reportData) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">No performance data available yet. Start practicing to generate reports!</p>
        </CardContent>
      </Card>
    )
  }

  const downloadReport = () => {
    const report = `
NeuroTutor Performance Report
Generated for: ${reportData.user.name}
Date: ${new Date(reportData.lastUpdated).toLocaleDateString()}

=== OVERALL STATISTICS ===
Total Questions Attempted: ${reportData.totalQuestions}
Correct Answers: ${reportData.correctCount}
Accuracy Rate: ${reportData.accuracy.toFixed(1)}%
Average Response Time: ${(reportData.avgTime / 1000).toFixed(1)} seconds
Total Hours Spent: ${reportData.hoursSpent.toFixed(1)}
Learning Velocity: ${reportData.learningVelocity.toFixed(1)} questions/hour

=== PERFORMANCE TREND ===
Recent Accuracy (last 10 questions): ${reportData.recentAccuracy?.toFixed(1)}%
Trend: ${reportData.accuracyTrend > 0 ? '+' : ''}${reportData.accuracyTrend?.toFixed(1)}%

=== TOPIC BREAKDOWN ===
${reportData.topicsList.map(t => `${t.topicName}: ${((t.correctAnswers / t.questionsAttempted) * 100).toFixed(1)}% (${t.questionsAttempted} questions) - ${t.skillLevel}`).join('\n')}

=== STRENGTHS ===
Strong Topics: ${reportData.strongTopics.join(', ') || 'None yet'}

=== AREAS FOR IMPROVEMENT ===
Weak Topics: ${reportData.weakTopics.join(', ') || 'None'}

=== RECOMMENDATIONS ===
${reportData.recommendations.map((r, i) => `${i + 1}. ${r}`).join('\n')}
    `

    const blob = new Blob([report], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `NeuroTutor_Report_${reportData.user.name}_${new Date().getTime()}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Report Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Performance Report</h1>
          <p className="text-muted-foreground mt-1">Comprehensive analysis of your learning progress</p>
        </div>
        <Button onClick={downloadReport} variant="outline" className="gap-2 bg-transparent">
          <Download className="w-4 h-4" />
          Download Report
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Questions Attempted</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{reportData.totalQuestions}</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Overall Accuracy</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{reportData.accuracy.toFixed(1)}%</p>
            <div className="flex items-center gap-1 mt-2">
              {reportData.accuracyTrend > 0 ? (
                <TrendingUp className="w-4 h-4 text-green-600" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600" />
              )}
              <span className={reportData.accuracyTrend > 0 ? 'text-green-600' : 'text-red-600'}>
                {reportData.accuracyTrend > 0 ? '+' : ''}{reportData.accuracyTrend?.toFixed(1)}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-secondary">{(reportData.avgTime / 1000).toFixed(1)}s</p>
            <p className="text-xs text-muted-foreground mt-2">per question</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Learning Velocity</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-accent">{reportData.learningVelocity.toFixed(1)}</p>
            <p className="text-xs text-muted-foreground mt-2">questions/hour</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strengths */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Your Strengths</CardTitle>
            <CardDescription>Topics where you excel</CardDescription>
          </CardHeader>
          <CardContent>
            {reportData.strongTopics.length > 0 ? (
              <div className="space-y-3">
                {reportData.strongTopics.map((topic, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-600"></div>
                    <span className="text-foreground font-medium">{topic}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">Keep practicing to develop strong topics</p>
            )}
          </CardContent>
        </Card>

        {/* Areas for Improvement */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Areas for Improvement</CardTitle>
            <CardDescription>Topics that need more focus</CardDescription>
          </CardHeader>
          <CardContent>
            {reportData.weakTopics.length > 0 ? (
              <div className="space-y-3">
                {reportData.weakTopics.map((topic, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-orange-600" />
                    <span className="text-foreground font-medium">{topic}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">Excellent! No weak areas identified</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Topic Breakdown */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Topic Breakdown</CardTitle>
          <CardDescription>Detailed performance by topic</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reportData.topicsList.map((topic) => {
              const accuracy = (topic.correctAnswers / topic.questionsAttempted) * 100
              const badgeColors: Record<string, string> = {
                Beginner: 'bg-blue-100 text-blue-800',
                Intermediate: 'bg-yellow-100 text-yellow-800',
                Advanced: 'bg-green-100 text-green-800',
              }
              return (
                <div key={topic.topicId} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{topic.topicName}</p>
                      <p className="text-xs text-muted-foreground">{topic.questionsAttempted} questions attempted</p>
                    </div>
                    <Badge className={badgeColors[topic.skillLevel]}>{topic.skillLevel}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={accuracy} className="flex-1" />
                    <p className="text-sm font-semibold text-foreground w-12 text-right">{accuracy.toFixed(0)}%</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-primary" />
            Personalized Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {reportData.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">
                  {index + 1}
                </span>
                <span className="text-foreground pt-0.5">{rec}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
