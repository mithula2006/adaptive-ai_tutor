/**
 * Content Engine - Question Bank with 3 difficulty levels
 */

export type DifficultyLevel = 'easy' | 'medium' | 'hard'

export interface Question {
  id: string
  topic: string
  difficulty: DifficultyLevel
  text: string
  options: string[]
  correctAnswer: number
  explanation: string
  hint: string
}

// Sample question bank for mathematics
const QUESTIONS: Question[] = [
  // EASY - Basic Arithmetic
  {
    id: 'q1_easy',
    topic: 'Addition',
    difficulty: 'easy',
    text: 'What is 5 + 3?',
    options: ['6', '8', '9', '10'],
    correctAnswer: 1,
    explanation: '5 + 3 = 8. You add the two numbers together.',
    hint: 'Count on your fingers: 5... 6, 7, 8',
  },
  {
    id: 'q2_easy',
    topic: 'Subtraction',
    difficulty: 'easy',
    text: 'What is 10 - 4?',
    options: ['5', '6', '7', '8'],
    correctAnswer: 1,
    explanation: '10 - 4 = 6. You subtract the second number from the first.',
    hint: 'Start at 10 and go back 4 steps: 9, 8, 7, 6',
  },
  {
    id: 'q3_easy',
    topic: 'Multiplication',
    difficulty: 'easy',
    text: 'What is 3 × 4?',
    options: ['10', '12', '14', '16'],
    correctAnswer: 1,
    explanation: '3 × 4 = 12. Think of it as 3 groups of 4.',
    hint: 'Count by fours: 4, 8, 12',
  },
  {
    id: 'q4_easy',
    topic: 'Division',
    difficulty: 'easy',
    text: 'What is 12 ÷ 3?',
    options: ['2', '3', '4', '5'],
    correctAnswer: 2,
    explanation: '12 ÷ 3 = 4. Division is splitting into equal groups.',
    hint: 'How many groups of 3 are in 12? 3, 6, 9, 12 - that is 4 groups.',
  },
  {
    id: 'q5_easy',
    topic: 'Fractions',
    difficulty: 'easy',
    text: 'What is 1/2 of 8?',
    options: ['2', '3', '4', '5'],
    correctAnswer: 2,
    explanation: '1/2 of 8 = 4. Half of 8 is 4.',
    hint: 'Split 8 into two equal parts.',
  },

  // MEDIUM - Intermediate Concepts
  {
    id: 'q6_med',
    topic: 'Order of Operations',
    difficulty: 'medium',
    text: 'What is 2 + 3 × 4?',
    options: ['14', '20', '12', '16'],
    correctAnswer: 2,
    explanation: '2 + 3 × 4 = 2 + 12 = 14. Multiplication comes before addition.',
    hint: 'Remember PEMDAS: Parentheses, Exponents, Multiplication/Division, Addition/Subtraction',
  },
  {
    id: 'q7_med',
    topic: 'Decimals',
    difficulty: 'medium',
    text: 'What is 2.5 + 1.75?',
    options: ['3.25', '4.00', '4.25', '4.50'],
    correctAnswer: 2,
    explanation: '2.5 + 1.75 = 4.25. Add the decimals like regular addition.',
    hint: 'Align the decimal points: 2.50 + 1.75 = 4.25',
  },
  {
    id: 'q8_med',
    topic: 'Percentages',
    difficulty: 'medium',
    text: 'What is 25% of 80?',
    options: ['15', '20', '25', '30'],
    correctAnswer: 1,
    explanation: '25% of 80 = 0.25 × 80 = 20. 25% is one quarter.',
    hint: 'Divide by 4: 80 ÷ 4 = 20',
  },
  {
    id: 'q9_med',
    topic: 'Algebra',
    difficulty: 'medium',
    text: 'Solve: x + 5 = 12',
    options: ['x = 5', 'x = 7', 'x = 12', 'x = 17'],
    correctAnswer: 1,
    explanation: 'x + 5 = 12, so x = 12 - 5 = 7. Subtract 5 from both sides.',
    hint: 'To isolate x, subtract 5 from both sides.',
  },
  {
    id: 'q10_med',
    topic: 'Geometry',
    difficulty: 'medium',
    text: 'What is the area of a rectangle with length 6 and width 4?',
    options: ['10', '20', '24', '32'],
    correctAnswer: 2,
    explanation: 'Area = length × width = 6 × 4 = 24 square units.',
    hint: 'Area of rectangle = length × width',
  },

  // HARD - Advanced Concepts
  {
    id: 'q11_hard',
    topic: 'Quadratic Equations',
    difficulty: 'hard',
    text: 'Solve: x² + 5x + 6 = 0',
    options: ['x = -2 or x = -3', 'x = 2 or x = 3', 'x = 1 or x = 6', 'x = -1 or x = -6'],
    correctAnswer: 0,
    explanation: '(x + 2)(x + 3) = 0, so x = -2 or x = -3. Factor and solve.',
    hint: 'Factor: what two numbers multiply to 6 and add to 5?',
  },
  {
    id: 'q12_hard',
    topic: 'Systems of Equations',
    difficulty: 'hard',
    text: 'Solve: 2x + y = 5 and x - y = 1',
    options: ['x = 2, y = 1', 'x = 2, y = 3', 'x = 1, y = 3', 'x = 3, y = 1'],
    correctAnswer: 0,
    explanation: 'Add equations: 3x = 6, so x = 2. Then y = 1. Verify: 2(2) + 1 = 5 ✓',
    hint: 'Add the two equations to eliminate y.',
  },
  {
    id: 'q13_hard',
    topic: 'Trigonometry',
    difficulty: 'hard',
    text: 'What is sin(90°)?',
    options: ['0', '0.5', '1', 'undefined'],
    correctAnswer: 2,
    explanation: 'sin(90°) = 1. The sine of a right angle is always 1.',
    hint: 'Remember key angles: sin(0°)=0, sin(30°)=0.5, sin(90°)=1',
  },
  {
    id: 'q14_hard',
    topic: 'Logarithms',
    difficulty: 'hard',
    text: 'What is log₂(8)?',
    options: ['2', '3', '4', '8'],
    correctAnswer: 1,
    explanation: 'log₂(8) = 3 because 2³ = 8. The logarithm asks "what power?"',
    hint: 'What power of 2 gives 8? 2¹=2, 2²=4, 2³=8',
  },
  {
    id: 'q15_hard',
    topic: 'Calculus',
    difficulty: 'hard',
    text: 'What is the derivative of f(x) = x²?',
    options: ['x', '2x', 'x³', '1'],
    correctAnswer: 1,
    explanation: 'The derivative of x² is 2x. Use the power rule: d/dx(xⁿ) = nxⁿ⁻¹',
    hint: 'Power rule: multiply by the exponent, reduce the exponent by 1',
  },
]

