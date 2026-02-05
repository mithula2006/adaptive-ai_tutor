'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { TrendingUp, Clock, Target, Brain } from 'lucide-react'

interface AnalyticsProps {
  timeRange?: 'week' | 'month' | 'year'
}

export function AdvancedAnalytics({ timeRange = 'week' }: AnalyticsProps) {
  // Weekly progression data
  const progressionData = [
    { day: 'Mon', accuracy: 65, speed: 45, engagement: 70 },
    { day: 'Tue', accuracy: 72, speed: 52, engagement: 75 },
    { day: 'Wed', accuracy: 78, speed: 58, engagement: 80 },
    { day: 'Thu', accuracy: 85, speed: 65, engagement: 85 },
    { day: 'Fri', accuracy: 82, speed: 62, engagement: 82 },
    { day: 'Sat', accuracy: 88, speed: 70, engagement: 87 },
    { day: 'Sun', accuracy: 90, speed: 72, engagement: 90 },
  ]

  // Topic mastery data
  const topicData = [
    { name: 'Algebra', value: 85 },
    { name: 'Geometry', value: 72 },
    { name: 'Calculus', value: 68 },
    { name: 'Statistics', value: 80 },
    { name: 'Trigonometry', value: 75 },
    { name: 'Logic', value: 88 },
  ]

  // Performance by emotion
  const emotionPerformance = [
    { emotion: 'Focused', correct: 88, incorrect: 12 },
    { emotion: 'Bored', correct: 62, incorrect: 38 },
    { emotion: 'Frustrated', correct: 45, incorrect: 55 },
  ]

  // Skills radar
  const skillsData = [
    { skill: 'Problem Solving', value: 82 },
    { skill: 'Time Management', value: 75 },
    { skill: 'Accuracy', value: 88 },
    { skill: 'Speed', value: 70 },
    { skill: 'Consistency', value: 85 },
    { skill: 'Focus', value: 80 },
  ]

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--accent))']

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-200/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Accuracy</p>
                <p className="text-2xl font-bold text-foreground mt-1">82%</p>
                <p className="text-xs text-green-600 mt-1">+5% this week</p>
              </div>
              <Target className="w-8 h-8 text-blue-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-200/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
                <p className="text-2xl font-bold text-foreground mt-1">4.2s</p>
                <p className="text-xs text-green-600 mt-1">-0.8s this week</p>
              </div>
              <Clock className="w-8 h-8 text-green-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-200/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Topics Mastered</p>
                <p className="text-2xl font-bold text-foreground mt-1">4 / 6</p>
                <p className="text-xs text-green-600 mt-1">67% complete</p>
              </div>
              <Brain className="w-8 h-8 text-purple-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500/10 to-orange-600/5 border-orange-200/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Study Streak</p>
                <p className="text-2xl font-bold text-foreground mt-1">12 days</p>
                <p className="text-xs text-green-600 mt-1">Keep going!</p>
              </div>
              <TrendingUp className="w-8 h-8 text-orange-500 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Progression Chart */}
        <Card className="bg-card border-border shadow-md">
          <CardHeader>
            <CardTitle>Weekly Progression</CardTitle>
            <CardDescription>Accuracy, Speed, and Engagement trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={progressionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  cursor={{ fill: 'hsl(var(--primary)/0.1)' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="accuracy"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))' }}
                />
                <Line
                  type="monotone"
                  dataKey="speed"
                  stroke="hsl(var(--secondary))"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--secondary))' }}
                />
                <Line
                  type="monotone"
                  dataKey="engagement"
                  stroke="hsl(var(--accent))"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--accent))' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Topic Mastery */}
        <Card className="bg-card border-border shadow-md">
          <CardHeader>
            <CardTitle>Topic Mastery</CardTitle>
            <CardDescription>Your proficiency by topic</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topicData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  cursor={{ fill: 'hsl(var(--primary)/0.1)' }}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Performance by Emotion */}
        <Card className="bg-card border-border shadow-md">
          <CardHeader>
            <CardTitle>Emotional Intelligence</CardTitle>
            <CardDescription>Performance by emotional state</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={emotionPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="emotion" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  cursor={{ fill: 'hsl(var(--primary)/0.1)' }}
                />
                <Legend />
                <Bar dataKey="correct" stackId="a" fill="hsl(var(--primary))" />
                <Bar dataKey="incorrect" stackId="a" fill="hsl(var(--destructive))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Skills Radar */}
        <Card className="bg-card border-border shadow-md">
          <CardHeader>
            <CardTitle>Skills Overview</CardTitle>
            <CardDescription>Your skill proficiency radar</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={skillsData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="skill" stroke="hsl(var(--muted-foreground))" />
                <PolarRadiusAxis stroke="hsl(var(--muted-foreground))" />
                <Radar name="Proficiency" dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.5} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Time Investment Card */}
      <Card className="bg-card border-border shadow-md">
        <CardHeader>
          <CardTitle>Time Investment</CardTitle>
          <CardDescription>How you spent your learning time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Practice', value: 50 },
                      { name: 'Learning', value: 30 },
                      { name: 'Review', value: 20 },
                    ]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {COLORS.map((color, index) => (
                      <Cell key={`cell-${index}`} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="md:col-span-2 space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-foreground">Practice Sessions</span>
                  <span className="text-lg font-bold text-primary">15h 30m</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '50%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-foreground">Learning Resources</span>
                  <span className="text-lg font-bold text-secondary">9h 18m</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-secondary h-2 rounded-full" style={{ width: '30%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-foreground">Review Sessions</span>
                  <span className="text-lg font-bold text-accent">6h 12m</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: '20%' }} />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
