'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import type { DemoMode } from './tutor-page'

interface LearnerProfile {
  mode: DemoMode
  name: string
  emoji: string
  description: string
  characteristics: string[]
  simulatedMetrics: {
    avgResponseTime: number
    accuracy: number
    skipRate: number
    attemptRate: number
  }
  rlBehavior: string
}

interface LearnerSimulatorProps {
  currentMode: DemoMode
  onSimulate?: (mode: DemoMode) => void
}

const learnerProfiles: Record<DemoMode, LearnerProfile> = {
  normal: {
    mode: 'normal',
    name: 'Normal Learner',
    emoji: '📚',
    description: 'Typical learner with balanced performance and engagement',
    characteristics: [
      'Consistent response times (4-8 seconds)',
      'Moderate accuracy (60-70%)',
      'Balanced question handling',
      'Normal engagement patterns',
      'Occasional mistakes and corrections',
    ],
    simulatedMetrics: {
      avgResponseTime: 5500,
      accuracy: 0.65,
      skipRate: 0.1,
      attemptRate: 1.2,
    },
    rlBehavior:
      'RL system maintains moderate difficulty, provides balanced support with hints and explanations as needed.',
  },
  struggling: {
    mode: 'struggling',
    name: 'Struggling Learner',
    emoji: '😤',
    description: 'Student having difficulty with content, showing frustration signals',
    characteristics: [
      'Longer response times (8-15 seconds)',
      'Lower accuracy (40-50%)',
      'Multiple wrong attempts',
      'Signs of frustration',
      'Needs more guidance and support',
    ],
    simulatedMetrics: {
      avgResponseTime: 11000,
      accuracy: 0.45,
      skipRate: 0.05,
      attemptRate: 1.8,
    },
    rlBehavior:
      'RL detects frustration → adapts by providing easier questions, more hints, and detailed explanations to rebuild confidence.',
  },
  bored: {
    mode: 'bored',
    name: 'Bored Learner',
    emoji: '😐',
    description: 'Disengaged student not sufficiently challenged, responding too quickly',
    characteristics: [
      'Very fast responses (1-2 seconds)',
      'Random performance (50% accuracy)',
      'High skip rate (30%+)',
      'Lacks engagement',
      'Needs more challenging content',
    ],
    simulatedMetrics: {
      avgResponseTime: 1800,
      accuracy: 0.5,
      skipRate: 0.35,
      attemptRate: 0.9,
    },
    rlBehavior:
      'RL detects boredom → increases difficulty, removes hints, provides harder problems to boost engagement and prevent disinterest.',
  },
}

// Comparative data for all learners
const comparativeData = [
  {
    metric: 'Avg Response\nTime (sec)',
    normal: 5.5,
    struggling: 11.0,
    bored: 1.8,
  },
  {
    metric: 'Accuracy\n(%)',
    normal: 65,
    struggling: 45,
    bored: 50,
  },
  {
    metric: 'Skip Rate\n(%)',
    normal: 10,
    struggling: 5,
    bored: 35,
  },
]

export function LearnerSimulator({ currentMode, onSimulate }: LearnerSimulatorProps) {
  const profile = learnerProfiles[currentMode]

  return (
    <div className="space-y-6">
      {/* Current Profile Spotlight */}
      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/30 shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{profile.emoji}</span>
            <div>
              <CardTitle className="text-2xl text-foreground">{profile.name}</CardTitle>
              <CardDescription className="text-base">{profile.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Characteristics */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Characteristics</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {profile.characteristics.map((char, idx) => (
              <li key={idx} className="flex items-start gap-3 p-2">
                <span className="text-primary mt-0.5">→</span>
                <span className="text-foreground">{char}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Simulated Metrics */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Simulated Interaction Metrics</CardTitle>
          <CardDescription>How this learner profile responds to questions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-xs text-muted-foreground mb-2">Avg Response Time</p>
              <p className="text-2xl font-bold text-primary mb-1">
                {profile.simulatedMetrics.avgResponseTime / 1000}s
              </p>
              <p className="text-xs text-muted-foreground">
                {profile.mode === 'struggling'
                  ? 'Thinks carefully'
                  : profile.mode === 'bored'
                    ? 'Rushes through'
                    : 'Moderate pace'}
              </p>
            </div>
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-xs text-muted-foreground mb-2">Accuracy Rate</p>
              <p className="text-2xl font-bold text-secondary mb-1">
                {(profile.simulatedMetrics.accuracy * 100).toFixed(0)}%
              </p>
              <p className="text-xs text-muted-foreground">
                {profile.mode === 'struggling'
                  ? 'Struggles'
                  : profile.mode === 'bored'
                    ? 'Inconsistent'
                    : 'Balanced'}
              </p>
            </div>
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-xs text-muted-foreground mb-2">Skip Rate</p>
              <p className="text-2xl font-bold text-accent mb-1">{(profile.simulatedMetrics.skipRate * 100).toFixed(0)}%</p>
              <p className="text-xs text-muted-foreground">
                {profile.mode === 'bored' ? 'Skips often' : profile.mode === 'struggling' ? 'Rarely skips' : 'Some skips'}
              </p>
            </div>
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-xs text-muted-foreground mb-2">Attempt Rate</p>
              <p className="text-2xl font-bold text-chart-1 mb-1">{profile.simulatedMetrics.attemptRate.toFixed(1)}x</p>
              <p className="text-xs text-muted-foreground">
                {profile.mode === 'struggling'
                  ? 'Retries often'
                  : profile.mode === 'bored'
                    ? 'Gives up quick'
                    : 'Moderate'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* RL Adaptation */}
      <Card className="bg-primary/10 border-primary/30 border-2">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">How RL Adapts to This Learner</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground p-4 bg-card rounded-lg border border-border">{profile.rlBehavior}</p>
        </CardContent>
      </Card>

      {/* Learner Comparison Chart */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Learner Profile Comparison</CardTitle>
          <CardDescription>Side-by-side comparison of all learner profiles</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={comparativeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="metric" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                formatter={(value) => value.toFixed(1)}
              />
              <Legend />
              <Bar
                dataKey="normal"
                fill="hsl(var(--primary))"
                name="Normal Learner"
                radius={[8, 8, 0, 0]}
              />
              <Bar
                dataKey="struggling"
                fill="hsl(var(--destructive))"
                name="Struggling Learner"
                radius={[8, 8, 0, 0]}
              />
              <Bar
                dataKey="bored"
                fill="hsl(var(--chart-2))"
                name="Bored Learner"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* All Profiles Overview */}
      <Card className="bg-accent/10 border-accent/30 border-2">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">All Learner Profiles</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {(Object.values(learnerProfiles) as LearnerProfile[]).map((prof) => (
              <div
                key={prof.mode}
                className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                  currentMode === prof.mode
                    ? 'border-primary bg-primary/10 shadow-md'
                    : 'border-border bg-background hover:border-primary/50'
                }`}
                onClick={() => onSimulate?.(prof.mode)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{prof.emoji}</span>
                    <div>
                      <p className="font-semibold text-foreground">{prof.name}</p>
                      <p className="text-sm text-muted-foreground">{prof.description}</p>
                    </div>
                  </div>
                  {currentMode === prof.mode && <Badge className="bg-primary text-primary-foreground">Active</Badge>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
