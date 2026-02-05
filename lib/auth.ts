// User authentication and data storage
export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
  avatar?: string
}

export interface UserPerformance {
  userId: string
  totalQuestionsAttempted: number
  correctAnswers: number
  totalTimeSpent: number // in milliseconds
  sessionCount: number
  averageResponseTime: number
  topicsProgress: Record<string, TopicProgress>
  createdAt: Date
  lastUpdated: Date
}

export interface TopicProgress {
  topicId: string
  topicName: string
  questionsAttempted: number
  correctAnswers: number
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced'
  lastPracticed: Date
}

export interface QuestionAttempt {
  userId: string
  questionId: string
  topicId: string
  correct: boolean
  responseTime: number // in milliseconds
  timestamp: Date
  difficulty: 'Easy' | 'Medium' | 'Hard'
}

// Store users in localStorage (for demo)
const USERS_STORAGE_KEY = 'neurotutor_users'
const CURRENT_USER_STORAGE_KEY = 'neurotutor_current_user'
const USER_PERFORMANCE_STORAGE_KEY = 'neurotutor_performance'
const QUESTION_ATTEMPTS_STORAGE_KEY = 'neurotutor_attempts'

export const authService = {
  // User Registration
  register: (email: string, password: string, name: string): User | null => {
    const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '{}')

    if (users[email]) {
      return null // User already exists
    }

    const newUser: User = {
      id: Math.random().toString(36).substring(2, 11),
      email,
      name,
      createdAt: new Date(),
    }

    users[email] = {
      ...newUser,
      password: password, // In production, hash this
    }

    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
    return newUser
  },

  // User Login
  login: (email: string, password: string): User | null => {
    const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '{}')
    const user = users[email]

    if (!user || user.password !== password) {
      return null
    }

    const loggedInUser: User = {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: new Date(user.createdAt),
    }

    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(loggedInUser))
    return loggedInUser
  },

  // Get current user
  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem(CURRENT_USER_STORAGE_KEY)
    return userStr ? JSON.parse(userStr) : null
  },

  // Logout
  logout: () => {
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY)
  },

  // Get user performance
  getUserPerformance: (userId: string): UserPerformance | null => {
    const performances = JSON.parse(localStorage.getItem(USER_PERFORMANCE_STORAGE_KEY) || '{}')
    return performances[userId] || null
  },

  // Initialize user performance on first login
  initializePerformance: (userId: string) => {
    const performances = JSON.parse(localStorage.getItem(USER_PERFORMANCE_STORAGE_KEY) || '{}')

    if (!performances[userId]) {
      performances[userId] = {
        userId,
        totalQuestionsAttempted: 0,
        correctAnswers: 0,
        totalTimeSpent: 0,
        sessionCount: 0,
        averageResponseTime: 0,
        topicsProgress: {},
        createdAt: new Date(),
        lastUpdated: new Date(),
      }

      localStorage.setItem(USER_PERFORMANCE_STORAGE_KEY, JSON.stringify(performances))
    }
  },

  // Record question attempt
  recordAttempt: (attempt: QuestionAttempt) => {
    const attempts = JSON.parse(localStorage.getItem(QUESTION_ATTEMPTS_STORAGE_KEY) || '[]')
    attempts.push(attempt)
    localStorage.setItem(QUESTION_ATTEMPTS_STORAGE_KEY, JSON.stringify(attempts))

    // Update user performance
    const performances = JSON.parse(localStorage.getItem(USER_PERFORMANCE_STORAGE_KEY) || '{}')
    const perf = performances[attempt.userId]

    if (perf) {
      perf.totalQuestionsAttempted += 1
      if (attempt.correct) {
        perf.correctAnswers += 1
      }
      perf.totalTimeSpent += attempt.responseTime
      perf.averageResponseTime = perf.totalTimeSpent / perf.totalQuestionsAttempted

      // Update topic progress
      if (!perf.topicsProgress[attempt.topicId]) {
        perf.topicsProgress[attempt.topicId] = {
          topicId: attempt.topicId,
          topicName: attempt.topicId,
          questionsAttempted: 0,
          correctAnswers: 0,
          skillLevel: 'Beginner',
          lastPracticed: new Date(),
        }
      }

      const topic = perf.topicsProgress[attempt.topicId]
      topic.questionsAttempted += 1
      if (attempt.correct) {
        topic.correctAnswers += 1
      }
      topic.lastPracticed = new Date()

      // Update skill level based on accuracy
      const accuracy = topic.correctAnswers / topic.questionsAttempted
      if (accuracy >= 0.8) {
        topic.skillLevel = 'Advanced'
      } else if (accuracy >= 0.6) {
        topic.skillLevel = 'Intermediate'
      } else {
        topic.skillLevel = 'Beginner'
      }

      perf.lastUpdated = new Date()
      performances[attempt.userId] = perf

      localStorage.setItem(USER_PERFORMANCE_STORAGE_KEY, JSON.stringify(performances))
    }
  },

  // Get user attempts
  getUserAttempts: (userId: string): QuestionAttempt[] => {
    const attempts = JSON.parse(localStorage.getItem(QUESTION_ATTEMPTS_STORAGE_KEY) || '[]')
    return attempts.filter((a: QuestionAttempt) => a.userId === userId)
  },

  // Get all users for leaderboard
  getAllUsersPerformance: (): UserPerformance[] => {
    const performances = JSON.parse(localStorage.getItem(USER_PERFORMANCE_STORAGE_KEY) || '{}')
    return Object.values(performances) as UserPerformance[]
  },
}
