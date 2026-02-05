'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function SystemDocumentation() {
  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-3xl text-foreground">Adaptive AI Tutor</CardTitle>
          <CardDescription className="text-lg">
            An emotion-aware intelligent tutoring system powered by reinforcement learning
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-card border border-border">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="architecture">Architecture</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="technical">Technical</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">What is This System?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-foreground">
              <p>
                The Adaptive AI Tutor is a next-generation intelligent tutoring system that combines machine learning
                with educational psychology to create truly personalized learning experiences. Rather than following a
                fixed curriculum, the system dynamically adapts to each student's unique learning patterns and emotional
                state.
              </p>

              <div className="p-4 bg-primary/10 rounded-lg border border-primary/30">
                <p className="font-semibold mb-2">Key Innovation: Emotion-Aware Reinforcement Learning</p>
                <p className="text-sm text-muted-foreground">
                  The system detects student emotions (Focused, Frustrated, Bored) based on interaction metrics and uses
                  Q-Learning to select optimal teaching actions that maximize engagement and learning outcomes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-sm mb-2">Real-Time Adaptation</p>
                  <p className="text-xs text-muted-foreground">
                    Adjusts difficulty and teaching style within seconds based on learner behavior
                  </p>
                </div>
                <div className="p-4 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-sm mb-2">Emotion Detection</p>
                  <p className="text-xs text-muted-foreground">
                    Infers student emotions from response time, accuracy, and engagement patterns
                  </p>
                </div>
                <div className="p-4 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-sm mb-2">Explainable AI</p>
                  <p className="text-xs text-muted-foreground">
                    Shows why the system chose each teaching action, building trust and understanding
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-accent/10 border-accent/30 border-2">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">System Goals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-foreground">
              <div className="flex items-start gap-3">
                <span className="text-lg">🎯</span>
                <span>Maximize learning outcomes through personalized instruction</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg">😊</span>
                <span>Maintain optimal engagement by detecting and addressing frustration</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg">📈</span>
                <span>Challenge advanced learners to prevent boredom and promote growth</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg">💡</span>
                <span>Provide transparent, explainable AI decisions educators can trust</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Architecture Tab */}
        <TabsContent value="architecture" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">System Architecture</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 bg-background rounded-lg border-2 border-primary">
                  <p className="font-semibold text-foreground mb-2">1. Frontend - Learning Interface</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    React-based UI displaying questions, capturing interactions, showing feedback and real-time RL decisions
                  </p>
                  <Badge className="bg-primary/20 text-primary text-xs">React / Next.js</Badge>
                </div>

                <div className="p-4 bg-background rounded-lg border-2 border-primary">
                  <p className="font-semibold text-foreground mb-2">2. Interaction Logger</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Captures response time, correctness, attempts, and engagement metrics for each interaction
                  </p>
                  <Badge className="bg-secondary/20 text-secondary text-xs">TypeScript</Badge>
                </div>

                <div className="p-4 bg-background rounded-lg border-2 border-secondary">
                  <p className="font-semibold text-foreground mb-2">3. Emotion Detection Module</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Rule-based classifier that infers emotional state from metrics. Detects: Focused, Frustrated, Bored
                  </p>
                  <Badge className="bg-accent/20 text-accent text-xs">Machine Learning</Badge>
                </div>

                <div className="p-4 bg-background rounded-lg border-2 border-secondary">
                  <p className="font-semibold text-foreground mb-2">4. RL Agent (Q-Learning)</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Learns optimal teaching actions via Q-Learning. State = (Knowledge, Emotion), Action = teaching
                    strategy, Reward = performance + engagement
                  </p>
                  <Badge className="bg-accent/20 text-accent text-xs">Reinforcement Learning</Badge>
                </div>

                <div className="p-4 bg-background rounded-lg border-2 border-accent">
                  <p className="font-semibold text-foreground mb-2">5. Content Engine</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Question bank with 15 questions across 5 topics, 3 difficulty levels, dynamically selected by RL
                  </p>
                  <Badge className="bg-primary/20 text-primary text-xs">Adaptive Selection</Badge>
                </div>

                <div className="p-4 bg-background rounded-lg border-2 border-accent">
                  <p className="font-semibold text-foreground mb-2">6. Dashboard & Visualization</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Real-time charts showing RL decisions, reward history, Q-table values, and engagement trends
                  </p>
                  <Badge className="bg-chart-1 text-white text-xs">Recharts</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/10 border-primary/30 border-2">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Data Flow</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-foreground">
                <p>
                  <span className="font-mono bg-background px-2 py-1 rounded">Student Interaction</span>
                  <span className="mx-2">→</span>
                  <span className="font-mono bg-background px-2 py-1 rounded">Log Metrics</span>
                </p>
                <p>
                  <span className="font-mono bg-background px-2 py-1 rounded">Metrics</span>
                  <span className="mx-2">→</span>
                  <span className="font-mono bg-background px-2 py-1 rounded">Detect Emotion</span>
                </p>
                <p>
                  <span className="font-mono bg-background px-2 py-1 rounded">State (Knowledge, Emotion)</span>
                  <span className="mx-2">→</span>
                  <span className="font-mono bg-background px-2 py-1 rounded">RL Select Action</span>
                </p>
                <p>
                  <span className="font-mono bg-background px-2 py-1 rounded">Interaction + Reward</span>
                  <span className="mx-2">→</span>
                  <span className="font-mono bg-background px-2 py-1 rounded">Update Q-Table</span>
                </p>
                <p>
                  <span className="font-mono bg-background px-2 py-1 rounded">Next Question</span>
                  <span className="mx-2">→</span>
                  <span className="font-mono bg-background px-2 py-1 rounded">Adapted Difficulty</span>
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Features Tab */}
        <TabsContent value="features" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">Core Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-foreground mb-2">🎯 Adaptive Difficulty</p>
                  <p className="text-sm text-muted-foreground">
                    Questions automatically adjust based on performance and emotional state
                  </p>
                </div>

                <div className="p-4 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-foreground mb-2">😊 Emotion Detection</p>
                  <p className="text-sm text-muted-foreground">
                    Real-time emotion inference from interaction patterns (Focused/Frustrated/Bored)
                  </p>
                </div>

                <div className="p-4 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-foreground mb-2">💡 Smart Hints & Explanations</p>
                  <p className="text-sm text-muted-foreground">
                    Contextual support provided based on detected struggle or confusion
                  </p>
                </div>

                <div className="p-4 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-foreground mb-2">📊 Real-Time Dashboard</p>
                  <p className="text-sm text-muted-foreground">
                    Visualize Q-values, rewards, accuracy, emotion trends in real-time
                  </p>
                </div>

                <div className="p-4 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-foreground mb-2">🔄 Q-Learning Policy</p>
                  <p className="text-sm text-muted-foreground">
                    Learns and improves teaching strategies through accumulated experience
                  </p>
                </div>

                <div className="p-4 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-foreground mb-2">🎮 Demo Learner Profiles</p>
                  <p className="text-sm text-muted-foreground">
                    Simulate different learner types (normal, struggling, bored) to test RL adaptation
                  </p>
                </div>

                <div className="p-4 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-foreground mb-2">📚 Content Library</p>
                  <p className="text-sm text-muted-foreground">
                    15 questions across 5 topics at 3 difficulty levels, fully searchable
                  </p>
                </div>

                <div className="p-4 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-foreground mb-2">🌟 Explainable Decisions</p>
                  <p className="text-sm text-muted-foreground">
                    See reasoning behind RL action selection for transparency and trust
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Technical Tab */}
        <TabsContent value="technical" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">Technical Implementation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-foreground text-sm">
              <div>
                <p className="font-semibold mb-2">Q-Learning Algorithm</p>
                <div className="p-3 bg-background rounded border border-border font-mono text-xs">
                  Q(s,a) ← Q(s,a) + α[r + γ max Q(s&apos;,a&apos;) - Q(s,a)]
                </div>
                <p className="text-muted-foreground mt-2">
                  Where: α=learning rate (0.1), γ=discount factor (0.95), r=reward signal
                </p>
              </div>

              <div>
                <p className="font-semibold mb-2">State Space (9 States)</p>
                <p className="text-muted-foreground mb-2">State = (Knowledge Level, Emotion State)</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Knowledge: Low, Medium, High</li>
                  <li>Emotion: Focused, Frustrated, Bored</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold mb-2">Action Space (6 Actions)</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Easier Question (for frustration/low knowledge)</li>
                  <li>Harder Question (for boredom/high knowledge)</li>
                  <li>Give Hint (when struggling)</li>
                  <li>Show Explanation (for learning)</li>
                  <li>Motivational Feedback (for engagement)</li>
                  <li>Repeat Concept (for reinforcement)</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold mb-2">Reward Function</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Correct Answer: +10</li>
                  <li>Fast Response (&lt;5s): +5</li>
                  <li>Wrong Answer: -5</li>
                  <li>Frustration Detected: -5</li>
                  <li>Engagement/Focus: +5</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold mb-2">Emotion Detection Logic</p>
                <div className="p-3 bg-background rounded border border-border text-xs space-y-1">
                  <p>Frustrated: wrong_attempts &gt; 3 AND avg_response_time &gt; 10s</p>
                  <p>Bored: avg_response_time &lt; 2s AND skip_rate &gt; 30%</p>
                  <p>Focused: everything else (balanced behavior)</p>
                </div>
              </div>

              <div>
                <p className="font-semibold mb-2">Tech Stack</p>
                <div className="grid grid-cols-2 gap-2 text-muted-foreground">
                  <div>Frontend: React 19</div>
                  <div>Framework: Next.js 16</div>
                  <div>Styling: Tailwind CSS</div>
                  <div>Charts: Recharts</div>
                  <div>RL Engine: TypeScript</div>
                  <div>Database: Client-side</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
