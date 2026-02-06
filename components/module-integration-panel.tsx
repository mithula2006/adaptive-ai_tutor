'use client'

import React from "react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Activity, Brain, Zap, Lightbulb } from 'lucide-react'

interface EmotionDetectionResult {
  emotion: string
  confidence: number
  reasoning: string
  probabilities: Record<string, number>
}

interface AdaptiveDecisionResult {
  action: string
  action_description: string
  q_values: number[]
  state: Record<string, string>
}

interface ModuleIntegrationPanelProps {
  emotion?: EmotionDetectionResult
  decision?: AdaptiveDecisionResult
  loading?: boolean
  interactionMetrics?: {
    responseTime: number
    accuracy: number
    hintUsage: number
    skipCount: number
    attemptCount: number
  }
}

export function ModuleIntegrationPanel({
  emotion,
  decision,
  loading = false,
  interactionMetrics,
}: ModuleIntegrationPanelProps) {
  const emotionColors: Record<string, string> = {
    Engaged: 'bg-green-500/10 border-green-300',
    Confused: 'bg-yellow-500/10 border-yellow-300',
    Frustrated: 'bg-red-500/10 border-red-300',
    Bored: 'bg-blue-500/10 border-blue-300',
  }

  const emotionIcons: Record<string, React.ReactNode> = {
    Engaged: '😊',
    Confused: '🤔',
    Frustrated: '😤',
    Bored: '😑',
  }

  return (
    <div className="space-y-4">
      {/* Module 1: Interaction Metrics */}
      {interactionMetrics && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Activity className="w-4 h-4" />
              Module 1: Interaction Metrics
            </CardTitle>
            <CardDescription>Real-time learner interaction data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
              <div className="bg-muted/50 p-2 rounded">
                <p className="text-muted-foreground text-xs">Response Time</p>
                <p className="font-semibold">{interactionMetrics.responseTime}ms</p>
              </div>
              <div className="bg-muted/50 p-2 rounded">
                <p className="text-muted-foreground text-xs">Accuracy</p>
                <p className="font-semibold">{interactionMetrics.accuracy}%</p>
              </div>
              <div className="bg-muted/50 p-2 rounded">
                <p className="text-muted-foreground text-xs">Hints Used</p>
                <p className="font-semibold">{interactionMetrics.hintUsage}</p>
              </div>
              <div className="bg-muted/50 p-2 rounded">
                <p className="text-muted-foreground text-xs">Skipped</p>
                <p className="font-semibold">{interactionMetrics.skipCount}</p>
              </div>
              <div className="bg-muted/50 p-2 rounded">
                <p className="text-muted-foreground text-xs">Attempts</p>
                <p className="font-semibold">{interactionMetrics.attemptCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Module 2: Emotion Detection */}
      {emotion && (
        <Card className={`${emotionColors[emotion.emotion] || ''} border`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Brain className="w-4 h-4" />
              Module 2: Emotion Detection (Scikit-learn)
            </CardTitle>
            <CardDescription>Machine learning emotion classification</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{emotionIcons[emotion.emotion]}</span>
                <div>
                  <p className="font-semibold">{emotion.emotion}</p>
                  <p className="text-xs text-muted-foreground">{emotion.reasoning}</p>
                </div>
              </div>
              <Badge variant="secondary">{Math.round(emotion.confidence * 100)}% confident</Badge>
            </div>

            <Progress value={emotion.confidence * 100} className="h-2" />

            {/* Emotion Probabilities */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-muted-foreground">Emotion Probabilities:</p>
              <div className="space-y-1">
                {Object.entries(emotion.probabilities).map(([emotionName, probability]) => (
                  <div key={emotionName} className="flex items-center justify-between text-xs">
                    <span>{emotionName}</span>
                    <div className="flex items-center gap-2">
                      <Progress value={probability * 100} className="w-24 h-1" />
                      <span className="w-10 text-right">{Math.round(probability * 100)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Module 3: Adaptive RL Decision */}
      {decision && (
        <Card className="border-purple-300 bg-purple-500/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Zap className="w-4 h-4" />
              Module 3: Adaptive RL Decision (Q-Learning)
            </CardTitle>
            <CardDescription>Reinforcement learning adaptive feedback</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 p-3 rounded-lg border border-purple-300/30">
              <p className="text-xs font-semibold text-muted-foreground mb-1">Recommended Action:</p>
              <p className="font-semibold text-foreground">{decision.action}</p>
              <p className="text-sm text-muted-foreground mt-1">{decision.action_description}</p>
            </div>

            {/* Current State */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2">Current State:</p>
              <div className="flex gap-2 flex-wrap">
                {Object.entries(decision.state).map(([key, value]) => (
                  <Badge key={key} variant="outline">
                    {key}: {value}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Q-Values for Actions */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2">Q-Values (Action Scores):</p>
              <div className="space-y-2">
                {['Show Hint', 'Reduce Difficulty', 'Encourage', 'Normal', 'Increase Difficulty', 'Show Explanation'].map(
                  (actionName, index) => {
                    const qValue = decision.q_values[index] || 0
                    const isHighest = qValue === Math.max(...decision.q_values)
                    return (
                      <div key={actionName} className="flex items-center gap-2">
                        <span className="text-xs w-32">{actionName}</span>
                        <Progress value={Math.min(qValue * 20, 100)} className="flex-1 h-1.5" />
                        <span className={`text-xs font-semibold w-12 text-right ${isHighest ? 'text-green-600' : ''}`}>
                          {qValue.toFixed(2)}
                        </span>
                      </div>
                    )
                  }
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Loading State */}
      {loading && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 justify-center">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <p className="text-sm text-muted-foreground ml-2">Processing with Module 2 & 3...</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
