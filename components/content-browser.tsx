'use client'

import { useState, useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { getAllQuestions, getQuestionsByDifficulty, getQuestionsByTopic } from '@/lib/question-bank'
import type { DifficultyLevel, Question } from '@/lib/question-bank'

interface ContentBrowserProps {
  onSelectQuestion?: (question: Question) => void
}

export function ContentBrowser({ onSelectQuestion }: ContentBrowserProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'all'>('all')

  const allQuestions = useMemo(() => getAllQuestions(), [])

  const topics = useMemo(() => {
    const uniqueTopics = new Set(allQuestions.map((q) => q.topic))
    return Array.from(uniqueTopics).sort()
  }, [allQuestions])

  const filteredQuestions = useMemo(() => {
    let filtered = allQuestions

    if (selectedDifficulty !== 'all') {
      filtered = getQuestionsByDifficulty(selectedDifficulty)
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (q) =>
          q.text.toLowerCase().includes(term) ||
          q.topic.toLowerCase().includes(term) ||
          q.options.some((opt) => opt.toLowerCase().includes(term)),
      )
    }

    return filtered
  }, [selectedDifficulty, searchTerm, allQuestions])

  const difficultyCounts = useMemo(() => {
    return {
      easy: getQuestionsByDifficulty('easy').length,
      medium: getQuestionsByDifficulty('medium').length,
      hard: getQuestionsByDifficulty('hard').length,
    }
  }, [])

  const difficultyColors: Record<DifficultyLevel, string> = {
    easy: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    hard: 'bg-red-100 text-red-800',
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-2xl text-foreground">Content Library</CardTitle>
          <CardDescription>Browse and explore all available learning questions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {(['easy', 'medium', 'hard'] as const).map((level) => (
              <div key={level} className="p-4 bg-background rounded-lg border border-border text-center">
                <p className="text-2xl font-bold text-foreground mb-1">{difficultyCounts[level]}</p>
                <p className="text-sm text-muted-foreground capitalize">{level} Questions</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Search & Filter</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Search Questions</label>
            <Input
              placeholder="Search by topic, keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-background border-border text-foreground"
            />
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-3 block">Filter by Difficulty</label>
            <div className="flex gap-2 flex-wrap">
              {(['all', 'easy', 'medium', 'hard'] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedDifficulty(level)}
                  className={`px-4 py-2 rounded-lg border-2 transition-all capitalize ${
                    selectedDifficulty === level
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border bg-background text-foreground hover:border-primary'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Topics Tabs */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Browse by Topic</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue={topics[0] ?? 'all'} className="w-full">
            <TabsList className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 bg-background border border-border rounded-lg p-1 h-auto gap-1">
              {topics.map((topic) => (
                <TabsTrigger
                  key={topic}
                  value={topic}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs md:text-sm"
                >
                  {topic}
                </TabsTrigger>
              ))}
            </TabsList>

            {topics.map((topic) => {
              const topicQuestions = getQuestionsByTopic(topic).filter((q) =>
                selectedDifficulty === 'all' ? true : q.difficulty === selectedDifficulty,
              )

              return (
                <TabsContent key={topic} value={topic} className="space-y-4 mt-4">
                  {topicQuestions.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">No questions found for this topic.</p>
                  ) : (
                    <div className="space-y-3">
                      {topicQuestions.map((question) => (
                        <Card key={question.id} className="bg-background border-border hover:border-primary transition-colors">
                          <CardContent className="pt-6">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <p className="font-semibold text-foreground mb-2">{question.text}</p>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <Badge className={`${difficultyColors[question.difficulty]} text-xs`}>
                                    {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
                                  </Badge>
                                  <Badge variant="outline" className="text-xs">
                                    {question.topic}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground">{question.options.length} options</span>
                                </div>
                              </div>
                              {onSelectQuestion && (
                                <Button
                                  onClick={() => onSelectQuestion(question)}
                                  size="sm"
                                  className="bg-primary hover:bg-primary/90 text-primary-foreground whitespace-nowrap"
                                >
                                  Select
                                </Button>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </TabsContent>
              )
            })}
          </Tabs>
        </CardContent>
      </Card>

      {/* Statistics Card */}
      <Card className="bg-accent/10 border-accent/30 border-2">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Content Statistics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-card rounded-lg border border-border">
            <span className="text-sm text-muted-foreground">Total Questions</span>
            <span className="font-bold text-foreground">{allQuestions.length}</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-card rounded-lg border border-border">
            <span className="text-sm text-muted-foreground">Topics Covered</span>
            <span className="font-bold text-foreground">{topics.length}</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-card rounded-lg border border-border">
            <span className="text-sm text-muted-foreground">Average Questions per Topic</span>
            <span className="font-bold text-foreground">{(allQuestions.length / topics.length).toFixed(1)}</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-card rounded-lg border border-border">
            <span className="text-sm text-muted-foreground">Difficulty Distribution</span>
            <span className="font-bold text-foreground">
              {difficultyCounts.easy}/{difficultyCounts.medium}/{difficultyCounts.hard}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
