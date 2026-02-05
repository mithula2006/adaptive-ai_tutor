'use client'

import React from "react"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BookOpen, Search, Star, Users, Zap, Lock } from 'lucide-react'

interface ContentItem {
  id: string
  topic: string
  title: string
  description: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  lessons: number
  questions: number
  students: number
  rating: number
  completed: boolean
  locked: boolean
  icon: React.ReactNode
}

export function ContentLibrary() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All')
  const [selectedTopic, setSelectedTopic] = useState<string>('All')

  const content: ContentItem[] = [
    {
      id: 'algebra-1',
      topic: 'Algebra',
      title: 'Linear Equations & Inequalities',
      description: 'Master the fundamentals of solving linear equations and inequalities with real-world applications.',
      difficulty: 'Beginner',
      lessons: 12,
      questions: 145,
      students: 3450,
      rating: 4.8,
      completed: true,
      locked: false,
      icon: <Zap className="w-5 h-5" />,
    },
    {
      id: 'algebra-2',
      topic: 'Algebra',
      title: 'Quadratic Functions',
      description: 'Deep dive into quadratic equations, parabolas, and their applications in science and engineering.',
      difficulty: 'Intermediate',
      lessons: 15,
      questions: 187,
      students: 2890,
      rating: 4.7,
      completed: false,
      locked: false,
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      id: 'geometry-1',
      topic: 'Geometry',
      title: 'Shapes & Spatial Reasoning',
      description: 'Explore the properties of geometric shapes, transformations, and spatial relationships.',
      difficulty: 'Beginner',
      lessons: 10,
      questions: 120,
      students: 4120,
      rating: 4.9,
      completed: true,
      locked: false,
      icon: <Zap className="w-5 h-5" />,
    },
    {
      id: 'geometry-2',
      topic: 'Geometry',
      title: 'Trigonometry Essentials',
      description: 'Learn trigonometric functions, identities, and their applications in solving real-world problems.',
      difficulty: 'Advanced',
      lessons: 18,
      questions: 220,
      students: 1670,
      rating: 4.6,
      completed: false,
      locked: false,
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      id: 'calculus-1',
      topic: 'Calculus',
      title: 'Introduction to Limits',
      description: 'Understand the concept of limits, continuity, and how they form the foundation of calculus.',
      difficulty: 'Intermediate',
      lessons: 14,
      questions: 165,
      students: 2340,
      rating: 4.7,
      completed: false,
      locked: false,
      icon: <Zap className="w-5 h-5" />,
    },
    {
      id: 'calculus-2',
      topic: 'Calculus',
      title: 'Derivatives & Applications',
      description: 'Master derivatives, differentiation rules, and optimization problems in mathematics and physics.',
      difficulty: 'Advanced',
      lessons: 16,
      questions: 195,
      students: 1845,
      rating: 4.8,
      completed: false,
      locked: true,
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      id: 'statistics-1',
      topic: 'Statistics',
      title: 'Data Analysis Basics',
      description: 'Learn data collection, organization, visualization, and basic statistical measures.',
      difficulty: 'Beginner',
      lessons: 11,
      questions: 130,
      students: 3670,
      rating: 4.8,
      completed: true,
      locked: false,
      icon: <Zap className="w-5 h-5" />,
    },
    {
      id: 'statistics-2',
      topic: 'Statistics',
      title: 'Probability Theory',
      description: 'Explore probability concepts, distributions, and statistical inference techniques.',
      difficulty: 'Advanced',
      lessons: 17,
      questions: 210,
      students: 1560,
      rating: 4.7,
      completed: false,
      locked: true,
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      id: 'logic-1',
      topic: 'Logic',
      title: 'Boolean Logic & Sets',
      description: 'Understand logical operators, set theory, and their applications in computer science.',
      difficulty: 'Intermediate',
      lessons: 9,
      questions: 95,
      students: 2120,
      rating: 4.9,
      completed: true,
      locked: false,
      icon: <Zap className="w-5 h-5" />,
    },
    {
      id: 'logic-2',
      topic: 'Logic',
      title: 'Mathematical Proofs',
      description: 'Master proof techniques, induction, and formal mathematical reasoning.',
      difficulty: 'Advanced',
      lessons: 13,
      questions: 155,
      students: 945,
      rating: 4.8,
      completed: false,
      locked: true,
      icon: <BookOpen className="w-5 h-5" />,
    },
  ]

  const topics = ['All', ...new Set(content.map((c) => c.topic))]

  const filteredContent = content.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTopic = selectedTopic === 'All' || item.topic === selectedTopic
    const matchesDifficulty = selectedDifficulty === 'All' || item.difficulty === selectedDifficulty
    return matchesSearch && matchesTopic && matchesDifficulty
  })

  const getDifficultyColor = (difficulty: string) => {
    const colors: Record<string, string> = {
      Beginner: 'bg-green-100 text-green-800',
      Intermediate: 'bg-blue-100 text-blue-800',
      Advanced: 'bg-purple-100 text-purple-800',
    }
    return colors[difficulty] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Content Library</h1>
        <p className="text-muted-foreground">Explore our comprehensive collection of topics and lessons</p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4 bg-card p-6 rounded-lg border border-border">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search topics, lessons..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-foreground block mb-2">Topic</label>
            <div className="flex flex-wrap gap-2">
              {topics.map((topic) => (
                <Button
                  key={topic}
                  variant={selectedTopic === topic ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedTopic(topic)}
                >
                  {topic}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-foreground block mb-2">Difficulty</label>
            <div className="flex flex-wrap gap-2">
              {['All', 'Beginner', 'Intermediate', 'Advanced'].map((difficulty) => (
                <Button
                  key={difficulty}
                  variant={selectedDifficulty === (difficulty as any) ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedDifficulty(difficulty as any)}
                >
                  {difficulty}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContent.map((item) => (
          <Card
            key={item.id}
            className={`relative overflow-hidden transition-all hover:shadow-lg ${
              item.locked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:border-primary'
            } bg-gradient-to-br from-card to-card/50 border-border`}
          >
            {item.completed && (
              <div className="absolute top-3 right-3 bg-green-500 text-white rounded-full p-1.5">
                <Star className="w-4 h-4 fill-current" />
              </div>
            )}

            {item.locked && (
              <div className="absolute top-3 right-3 bg-muted rounded-full p-1.5">
                <Lock className="w-4 h-4 text-muted-foreground" />
              </div>
            )}

            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  {item.icon}
                </div>
                <Badge className={getDifficultyColor(item.difficulty)}>{item.difficulty}</Badge>
              </div>
              <CardTitle className="text-lg">{item.title}</CardTitle>
              <CardDescription className="line-clamp-2">{item.description}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Stats */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Lessons</span>
                  <span className="font-semibold">{item.lessons}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Questions</span>
                  <span className="font-semibold">{item.questions}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Students</span>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="font-semibold">{item.students.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span className="font-semibold text-foreground">{item.rating}</span>
                <span className="text-sm text-muted-foreground">/ 5.0</span>
              </div>

              {/* Progress Bar */}
              {item.completed && (
                <div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '100%' }} />
                  </div>
                  <p className="text-xs text-green-600 mt-2 font-semibold">Completed</p>
                </div>
              )}

              {/* Action Button */}
              <Button className="w-full" disabled={item.locked} variant={item.locked ? 'outline' : 'default'}>
                {item.completed ? 'Review' : item.locked ? 'Locked' : 'Start Learning'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredContent.length === 0 && (
        <Card className="bg-card border-border">
          <CardContent className="pt-12 text-center">
            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">No content found matching your filters</p>
          </CardContent>
        </Card>
      )}

      {/* Stats Footer */}
      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
        <CardContent className="pt-6">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-sm text-muted-foreground">Total Topics</p>
              <p className="text-2xl font-bold text-primary mt-1">{new Set(content.map((c) => c.topic)).size}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Lessons</p>
              <p className="text-2xl font-bold text-primary mt-1">{content.reduce((sum, c) => sum + c.lessons, 0)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Questions</p>
              <p className="text-2xl font-bold text-primary mt-1">{content.reduce((sum, c) => sum + c.questions, 0).toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
