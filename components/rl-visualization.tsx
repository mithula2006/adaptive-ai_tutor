'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { KnowledgeLevel, EmotionState, TeachingAction } from '@/lib/rl-engine'

interface RLVisualizationProps {
  qTable: Map<string, number>
  policy: Map<string, TeachingAction>
}

const actionEmojis: Record<TeachingAction, string> = {
  easier_question: '📉',
  harder_question: '📈',
  give_hint: '💡',
  show_explanation: '📖',
  motivational_feedback: '🌟',
  repeat_concept: '🔄',
}

const actionDescriptions: Record<TeachingAction, string> = {
  easier_question: 'Provide easier question',
  harder_question: 'Provide harder question',
  give_hint: 'Give hint',
  show_explanation: 'Show explanation',
  motivational_feedback: 'Motivational feedback',
  repeat_concept: 'Repeat concept',
}

export function RLVisualization({ qTable, policy }: RLVisualizationProps) {
  const knowledgeLevels: KnowledgeLevel[] = ['Low', 'Medium', 'High']
  const emotionStates: EmotionState[] = ['Focused', 'Frustrated', 'Bored']

  // Get Q-values for a state
  const getStateQValues = (knowledge: KnowledgeLevel, emotion: EmotionState) => {
    const actions: TeachingAction[] = [
      'easier_question',
      'harder_question',
      'give_hint',
      'show_explanation',
      'motivational_feedback',
      'repeat_concept',
    ]

    return actions.map((action) => {
      const key = `${knowledge}-${emotion}-${action}`
      const qValue = qTable.get(key) ?? 0
      return { action, qValue }
    })
  }

  // Normalize Q-values for color coding (-1 to 1 range)
  const normalizeQValue = (qValue: number) => {
    const normalized = Math.max(-1, Math.min(1, qValue / 20))
    return normalized
  }

  // Get color based on Q-value
  const getQValueColor = (qValue: number) => {
    const normalized = normalizeQValue(qValue)
    if (normalized > 0.5) return 'bg-green-200'
    if (normalized > 0) return 'bg-green-100'
    if (normalized > -0.5) return 'bg-red-100'
    return 'bg-red-200'
  }

  const emotionEmojis: Record<EmotionState, string> = {
    Focused: '🎯',
    Frustrated: '😤',
    Bored: '😐',
  }

  return (
    <div className="space-y-6">
      {/* Q-Table Visualization */}
      <Card className="bg-card border-border shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-foreground">Q-Table Visualization</CardTitle>
          <CardDescription>
            Shows learned Q-values for each state-action pair. Green = high value (preferred), Red = low value.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="Focused" className="w-full">
            <TabsList className="grid grid-cols-3 bg-background border border-border mb-4">
              {emotionStates.map((emotion) => (
                <TabsTrigger
                  key={emotion}
                  value={emotion}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {emotionEmojis[emotion]} {emotion}
                </TabsTrigger>
              ))}
            </TabsList>

            {emotionStates.map((emotion) => (
              <TabsContent key={emotion} value={emotion} className="space-y-4">
                {knowledgeLevels.map((knowledge) => {
                  const qValues = getStateQValues(knowledge, emotion)
                  const bestAction = policy.get(`${knowledge}-${emotion}`)

                  return (
                    <div key={`${emotion}-${knowledge}`} className="space-y-3 pb-4 border-b border-border last:border-b-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-foreground text-sm">Knowledge Level: {knowledge}</h4>
                        <Badge className="bg-primary/20 text-primary text-xs">
                          Best: {actionEmojis[bestAction ?? 'easier_question']} {actionDescriptions[bestAction ?? 'easier_question']}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {qValues.map(({ action, qValue }) => (
                          <div
                            key={action}
                            className={`p-3 rounded-lg border-2 transition-all ${
                              bestAction === action ? 'border-primary/50' : 'border-border'
                            } ${getQValueColor(qValue)}`}
                          >
                            <p className="text-xs text-muted-foreground mb-1">{actionEmojis[action]}</p>
                            <p className="text-xs font-mono font-bold text-foreground">{qValue.toFixed(3)}</p>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{actionDescriptions[action]}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Policy Grid */}
      <Card className="bg-card border-border shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-foreground">Learned Policy</CardTitle>
          <CardDescription>Optimal action selected for each student state</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-semibold text-foreground">Knowledge \ Emotion</th>
                  {emotionStates.map((emotion) => (
                    <th key={emotion} className="text-center p-3 font-semibold text-foreground">
                      {emotionEmojis[emotion]} {emotion}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {knowledgeLevels.map((knowledge) => (
                  <tr key={knowledge} className="border-b border-border last:border-b-0">
                    <td className="p-3 font-semibold text-foreground">{knowledge}</td>
                    {emotionStates.map((emotion) => {
                      const action = policy.get(`${knowledge}-${emotion}`)
                      return (
                        <td key={`${knowledge}-${emotion}`} className="text-center p-3">
                          <div className="inline-flex items-center justify-center gap-1 px-2 py-1 rounded-lg bg-primary/10 border border-primary/30">
                            <span>{actionEmojis[action ?? 'easier_question']}</span>
                            <span className="text-xs font-mono">{actionDescriptions[action ?? 'easier_question']}</span>
                          </div>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* RL Explanation Card */}
      <Card className="bg-accent/10 border-accent/30 border-2">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">How the RL System Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-foreground">
          <div>
            <p className="font-semibold mb-2">1. State Representation</p>
            <p className="text-muted-foreground">
              Each student state is defined by their knowledge level (Low/Medium/High) and detected emotion
              (Focused/Frustrated/Bored). This creates 9 possible states (3 × 3).
            </p>
          </div>

          <div>
            <p className="font-semibold mb-2">2. Q-Learning Updates</p>
            <p className="text-muted-foreground">
              After each interaction, the RL agent updates Q-values using the formula: Q(s,a) ← Q(s,a) + α[r + γ max
              Q(s',a') - Q(s,a)], where r is the reward signal based on student performance.
            </p>
          </div>

          <div>
            <p className="font-semibold mb-2">3. Action Selection</p>
            <p className="text-muted-foreground">
              The system uses epsilon-greedy exploration: Most of the time it selects the action with the highest Q-value
              (exploitation), but occasionally tries random actions to discover better strategies (exploration).
            </p>
          </div>

          <div>
            <p className="font-semibold mb-2">4. Reward Function</p>
            <ul className="text-muted-foreground space-y-1 ml-4">
              <li>✓ Correct answer: +10</li>
              <li>✓ Fast response: +5</li>
              <li>✗ Wrong answer: -5</li>
              <li>✗ Frustration detected: -5</li>
              <li>✓ Engagement: +5</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold mb-2">5. Policy Convergence</p>
            <p className="text-muted-foreground">
              Over many interactions, the learned Q-values converge to an optimal policy that adapts the teaching strategy
              based on the student's current state. The policy grid above shows the current learned strategy.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
