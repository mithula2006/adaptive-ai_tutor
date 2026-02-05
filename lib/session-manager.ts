/**
 * Session Manager - Tracks student interactions and learning progress
 */

import { StudentState, Interaction, EmotionState, KnowledgeLevel, detectEmotion, assessKnowledgeLevel } from './rl-engine'
import type { DifficultyLevel } from './question-bank'

export interface SessionMetrics {
  totalQuestions: number
  correctAnswers: number
  wrongAnswers: number
  skippedQuestions: number
  totalTime: number // in milliseconds
  avgResponseTime: number
  totalAttempts: number
  correctRate: number
}

export interface SessionState {
  sessionId: string
  studentState: StudentState
  interactions: Interaction[]
  metrics: SessionMetrics
  currentDifficulty: DifficultyLevel
  rewardScore: number
  lastAction: string
  decisionReasoning: string
}

/**
 * Manages a tutoring session
 */
export class TutoringSessionManager {
  private sessions: Map<string, SessionState> = new Map()
  private sessionInteractions: Map<string, Interaction[]> = new Map()

  /**
   * Create a new tutoring session
   */
  createSession(sessionId: string): SessionState {
    const session: SessionState = {
      sessionId,
      studentState: {
        knowledgeLevel: 'Medium',
        emotionState: 'Focused',
      },
      interactions: [],
      metrics: {
        totalQuestions: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        skippedQuestions: 0,
        totalTime: 0,
        avgResponseTime: 0,
        totalAttempts: 0,
        correctRate: 0.5,
      },
      currentDifficulty: 'easy',
      rewardScore: 0,
      lastAction: 'none',
      decisionReasoning: '',
    }

    this.sessions.set(sessionId, session)
    this.sessionInteractions.set(sessionId, [])
    return session
  }

  /**
   * Record an interaction
   */
  recordInteraction(
    sessionId: string,
    interaction: Interaction,
    attempts: number,
  ): { updatedMetrics: SessionMetrics; updatedState: StudentState } {
    const session = this.sessions.get(sessionId)
    if (!session) throw new Error(`Session ${sessionId} not found`)

    // Add interaction to session
    session.interactions.push(interaction)
    this.sessionInteractions.get(sessionId)?.push(interaction)

    // Update metrics
    if (interaction.correct) {
      session.metrics.correctAnswers++
    } else {
      session.metrics.wrongAnswers++
    }

    session.metrics.totalQuestions++
    session.metrics.totalAttempts += attempts
    session.metrics.totalTime += interaction.responseTime

    // Calculate averages
    session.metrics.avgResponseTime = session.metrics.totalTime / session.metrics.totalQuestions
    session.metrics.correctRate =
      session.metrics.correctAnswers / (session.metrics.correctAnswers + session.metrics.wrongAnswers)

    // Update student state based on metrics
    const newEmotion = detectEmotion({
      avgResponseTime: session.metrics.avgResponseTime,
      wrongAttempts: session.metrics.wrongAnswers,
      skipped: session.metrics.skippedQuestions,
      totalQuestions: session.metrics.totalQuestions,
      correctRate: session.metrics.correctRate,
    })

    const newKnowledge = assessKnowledgeLevel(session.metrics.correctRate)

    session.studentState = {
      knowledgeLevel: newKnowledge,
      emotionState: newEmotion,
    }

    // Update session
    this.sessions.set(sessionId, session)

    return {
      updatedMetrics: session.metrics,
      updatedState: session.studentState,
    }
  }

  /**
   * Record a skipped question
   */
  recordSkipped(sessionId: string): void {
    const session = this.sessions.get(sessionId)
    if (!session) throw new Error(`Session ${sessionId} not found`)

    session.metrics.skippedQuestions++
    session.metrics.totalQuestions++
  }

  /**
   * Update RL action and reward
   */
  updateRLDecision(sessionId: string, action: string, reward: number, reasoning: string): void {
    const session = this.sessions.get(sessionId)
    if (!session) throw new Error(`Session ${sessionId} not found`)

    session.lastAction = action
    session.rewardScore += reward
    session.decisionReasoning = reasoning
  }

  /**
   * Update current difficulty
   */
  updateDifficulty(sessionId: string, difficulty: DifficultyLevel): void {
    const session = this.sessions.get(sessionId)
    if (!session) throw new Error(`Session ${sessionId} not found`)

    session.currentDifficulty = difficulty
  }

  /**
   * Get session state
   */
  getSession(sessionId: string): SessionState | undefined {
    return this.sessions.get(sessionId)
  }

  /**
   * Get session metrics
   */
  getSessionMetrics(sessionId: string): SessionMetrics | undefined {
    return this.sessions.get(sessionId)?.metrics
  }

  /**
   * Get all sessions (for analytics)
   */
  getAllSessions(): SessionState[] {
    return Array.from(this.sessions.values())
  }

  /**
   * Get session interactions
   */
  getSessionInteractions(sessionId: string): Interaction[] {
    return this.sessionInteractions.get(sessionId) ?? []
  }

  /**
   * Reset session
   */
  resetSession(sessionId: string): SessionState {
    this.sessions.delete(sessionId)
    this.sessionInteractions.delete(sessionId)
    return this.createSession(sessionId)
  }

  /**
   * Generate session summary
   */
  generateSummary(sessionId: string): string {
    const session = this.sessions.get(sessionId)
    if (!session) return 'Session not found'

    const { metrics, studentState } = session
    return `
Session Summary:
- Total Questions: ${metrics.totalQuestions}
- Correct Answers: ${metrics.correctAnswers}
- Success Rate: ${(metrics.correctRate * 100).toFixed(1)}%
- Average Response Time: ${metrics.avgResponseTime.toFixed(0)}ms
- Total Attempts: ${metrics.totalAttempts}
- Student Level: ${studentState.knowledgeLevel}
- Detected Emotion: ${studentState.emotionState}
- Cumulative Reward: ${session.rewardScore}
    `.trim()
  }
}

export default TutoringSessionManager
