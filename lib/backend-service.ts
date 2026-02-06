// Backend service for communicating with Python ML/RL modules
// Module 2: Emotion Detection
// Module 3: Adaptive RL Decision

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'

export interface InteractionData {
  response_time_ms: number
  accuracy: number
  hint_usage: number
  skip_count: number
  attempt_count: number
  time_since_activity_ms: number
  question_id?: string
  user_id?: string
}

export interface EmotionDetectionResult {
  emotion: string
  confidence: number
  reasoning: string
  probabilities: Record<string, number>
  model_info: Record<string, unknown>
}

export interface AdaptiveDecisionResult {
  action: string
  action_description: string
  state: Record<string, string>
  q_values: number[]
  model_info: Record<string, unknown>
}

export interface PipelineResult {
  emotion_detection: EmotionDetectionResult
  adaptive_decision: AdaptiveDecisionResult
  pipeline_status: string
}

class BackendService {
  private baseUrl: string

  constructor() {
    this.baseUrl = BACKEND_URL
  }

  /**
   * Module 2: Detect learner emotion from interaction data
   */
  async detectEmotion(interactionData: InteractionData): Promise<EmotionDetectionResult> {
    try {
      const response = await fetch(`${this.baseUrl}/api/detect-emotion`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interaction_data: interactionData }),
      })

      if (!response.ok) {
        throw new Error(`Emotion detection failed: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error detecting emotion:', error)
      // Return default if service unavailable
      return {
        emotion: 'Engaged',
        confidence: 0,
        reasoning: 'Backend service unavailable',
        probabilities: {},
        model_info: {},
      }
    }
  }

  /**
   * Module 3: Get adaptive teaching decision based on learner state
   */
  async getAdaptiveDecision(
    knowledge_level: string,
    emotion: string,
    current_accuracy?: number,
    previous_accuracy?: number
  ): Promise<AdaptiveDecisionResult> {
    try {
      const response = await fetch(`${this.baseUrl}/api/adaptive-decision`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          knowledge_level,
          emotion,
          current_accuracy,
          previous_accuracy,
        }),
      })

      if (!response.ok) {
        throw new Error(`Adaptive decision failed: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error getting adaptive decision:', error)
      // Return default if service unavailable
      return {
        action: 'NORMAL',
        action_description: 'Backend service unavailable',
        state: { knowledge_level, emotion },
        q_values: [],
        model_info: {},
      }
    }
  }

  /**
   * Full pipeline: Emotion Detection → Adaptive Decision
   */
  async runFullPipeline(interactionData: InteractionData): Promise<PipelineResult> {
    try {
      const response = await fetch(`${this.baseUrl}/api/full-pipeline`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(interactionData),
      })

      if (!response.ok) {
        throw new Error(`Full pipeline failed: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error running full pipeline:', error)
      throw error
    }
  }

  /**
   * Update RL policy based on learning outcome
   */
  async updateRLPolicy(
    knowledge_level: string,
    emotion: string,
    action: string,
    reward: number,
    next_knowledge_level: string,
    next_emotion: string
  ): Promise<Record<string, unknown>> {
    try {
      const response = await fetch(`${this.baseUrl}/api/update-rl`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          knowledge_level,
          emotion,
          action,
          reward,
          next_knowledge_level,
          next_emotion,
        }),
      })

      if (!response.ok) {
        throw new Error(`RL update failed: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error updating RL:', error)
      return { status: 'error', message: 'Failed to update RL policy' }
    }
  }

  /**
   * Get strategy analysis
   */
  async getStrategyAnalysis(): Promise<Record<string, unknown>> {
    try {
      const response = await fetch(`${this.baseUrl}/api/strategy-analysis`)

      if (!response.ok) {
        throw new Error(`Strategy analysis failed: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error getting strategy analysis:', error)
      return { status: 'error', strategy_analysis: {} }
    }
  }

  /**
   * Get model information
   */
  async getModelInfo(): Promise<Record<string, unknown>> {
    try {
      const response = await fetch(`${this.baseUrl}/api/model-info`)

      if (!response.ok) {
        throw new Error(`Model info failed: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error getting model info:', error)
      return { status: 'error' }
    }
  }

  /**
   * Health check
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/health`)
      return response.ok
    } catch (error) {
      console.error('Backend health check failed:', error)
      return false
    }
  }
}

export const backendService = new BackendService()
