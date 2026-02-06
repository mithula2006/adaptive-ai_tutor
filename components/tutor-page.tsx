'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { QuestionDisplay } from './question-display'
import { RLDashboard } from './rl-dashboard'
import { DemoModeSelector } from './demo-mode-selector'
import { SessionSummary } from './session-summary'
import { ModuleIntegrationPanel } from './module-integration-panel'

import RLTutorAgent, { StudentState, Interaction, detectEmotion, assessKnowledgeLevel } from '@/lib/rl-engine'
import TutoringSessionManager from '@/lib/session-manager'
import { getRandomQuestion, suggestNextDifficulty } from '@/lib/question-bank'
import { authService } from '@/lib/auth'
import { backendService, type PipelineResult } from '@/lib/backend-service'
import type { Question, DifficultyLevel } from '@/lib/question-bank'

export type DemoMode = 'normal' | 'struggling' | 'bored'

interface TutorPageState {
  currentQuestion: Question | null
  showHint: boolean
  showExplanation: boolean
  answered: boolean
  loading: boolean
  sessionEnded: boolean
  demoMode: DemoMode
}

export function TutorPage() {
  // RL Engine and Session Management
  const agent = useMemo(() => new RLTutorAgent(), [])
  const sessionManager = useMemo(() => new TutoringSessionManager(), [])

  const sessionId = useMemo(() => `session-${Date.now()}`, [])

  // State Management
  const [state, setState] = useState<TutorPageState>({
    currentQuestion: null,
    showHint: false,
    showExplanation: false,
    answered: false,
    loading: true,
    sessionEnded: false,
    demoMode: 'normal',
  })

  const [studentState, setStudentState] = useState<StudentState>({
    knowledgeLevel: 'Medium',
    emotionState: 'Focused',
  })

  const [currentDifficulty, setCurrentDifficulty] = useState<DifficultyLevel>('easy')
  const [rewardHistory, setRewardHistory] = useState<number[]>([])
  const [performanceHistory, setPerformanceHistory] = useState<number[]>([])
  const [backendLoading, setBackendLoading] = useState<boolean>(false)
  const [backendResult, setBackendResult] = useState<PipelineResult | null>(null)

  // Initialize session
  useEffect(() => {
    try {
      const session = sessionManager.createSession(sessionId)
      setStudentState(session.studentState || { knowledgeLevel: 'Medium', emotionState: 'Focused' })
      loadNextQuestion()
    } catch (error) {
      console.error('Failed to initialize session:', error)
      setState((prev) => ({ ...prev, loading: false }))
    }
  }, [sessionId])

  // Load next question
  const loadNextQuestion = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true }))

    // Simulate network delay
    setTimeout(() => {
      const nextQuestion = getRandomQuestion(currentDifficulty)
      setState((prev) => ({
        ...prev,
        currentQuestion: nextQuestion,
        showHint: false,
        showExplanation: false,
        answered: false,
        loading: false,
      }))
    }, 300)
  }, [currentDifficulty])

  // Handle answer submission
  const handleAnswer = useCallback(
    async (selectedIndex: number, responseTime: number) => {
      if (!state.currentQuestion) return

      const correct = selectedIndex === state.currentQuestion.correctAnswer

      // Simulate demo modes
      let simulatedResponseTime = responseTime
      let simulatedCorrect = correct

      if (state.demoMode === 'struggling') {
        // Struggling learner: slower, less accurate
        simulatedResponseTime = Math.min(responseTime * 1.5, 15000)
        simulatedCorrect = correct && Math.random() > 0.4 // 60% accuracy
      } else if (state.demoMode === 'bored') {
        // Bored learner: very fast, random
        simulatedResponseTime = Math.random() * 2000
        simulatedCorrect = Math.random() > 0.5 // Random performance
      }

      // Record interaction
      const interaction: Interaction = {
        responseTime: simulatedResponseTime,
        correct: simulatedCorrect,
        attempts: 1,
        timestamp: Date.now(),
      }

      // Get current state before updating
      const currentSession = sessionManager.getSession(sessionId)!

      // Select RL action
      const action = agent.selectAction(currentSession.studentState)

      // Simulate reward and reasoning
      let reward = 0
      let reasoning = ''

      if (simulatedCorrect) {
        reward = 10 + (simulatedResponseTime < 5000 ? 5 : 0)
        reasoning = `Good job! You answered correctly ${simulatedResponseTime < 5000 ? 'quickly' : 'and gave it thought'}.`
      } else {
        reward = -5
        reasoning = `The correct answer was "${state.currentQuestion.options[state.currentQuestion.correctAnswer]}". Don't worry, this helps me understand what you need to learn!`
      }

      // Record interaction
      const { updatedState, updatedMetrics } = sessionManager.recordInteraction(sessionId, interaction, 1)

      // Record to user's performance tracking
      const currentUser = authService.getCurrentUser()
      if (currentUser && state.currentQuestion) {
        authService.recordAttempt({
          userId: currentUser.id,
          questionId: state.currentQuestion.id,
          topicId: state.currentQuestion.topic,
          correct: simulatedCorrect,
          responseTime: simulatedResponseTime,
          timestamp: new Date(),
          difficulty: (state.currentQuestion.difficulty.charAt(0).toUpperCase() + state.currentQuestion.difficulty.slice(1)) as 'Easy' | 'Medium' | 'Hard',
        })
      }

      // Call Module 2 & 3: Emotion Detection and Adaptive Decision via Python backend
      setBackendLoading(true)
      try {
        const pipelineResult = await backendService.runFullPipeline({
          response_time_ms: Math.round(simulatedResponseTime),
          accuracy: simulatedCorrect ? 100 : 0,
          hint_usage: state.showHint ? 1 : 0,  // Send actual hint usage
          skip_count: 0,
          attempt_count: 1,
          time_since_activity_ms: 0,
          question_id: state.currentQuestion?.id,
          user_id: currentUser?.id,
        })

        setBackendResult(pipelineResult)
        console.log('[v0] Backend Pipeline Result:', pipelineResult)
      } catch (error) {
        console.error('[v0] Error calling backend pipeline:', error)
      } finally {
        setBackendLoading(false)
      }

      // Update RL with reasoning
      const reasoningMap: Record<string, string> = {
        easier_question: 'You seem to need some confidence building. Let me give you an easier question.',
        harder_question: 'You are mastering this! Time for a bigger challenge.',
        give_hint: 'Let me guide you with a hint this time.',
        show_explanation: 'Understanding the concept is important. Here is the explanation.',
        motivational_feedback: 'Keep up the great work! You are doing well.',
        repeat_concept: 'Let me help reinforce this concept.',
      }

      const actionReasoning = reasoningMap[action] || ''
      sessionManager.updateRLDecision(sessionId, action, reward, actionReasoning)

      // Update rewards and performance
      setRewardHistory((prev) => [...prev, reward])
      setPerformanceHistory((prev) => [...prev, simulatedCorrect ? 1 : -1])

      // Update student state
      setStudentState(updatedState)

      // Suggest next difficulty
      const nextDifficulty = suggestNextDifficulty(currentDifficulty, updatedMetrics.correctRate)
      setCurrentDifficulty(nextDifficulty)

      // Show explanation and prepare next
      setState((prev) => ({ ...prev, showExplanation: true, answered: true }))

      // Auto-load next after delay
      setTimeout(() => {
        if (updatedMetrics.totalQuestions >= 10) {
          // End session after 10 questions
          setState((prev) => ({ ...prev, sessionEnded: true }))
        } else {
          loadNextQuestion()
        }
      }, 2500)
    },
    [state.currentQuestion, state.demoMode, currentDifficulty, sessionId, loadNextQuestion, agent, sessionManager, state.showHint],
  )

  // Handle hint
  const handleHint = useCallback(() => {
    setState((prev) => ({ ...prev, showHint: true }))
    sessionManager.recordInteraction(sessionId, {
      responseTime: 2000,
      correct: false,
      attempts: 1,
      timestamp: Date.now(),
    }, 1)
  }, [sessionId, sessionManager])

  // Handle skip
  const handleSkip = useCallback(async () => {
    sessionManager.recordSkipped(sessionId)

    // Call backend to report skip (This helps detect Bored/Frustrated)
    setBackendLoading(true)
    try {
      const currentUser = authService.getCurrentUser()
      const pipelineResult = await backendService.runFullPipeline({
        response_time_ms: 3000, // Nominal time for skip
        accuracy: 0,
        hint_usage: state.showHint ? 1 : 0,
        skip_count: 1, // Explicit skip
        attempt_count: 1,
        time_since_activity_ms: 0,
        question_id: state.currentQuestion?.id,
        user_id: currentUser?.id,
      })
      setBackendResult(pipelineResult)
    } catch (e) {
      console.error("Error reporting skip:", e)
    } finally {
      setBackendLoading(false)
      loadNextQuestion()
    }
  }, [sessionId, sessionManager, loadNextQuestion, state.showHint, state.currentQuestion])

  // Handle demo mode change
  const handleDemoModeChange = (mode: DemoMode) => {
    setState((prev) => ({ ...prev, demoMode: mode }))
  }

  // Handle session reset
  const handleReset = () => {
    sessionManager.resetSession(sessionId)
    setRewardHistory([])
    setPerformanceHistory([])
    setCurrentDifficulty('easy')
    setStudentState({ knowledgeLevel: 'Medium', emotionState: 'Focused' })
    setState((prev) => ({ ...prev, sessionEnded: false }))
    loadNextQuestion()
  }

  const currentSession = sessionManager.getSession(sessionId)

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 text-balance">
            🎯 Adaptive AI Tutor
          </h1>
          <p className="text-muted-foreground text-lg">
            Reinforcement Learning-powered personalized learning with emotion detection
          </p>
        </div>

        {/* Demo Mode Selector */}
        <div className="mb-6">
          <DemoModeSelector demoMode={state.demoMode} onModeChange={handleDemoModeChange} />
        </div>

        {/* Main Content */}
        {state.sessionEnded && currentSession ? (
          <SessionSummary session={currentSession} onReset={handleReset} />
        ) : (
          <Tabs defaultValue="tutor" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-card border border-border">
              <TabsTrigger value="tutor" className="text-base">
                Learning Interface
              </TabsTrigger>
              <TabsTrigger value="dashboard" className="text-base">
                RL Dashboard
              </TabsTrigger>
            </TabsList>

            <TabsContent value="tutor" className="space-y-6">
              {/* Question */}
              {state.currentQuestion && (
                <QuestionDisplay
                  question={state.currentQuestion}
                  onAnswer={handleAnswer}
                  onSkip={handleSkip}
                  onHint={handleHint}
                  difficulty={currentDifficulty}
                  showHint={state.showHint}
                  showExplanation={state.showExplanation}
                  disabled={state.loading}
                />
              )}

              {/* Module Integration Panel - Shows real Module 2 & 3 results */}
              {backendResult && (
                <ModuleIntegrationPanel
                  emotion={backendResult.emotion_detection}
                  decision={backendResult.adaptive_decision}
                  loading={backendLoading}
                  interactionMetrics={{
                    responseTime: (backendResult.emotion_detection.model_info?.response_time_ms as number) || 0,
                    accuracy: (backendResult.emotion_detection.model_info?.accuracy as number) || 0,
                    hintUsage: (backendResult.emotion_detection.model_info?.hint_usage as number) || 0,
                    skipCount: (backendResult.emotion_detection.model_info?.skip_count as number) || 0,
                    attemptCount: (backendResult.emotion_detection.model_info?.attempt_count as number) || 0,
                  }}
                />
              )}

              {/* Quick Info */}
              {currentSession && (
                <Card className="bg-card border-border">
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Knowledge</p>
                        <Badge className="bg-primary/20 text-primary">{studentState.knowledgeLevel}</Badge>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Emotion</p>
                        <Badge className="bg-secondary/20 text-secondary">{studentState.emotionState}</Badge>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Accuracy</p>
                        <Badge className="bg-accent/20 text-accent">
                          {(currentSession.metrics.correctRate * 100).toFixed(0)}%
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Questions</p>
                        <Badge className="bg-muted text-muted-foreground">{currentSession.metrics.totalQuestions}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="dashboard">
              {currentSession && (
                <RLDashboard
                  studentState={studentState}
                  metrics={currentSession.metrics}
                  lastAction={currentSession.lastAction}
                  decisionReasoning={currentSession.decisionReasoning}
                  rewardScore={currentSession.rewardScore}
                  rewardHistory={rewardHistory}
                  performanceHistory={performanceHistory}
                />
              )}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  )
}
