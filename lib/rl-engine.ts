/**
 * Reinforcement Learning Engine for Adaptive Tutoring
 * Implements Q-Learning to select optimal teaching actions based on student state
 */

export type KnowledgeLevel = 'Low' | 'Medium' | 'High'
export type EmotionState = 'Focused' | 'Frustrated' | 'Bored'
export type TeachingAction =
  | 'easier_question'
  | 'harder_question'
  | 'give_hint'
  | 'show_explanation'
  | 'motivational_feedback'
  | 'repeat_concept'

export interface StudentState {
  knowledgeLevel: KnowledgeLevel
  emotionState: EmotionState
}

export interface Interaction {
  responseTime: number // milliseconds
  correct: boolean
  attempts: number
  timestamp: number
}

export interface QTableEntry {
  state: string
  action: TeachingAction
  qValue: number
}

/**
 * Emotion Detection based on interaction metrics
 */
export function detectEmotion(metrics: {
  avgResponseTime: number
  wrongAttempts: number
  skipped: number
  totalQuestions: number
  correctRate: number
}): EmotionState {
  // Frustrated: Many wrong attempts + long response time
  if (metrics.wrongAttempts > 3 && metrics.avgResponseTime > 10000) {
    return 'Frustrated'
  }

  // Bored: Very fast responses + high skip rate
  if (metrics.avgResponseTime < 2000 && metrics.skipped > metrics.totalQuestions * 0.3) {
    return 'Bored'
  }

  // Default: Focused
  return 'Focused'
}

/**
 * Determine knowledge level based on accuracy
 */
export function assessKnowledgeLevel(correctRate: number): KnowledgeLevel {
  if (correctRate >= 0.8) return 'High'
  if (correctRate >= 0.5) return 'Medium'
  return 'Low'
}

/**
 * Q-Learning based RL Agent for selecting teaching actions
 */
export class RLTutorAgent {
  private qTable: Map<string, number> = new Map()
  private learningRate: number = 0.1
  private discountFactor: number = 0.95
  private explorationRate: number = 0.1
  private actions: TeachingAction[] = [
    'easier_question',
    'harder_question',
    'give_hint',
    'show_explanation',
    'motivational_feedback',
    'repeat_concept',
  ]

  constructor() {
    this.initializeQTable()
  }

  /**
   * Initialize Q-table with all state-action pairs
   */
  private initializeQTable(): void {
    const knowledgeLevels: KnowledgeLevel[] = ['Low', 'Medium', 'High']
    const emotionStates: EmotionState[] = ['Focused', 'Frustrated', 'Bored']

    for (const knowledge of knowledgeLevels) {
      for (const emotion of emotionStates) {
        for (const action of this.actions) {
          const key = this.getStateActionKey(knowledge, emotion, action)
          this.qTable.set(key, Math.random() * 0.1) // Small random initialization
        }
      }
    }
  }

  /**
   * Get Q-value for a state-action pair
   */
  private getQValue(knowledge: KnowledgeLevel, emotion: EmotionState, action: TeachingAction): number {
    const key = this.getStateActionKey(knowledge, emotion, action)
    return this.qTable.get(key) ?? 0
  }

  /**
   * Set Q-value for a state-action pair
   */
  private setQValue(knowledge: KnowledgeLevel, emotion: EmotionState, action: TeachingAction, value: number): void {
    const key = this.getStateActionKey(knowledge, emotion, action)
    this.qTable.set(key, value)
  }

  /**
   * Get unique key for state-action pair
   */
  private getStateActionKey(knowledge: KnowledgeLevel, emotion: EmotionState, action: TeachingAction): string {
    return `${knowledge}-${emotion}-${action}`
  }

  /**
   * Select best action using epsilon-greedy strategy
   */
  selectAction(state: StudentState): TeachingAction {
    // Exploration vs Exploitation
    if (Math.random() < this.explorationRate) {
      return this.actions[Math.floor(Math.random() * this.actions.length)]
    }

    // Exploitation: select action with highest Q-value
    let bestAction = this.actions[0]
    let bestQValue = this.getQValue(state.knowledgeLevel, state.emotionState, bestAction)

    for (const action of this.actions) {
      const qValue = this.getQValue(state.knowledgeLevel, state.emotionState, action)
      if (qValue > bestQValue) {
        bestQValue = qValue
        bestAction = action
      }
    }

    return bestAction
  }

  /**
   * Calculate reward based on student performance
   */
  private calculateReward(correct: boolean, responseTime: number, emotionState: EmotionState): number {
    let reward = 0

    // Base reward for correct answer
    if (correct) {
      reward += 10
    } else {
      reward -= 5
    }

    // Bonus for fast response
    if (responseTime < 5000 && correct) {
      reward += 5
    }

    // Penalty for frustration
    if (emotionState === 'Frustrated') {
      reward -= 5
    }

    // Bonus for overcoming boredom
    if (emotionState === 'Focused') {
      reward += 5
    }

    return reward
  }

  /**
   * Update Q-table based on observed reward
   */
  updateQValue(
    currentState: StudentState,
    action: TeachingAction,
    reward: number,
    nextState: StudentState,
  ): void {
    const currentQ = this.getQValue(currentState.knowledgeLevel, currentState.emotionState, action)

    // Find max Q-value for next state
    let maxNextQ = -Infinity
    for (const nextAction of this.actions) {
      const nextQ = this.getQValue(nextState.knowledgeLevel, nextState.emotionState, nextAction)
      if (nextQ > maxNextQ) {
        maxNextQ = nextQ
      }
    }

    // Q-learning update formula
    const newQ = currentQ + this.learningRate * (reward + this.discountFactor * maxNextQ - currentQ)

    this.setQValue(currentState.knowledgeLevel, currentState.emotionState, action, newQ)
  }

  /**
   * Process interaction and update policy
   */
  processInteraction(
    currentState: StudentState,
    action: TeachingAction,
    interaction: Interaction,
    nextState: StudentState,
  ): void {
    const reward = this.calculateReward(interaction.correct, interaction.responseTime, currentState.emotionState)
    this.updateQValue(currentState, action, reward, nextState)
  }

  /**
   * Get all Q-values for debugging/visualization
   */
  getQTable(): Map<string, number> {
    return new Map(this.qTable)
  }

  /**
   * Get policy: best action for each state
   */
  getPolicy(): Map<string, TeachingAction> {
    const policy = new Map<string, TeachingAction>()
    const knowledgeLevels: KnowledgeLevel[] = ['Low', 'Medium', 'High']
    const emotionStates: EmotionState[] = ['Focused', 'Frustrated', 'Bored']

    for (const knowledge of knowledgeLevels) {
      for (const emotion of emotionStates) {
        const state: StudentState = { knowledgeLevel: knowledge, emotionState: emotion }
        const action = this.selectAction(state)
        const key = `${knowledge}-${emotion}`
        policy.set(key, action)
      }
    }

    return policy
  }
}

export default RLTutorAgent
