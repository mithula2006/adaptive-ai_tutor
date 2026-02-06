'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Question } from '@/lib/question-bank'

interface QuestionDisplayProps {
  question: Question
  onAnswer: (selectedIndex: number, responseTime: number) => void
  onSkip: () => void
  onHint: () => void
  difficulty: string
  showHint: boolean
  showExplanation: boolean
  disabled: boolean
}

export function QuestionDisplay({
  question,
  onAnswer,
  onSkip,
  onHint,
  difficulty,
  showHint,
  showExplanation,
  disabled,
}: QuestionDisplayProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [startTime, setStartTime] = useState(Date.now())
  const [answered, setAnswered] = useState(false)

  const difficultyColor = {
    easy: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    hard: 'bg-red-100 text-red-800',
  }

  const handleSelectOption = (index: number) => {
    if (!answered && !disabled) {
      setSelectedOption(index)
    }
  }

  const handleSubmitAnswer = () => {
    if (selectedOption !== null) {
      const responseTime = Date.now() - startTime
      onAnswer(selectedOption, responseTime)
      setAnswered(true)
    }
  }

  useEffect(() => {
    setSelectedOption(null)
    setAnswered(false)
    setStartTime(Date.now()) // Reset timer for new question
  }, [question.id])

  return (
    <Card className="w-full bg-card border-border shadow-lg">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl text-foreground">{question.topic}</CardTitle>
            <CardDescription className="text-base mt-2">{question.text}</CardDescription>
          </div>
          <Badge className={`${difficultyColor[question.difficulty]} text-sm px-3 py-1`}>
            {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        {/* Options */}
        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelectOption(index)}
              disabled={answered || disabled}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${selectedOption === index
                  ? 'border-primary bg-primary/10 text-foreground'
                  : 'border-border bg-background hover:border-primary hover:bg-primary/5'
                } ${answered && index === question.correctAnswer ? 'border-green-500 bg-green-50' : ''} ${answered && index === selectedOption && index !== question.correctAnswer
                  ? 'border-red-500 bg-red-50'
                  : ''
                } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <span className="font-semibold text-lg">{String.fromCharCode(65 + index)}.</span> {option}
            </button>
          ))}
        </div>

        {/* Hint */}
        {showHint && (
          <Card className="mb-4 bg-blue-50 border-blue-200">
            <CardContent className="pt-4">
              <p className="text-sm text-blue-900">
                <span className="font-semibold">💡 Hint:</span> {question.hint}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Explanation */}
        {showExplanation && answered && (
          <Card
            className={`mb-4 ${selectedOption === question.correctAnswer ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
              }`}
          >
            <CardContent className="pt-4">
              <p className="text-sm font-semibold mb-2">
                {selectedOption === question.correctAnswer ? '✓ Correct!' : '✗ Incorrect'}
              </p>
              <p className="text-sm">{question.explanation}</p>
            </CardContent>
          </Card>
        )}

        {/* Controls */}
        <div className="flex gap-3 flex-wrap">
          {!answered ? (
            <>
              <Button
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null || disabled}
                className="bg-primary hover:bg-primary/90 text-primary-foreground flex-1"
              >
                Submit Answer
              </Button>
              <Button onClick={onHint} variant="outline" className="border-border text-foreground hover:bg-secondary/10 bg-transparent">
                Get Hint
              </Button>
              <Button onClick={onSkip} variant="outline" className="border-border text-foreground hover:bg-secondary/10 bg-transparent">
                Skip
              </Button>
            </>
          ) : (
            <Button disabled className="flex-1">
              Answered
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