/**
 * Get a random question of specified difficulty
 */
export function getRandomQuestion(difficulty: DifficultyLevel): Question {
  const filtered = QUESTIONS.filter((q) => q.difficulty === difficulty)
  if (filtered.length === 0) return QUESTIONS[0]
  return filtered[Math.floor(Math.random() * filtered.length)]
}

/**
 * Get a question by ID
 */
export function getQuestionById(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id)
}

/**
 * Get all questions
 */
export function getAllQuestions(): Question[] {
  return QUESTIONS
}

/**
 * Get questions by difficulty
 */
export function getQuestionsByDifficulty(difficulty: DifficultyLevel): Question[] {
  return QUESTIONS.filter((q) => q.difficulty === difficulty)
}

/**
 * Get questions by topic
 */
export function getQuestionsByTopic(topic: string): Question[] {
  return QUESTIONS.filter((q) => q.topic === topic)
}

/**
 * Suggest next difficulty based on performance
 */
export function suggestNextDifficulty(currentDifficulty: DifficultyLevel, correctRate: number): DifficultyLevel {
  if (correctRate >= 0.8) {
    if (currentDifficulty === 'easy') return 'medium'
    if (currentDifficulty === 'medium') return 'hard'
    return 'hard'
  }

  if (correctRate <= 0.4) {
    if (currentDifficulty === 'hard') return 'medium'
    if (currentDifficulty === 'medium') return 'easy'
    return 'easy'
  }

  return currentDifficulty
}

export default {
  getRandomQuestion,
  getQuestionById,
  getAllQuestions,
  getQuestionsByDifficulty,
  getQuestionsByTopic,
  suggestNextDifficulty,
}
