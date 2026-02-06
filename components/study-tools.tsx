'use client'

import React from "react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BookMarked, Lightbulb, SlashSquareIcon as FlashcardIcon, BarChart3, Users, Clock, Target, Zap, Volume2, FileText } from 'lucide-react'

interface StudyTool {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  category: string
  features: string[]
  color: string
  actionLabel: string
}

interface StudyToolsProps {
  onNavigate?: (page: string) => void
}

export function StudyTools({ onNavigate }: StudyToolsProps) {
  const handleToolClick = (toolId: string) => {
    console.log(`Clicked tool: ${toolId}`)

    // Simple routing logic based on tool ID
    switch (toolId) {
      case 'smart-notes':
      case 'flashcards':
      case 'study-groups':
      case 'voice-learning':
      case 'concept-map':
        // These would ideally have their own pages, but for now route to content library
        onNavigate?.('library')
        break
      case 'practice-exams':
        onNavigate?.('learn')
        break
      case 'time-manager':
      case 'performance-analytics':
        onNavigate?.('analytics')
        break
      default:
        onNavigate?.('dashboard')
    }
  }

  const tools: StudyTool[] = [
    {
      id: 'smart-notes',
      name: 'Smart Notes',
      description: 'AI-powered note-taking that automatically organizes and summarizes key concepts',
      icon: <FileText className="w-6 h-6" />,
      category: 'Learning',
      features: ['Auto-summarization', 'Concept linking', 'Search & review'],
      color: 'from-blue-500/10 to-blue-600/5',
      actionLabel: 'Open Notes',
    },
    {
      id: 'flashcards',
      name: 'Interactive Flashcards',
      description: 'Spaced repetition learning with AI-generated flashcards based on your content',
      icon: <FlashcardIcon className="w-6 h-6" />,
      category: 'Practice',
      features: ['Spaced repetition', 'Voice learning', 'Community cards'],
      color: 'from-green-500/10 to-green-600/5',
      actionLabel: 'Study Cards',
    },
    {
      id: 'practice-exams',
      name: 'Practice Exams',
      description: 'Full-length mock exams with detailed explanations and performance analytics',
      icon: <Target className="w-6 h-6" />,
      category: 'Assessment',
      features: ['Timed tests', 'Detailed feedback', 'Improvement tracking'],
      color: 'from-purple-500/10 to-purple-600/5',
      actionLabel: 'Take Exam',
    },
    {
      id: 'study-groups',
      name: 'Study Groups',
      description: 'Collaborate with peers, share notes, and learn together in real-time',
      icon: <Users className="w-6 h-6" />,
      category: 'Collaboration',
      features: ['Live sessions', 'Screen sharing', 'Group projects'],
      color: 'from-orange-500/10 to-orange-600/5',
      actionLabel: 'Join Group',
    },
    {
      id: 'voice-learning',
      name: 'Voice Learning',
      description: 'Listen to AI-narrated lessons and create audio summaries on the go',
      icon: <Volume2 className="w-6 h-6" />,
      category: 'Audio',
      features: ['Multiple languages', 'Variable speed', 'Offline access'],
      color: 'from-red-500/10 to-red-600/5',
      actionLabel: 'Play Audio',
    },
    {
      id: 'concept-map',
      name: 'Concept Mapping',
      description: 'Visualize relationships between concepts with interactive mind maps',
      icon: <Lightbulb className="w-6 h-6" />,
      category: 'Visualization',
      features: ['Auto-generation', 'Collaboration', 'Export options'],
      color: 'from-yellow-500/10 to-yellow-600/5',
      actionLabel: 'Create Map',
    },
    {
      id: 'time-manager',
      name: 'Smart Schedule',
      description: 'AI-optimized learning schedule based on your pace and available time',
      icon: <Clock className="w-6 h-6" />,
      category: 'Productivity',
      features: ['Auto-scheduling', 'Time blocking', 'Deadline tracking'],
      color: 'from-pink-500/10 to-pink-600/5',
      actionLabel: 'View Schedule',
    },
    {
      id: 'performance-analytics',
      name: 'Performance Analytics',
      description: 'Deep dive into your learning metrics with AI-powered insights and recommendations',
      icon: <BarChart3 className="w-6 h-6" />,
      category: 'Analytics',
      features: ['Weak area detection', 'Growth tracking', 'Recommendations'],
      color: 'from-indigo-500/10 to-indigo-600/5',
      actionLabel: 'View Analytics',
    },
  ]

  const categories = ['All', ...new Set(tools.map((t) => t.category))]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Study Tools & Resources</h1>
        <p className="text-muted-foreground">
          Powerful tools designed to enhance your learning experience and maximize your progress
        </p>
      </div>

      {/* Featured Tools */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Featured Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Card
              key={tool.id}
              className={`bg-gradient-to-br ${tool.color} border-border hover:shadow-lg transition-all cursor-pointer group`}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 bg-background rounded-lg flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    {tool.icon}
                  </div>
                  <Badge variant="outline">{tool.category}</Badge>
                </div>
                <CardTitle className="text-lg">{tool.name}</CardTitle>
                <CardDescription>{tool.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Features */}
                <div className="space-y-2">
                  {tool.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <Zap className="w-3 h-3 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <Button className="w-full mt-4" onClick={() => handleToolClick(tool.id)}>
                  {tool.actionLabel}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Integration Ecosystem */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-lg p-8 border border-primary/20">
        <h2 className="text-2xl font-bold text-foreground mb-6">Integrated Ecosystem</h2>
        <p className="text-muted-foreground mb-6">
          All tools work seamlessly together, creating a unified learning environment that adapts to your needs
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: BookMarked, label: 'Smart Library' },
            { icon: FlashcardIcon, label: 'Adaptive Cards' },
            { icon: BarChart3, label: 'Analytics' },
            { icon: Users, label: 'Community' },
            { icon: Volume2, label: 'Audio' },
            { icon: Clock, label: 'Scheduling' },
            { icon: Target, label: 'Goals' },
            { icon: Zap, label: 'Achievements' },
          ].map((item, index) => {
            const Icon = item.icon
            return (
              <div key={index} className="bg-card rounded-lg p-4 text-center border border-border hover:border-primary transition-colors">
                <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-sm font-semibold text-foreground">{item.label}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Quick Start Guide */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Quick Start Guide</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              step: 1,
              title: 'Select Your Topic',
              description: 'Browse the content library and choose what you want to learn',
            },
            {
              step: 2,
              title: 'Get Personalized Path',
              description: 'Our AI creates a customized learning plan for optimal progress',
            },
            {
              step: 3,
              title: 'Learn & Practice',
              description: 'Use interactive tools and practice problems to master concepts',
            },
            {
              step: 4,
              title: 'Track Progress',
              description: 'Monitor your growth with detailed analytics and insights',
            },
          ].map((item) => (
            <Card key={item.step} className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Learning Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Documentation', items: 5, color: 'from-blue-500/10' },
            { title: 'Video Tutorials', items: 23, color: 'from-red-500/10' },
            { title: 'Community Posts', items: 156, color: 'from-green-500/10' },
          ].map((resource, index) => (
            <Card key={index} className={`bg-gradient-to-br ${resource.color} to-transparent border-border`}>
              <CardContent className="pt-6">
                <p className="text-2xl font-bold text-primary mb-2">{resource.items}</p>
                <p className="font-semibold text-foreground">{resource.title}</p>
                <Button size="sm" variant="outline" className="mt-4 w-full bg-transparent">
                  Explore
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
