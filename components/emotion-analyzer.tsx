'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import type { EmotionState } from '@/lib/rl-engine'

interface EmotionMetrics {
  timestamp: number
  avgResponseTime: number
  wrongAttempts: number
  skipped: number
  correctRate: number
}

interface EmotionAnalyzerProps {
  currentEmotion: EmotionState
  metrics: EmotionMetrics
  emotionHistory: EmotionState[]
  metricsHistory: EmotionMetrics[]
}

const emotionDetails = {
  Focused: {
    emoji: '🎯',
    color: 'bg-green-100 text-green-800',
    borderColor: 'border-green-300',
    bgColor: 'bg-green-50',
    description: 'Student is engaged and focused on learning.',
    indicators: [
      'Balanced response time',
      'Consistent correct answers',
      'Good engagement pattern',
      'Natural attempt rate',
    ],
  },
  Frustrated: {
    emoji: '😤',
    color: 'bg-red-100 text-red-800',
    borderColor: 'border-red-300',
    bgColor: 'bg-red-50',
    description: 'Student is experiencing difficulty and frustration.',
    indicators: [
      'Many wrong attempts',
      'Longer response times',
      'Declining performance',
      'Increased struggle',
    ],
  },
  Bored: {
    emoji: '😐',
    color: 'bg-yellow-100 text-yellow-800',
    borderColor: 'border-yellow-300',
    bgColor: 'bg-yellow-50',
    description: 'Student appears disengaged and not sufficiently challenged.',
    indicators: [
      'Very fast responses',
      'High skip rate',
      'Inconsistent performance',
      'Low engagement',
    ],
  },
}

export function EmotionAnalyzer({
  currentEmotion,
  metrics,
  emotionHistory,
  metricsHistory,
}: EmotionAnalyzerProps) {
  const emotionInfo = emotionDetails[currentEmotion]

  // Prepare historical data
  const chartData = metricsHistory.slice(-15).map((m, idx) => ({
    name: `Q${idx + 1}`,
    responseTime: m.avgResponseTime / 1000, // Convert to seconds
    correctRate: m.correctRate * 100,
  }))

  // Emotion trend
  const emotionTrend = emotionHistory.slice(-5).join(' → ')

  return (
    <div className="space-y-6">
      {/* Current Emotion Card */}
      <Card className={`${emotionInfo.bgColor} border-2 ${emotionInfo.borderColor}`}>
        <CardHeader>
          <CardTitle className="text-2xl text-foreground flex items-center gap-3">
            <span className="text-4xl">{emotionInfo.emoji}</span>
            {currentEmotion} State
          </CardTitle>
          <CardDescription className="text-base">{emotionInfo.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {emotionInfo.indicators.map((indicator, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-lg mt-0.5">✓</span>
                <span className="text-sm text-foreground">{indicator}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Metrics Display */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Emotion Detection Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3 bg-background rounded-lg border border-border">
              <p className="text-xs text-muted-foreground mb-1">Response Time</p>
              <p className="text-lg font-bold text-foreground">{(metrics.avgResponseTime / 1000).toFixed(1)}s</p>
              <p className="text-xs text-muted-foreground mt-1">
                {metrics.avgResponseTime > 10000 ? 'Thoughtful' : metrics.avgResponseTime < 2000 ? 'Quick' : 'Normal'}
              </p>
            </div>
            <div className="p-3 bg-background rounded-lg border border-border">
              <p className="text-xs text-muted-foreground mb-1">Wrong Attempts</p>
              <p className="text-lg font-bold text-foreground">{metrics.wrongAttempts}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {metrics.wrongAttempts > 3 ? 'High' : metrics.wrongAttempts > 1 ? 'Moderate' : 'Low'}
              </p>
            </div>
            <div className="p-3 bg-background rounded-lg border border-border">
              <p className="text-xs text-muted-foreground mb-1">Correct Rate</p>
              <p className="text-lg font-bold text-foreground">{(metrics.correctRate * 100).toFixed(0)}%</p>
              <p className="text-xs text-muted-foreground mt-1">
                {metrics.correctRate > 0.8 ? 'Strong' : metrics.correctRate > 0.5 ? 'Moderate' : 'Weak'}
              </p>
            </div>
            <div className="p-3 bg-background rounded-lg border border-border">
              <p className="text-xs text-muted-foreground mb-1">Skipped</p>
              <p className="text-lg font-bold text-foreground">{metrics.skipped}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {metrics.skipped > 2 ? 'High skip rate' : 'Normal'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emotion Trend */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Emotion Trend</CardTitle>
          <CardDescription>Detected emotions over recent questions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="p-4 bg-background rounded-lg border border-border">
            <p className="text-center text-lg font-mono text-foreground">{emotionTrend}</p>
          </div>
        </CardContent>
      </Card>

      {/* Performance Chart */}
      {chartData.length > 0 && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg text-foreground">Performance Trend</CardTitle>
            <CardDescription>Response time and accuracy over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="left" stroke="hsl(var(--primary))" />
                <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--secondary))" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="responseTime"
                  stroke="hsl(var(--primary))"
                  name="Response Time (sec)"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="correctRate"
                  stroke="hsl(var(--secondary))"
                  name="Accuracy (%)"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* RL Adaptations */}
      <Card className="bg-accent/10 border-accent/30 border-2">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">RL Adaptations Based on Emotion</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentEmotion === 'Frustrated' && (
            <div className="p-3 bg-card rounded-lg border border-border">
              <p className="text-sm font-semibold text-foreground mb-1">📉 Difficulty Adjustment</p>
              <p className="text-sm text-muted-foreground">System is providing easier questions to rebuild confidence.</p>
            </div>
          )}
          {currentEmotion === 'Bored' && (
            <div className="p-3 bg-card rounded-lg border border-border">
              <p className="text-sm font-semibold text-foreground mb-1">📈 Challenge Increase</p>
              <p className="text-sm text-muted-foreground">System is providing harder questions to increase engagement.</p>
            </div>
          )}
          {currentEmotion === 'Focused' && (
            <div className="p-3 bg-card rounded-lg border border-border">
              <p className="text-sm font-semibold text-foreground mb-1">🎯 Optimal Learning</p>
              <p className="text-sm text-muted-foreground">
                Student is in an ideal learning state. System will maintain appropriate difficulty level.
              </p>
            </div>
          )}
          <div className="p-3 bg-card rounded-lg border border-border">
            <p className="text-sm font-semibold text-foreground mb-1">💡 Next Action</p>
            <p className="text-sm text-muted-foreground">
              {currentEmotion === 'Frustrated'
                ? 'Hints and explanations will be provided proactively.'
                : currentEmotion === 'Bored'
                  ? 'More complex problems and less guidance will be offered.'
                  : 'Adaptive support will be provided as needed.'}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
