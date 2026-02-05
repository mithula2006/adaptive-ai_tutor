// Initialize demo data for testing
import { authService, type QuestionAttempt } from './auth'

export function initializeDemoData() {
  // Check if demo user already exists
  const existingUser = authService.login('demo@example.com', 'demo123')
  if (existingUser) {
    return
  }

  // Create demo user
  const demoUser = authService.register('demo@example.com', 'demo123', 'Demo User')
  if (!demoUser) {
    return
  }

  // Initialize performance data
  authService.initializePerformance(demoUser.id)

  // Create sample question attempts
  const topics = ['Algebra', 'Geometry', 'Calculus', 'Statistics', 'Trigonometry']
  const sampleAttempts: QuestionAttempt[] = []

  // Generate 30 sample attempts across topics
  for (let i = 0; i < 30; i++) {
    const topicId = topics[i % topics.length]
    const isCorrect = Math.random() > 0.3 // 70% correct rate
    const responseTime = Math.random() * 30000 + 5000 // 5-35 seconds

    sampleAttempts.push({
      userId: demoUser.id,
      questionId: `q-${i + 1}`,
      topicId,
      correct: isCorrect,
      responseTime,
      timestamp: new Date(Date.now() - (30 - i) * 3600000), // Spread over last 30 hours
      difficulty: i % 3 === 0 ? 'Hard' : i % 2 === 0 ? 'Medium' : 'Easy',
    })
  }

  // Record all attempts
  sampleAttempts.forEach((attempt) => {
    authService.recordAttempt(attempt)
  })

  // Update session count
  const perf = authService.getUserPerformance(demoUser.id)
  if (perf) {
    perf.sessionCount = 5
    const performances = JSON.parse(localStorage.getItem('neurotutor_performance') || '{}')
    performances[demoUser.id] = perf
    localStorage.setItem('neurotutor_performance', JSON.stringify(performances))
  }
}
