'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import type { SessionState } from '@/lib/session-manager'

interface SessionSummaryProps {
  session: SessionState
  onReset: () => void
}

export function SessionSummary({ session, onReset }: SessionSummaryProps) {
  const { metrics, studentState, rewardScore } = session

  const accuracyData = [
    { name: 'Correct', value: metrics.correctAnswers, fill: 'hsl(var(--chart-1))' },
    { name: 'Wrong', value: metrics.wrongAnswers, fill: 'hsl(var(--chart-2))' },
  ]

  const performanceLevel =
    metrics.correctRate >= 0.8 ? 'Excellent' : metrics.correctRate >= 0.6 ? 'Good' : 'Needs Work'

  const performanceColor =
    metrics.correctRate >= 0.8
      ? 'text-green-600'
      : metrics.correctRate >= 0.6
        ? 'text-yellow-600'
        : 'text-red-600'

  return (
    <div className="space-y-6">
      {/* Main Summary Card */}
      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/30 shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="text-3xl text-foreground text-balance">🎉 Session Complete!</CardTitle>
          <CardDescription className="text-lg">
            {metrics.totalQuestions === 10 ? 'You have completed 10 questions. Great work!' : `You answered ${metrics.totalQuestions} questions.`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-card rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-2">Final Accuracy</p>
              <p className={`text-3xl font-bold ${performanceColor}`}>{(metrics.correctRate * 100).toFixed(1)}%</p>
              <p className="text-sm text-muted-foreground mt-1">{performanceLevel}</p>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-2">Knowledge Level</p>
              <Badge className="bg-primary/20 text-primary text-base px-3 py-1">
                {studentState.knowledgeLevel}
              </Badge>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-2">Final Emotion</p>
              <Badge className="bg-secondary/20 text-secondary text-base px-3 py-1">
                {studentState.emotionState}
              </Badge>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border">
              <p className="text-sm text-muted-foreground mb-2">RL Reward Score</p>
              <p className="text-3xl font-bold text-accent">{rewardScore}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Accuracy Pie Chart */}
        <Card className="bg-card border-border shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-foreground">Answer Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={accuracyData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {accuracyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Session Details */}
        <Card className="bg-card border-border shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-foreground">Session Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border">
              <span className="text-sm text-muted-foreground">Total Questions</span>
              <span className="font-semibold text-foreground">{metrics.totalQuestions}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border">
              <span className="text-sm text-muted-foreground">Correct Answers</span>
              <span className="font-semibold text-green-600">{metrics.correctAnswers}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border">
              <span className="text-sm text-muted-foreground">Wrong Answers</span>
              <span className="font-semibold text-red-600">{metrics.wrongAnswers}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border">
              <span className="text-sm text-muted-foreground">Avg Response Time</span>
              <span className="font-semibold text-foreground">{metrics.avgResponseTime.toFixed(0)}ms</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border">
              <span className="text-sm text-muted-foreground">Total Time</span>
              <span className="font-semibold text-foreground">
                {(metrics.totalTime / 1000).toFixed(1)}s
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border">
              <span className="text-sm text-muted-foreground">Total Attempts</span>
              <span className="font-semibold text-foreground">{metrics.totalAttempts}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations Card */}
      <Card className="bg-accent/10 border-accent/30 border-2">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-foreground">📊 AI Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-foreground">
            {metrics.correctRate >= 0.8 && (
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Excellent performance! You are ready for more advanced topics.</span>
              </li>
            )}
            {metrics.correctRate < 0.6 && (
              <li className="flex items-start">
                <span className="mr-2">→</span>
                <span>Keep practicing with fundamentals. The system will provide more hints and simpler questions.</span>
              </li>
            )}
            {metrics.avgResponseTime > 10000 && (
              <li className="flex items-start">
                <span className="mr-2">→</span>
                <span>You are taking time to think - that is great! Continue being thoughtful.</span>
              </li>
            )}
            {metrics.avgResponseTime < 2000 && (
              <li className="flex items-start">
                <span className="mr-2">→</span>
                <span>You are responding quickly. Make sure you understand each question fully before answering.</span>
              </li>
            )}
            {studentState.emotionState === 'Frustrated' && (
              <li className="flex items-start">
                <span className="mr-2">→</span>
                <span>The system detected frustration. Upcoming questions will be easier to rebuild confidence.</span>
              </li>
            )}
            {studentState.emotionState === 'Bored' && (
              <li className="flex items-start">
                <span className="mr-2">→</span>
                <span>The system detected boredom. Harder questions coming to increase engagement.</span>
              </li>
            )}
          </ul>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center">
        <Button
          onClick={onReset}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base"
        >
          Start New Session
        </Button>
        <Button variant="outline" className="border-border text-foreground hover:bg-secondary/10 px-8 py-6 text-base bg-transparent">
          View Learning History
        </Button>
      </div>
    </div>
  )
}
