'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { DemoMode } from './tutor-page'

interface DemoModeSelectorProps {
  demoMode: DemoMode
  onModeChange: (mode: DemoMode) => void
}

const modes = [
  {
    value: 'normal' as DemoMode,
    label: 'Normal Learner',
    description: 'Typical learning pattern with consistent performance',
    emoji: '📚',
  },
  {
    value: 'struggling' as DemoMode,
    label: 'Struggling Learner',
    description: 'Slower responses, lower accuracy. RL adapts with easier questions.',
    emoji: '😤',
  },
  {
    value: 'bored' as DemoMode,
    label: 'Bored Learner',
    description: 'Very fast responses, random performance. RL provides harder challenges.',
    emoji: '😐',
  },
]

export function DemoModeSelector({ demoMode, onModeChange }: DemoModeSelectorProps) {
  return (
    <Card className="bg-card border-border shadow-md">
      <CardHeader>
        <CardTitle className="text-lg text-foreground">Demo Mode</CardTitle>
        <CardDescription>Switch between different learner profiles to see RL adaptation in action</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {modes.map((mode) => (
            <button
              key={mode.value}
              onClick={() => onModeChange(mode.value)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                demoMode === mode.value
                  ? 'border-primary bg-primary/10 shadow-md'
                  : 'border-border bg-background hover:border-primary/50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{mode.emoji}</span>
                {demoMode === mode.value && <Badge className="bg-primary text-primary-foreground">Active</Badge>}
              </div>
              <p className="font-semibold text-foreground mb-1">{mode.label}</p>
              <p className="text-sm text-muted-foreground">{mode.description}</p>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
