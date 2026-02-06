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

// Comprehensive question bank with complex multi-level questions
const QUESTIONS: Question[] = [
  // EASY - Foundation concepts
  {
    id: 'q1_easy',
    topic: 'Algebra Basics',
    difficulty: 'easy',
    text: 'If x + 5 = 12, what is the value of x?',
    options: ['5', '7', '12', '17'],
    correctAnswer: 1,
    explanation: 'x + 5 = 12 means x = 12 - 5 = 7. We isolate x by subtracting 5 from both sides.',
    hint: 'What number plus 5 equals 12?',
  },
  {
    id: 'q2_easy',
    topic: 'Geometry',
    difficulty: 'easy',
    text: 'What is the area of a rectangle with length 6 and width 4?',
    options: ['10', '20', '24', '32'],
    correctAnswer: 2,
    explanation: 'Area = length × width = 6 × 4 = 24 square units.',
    hint: 'Area of rectangle = length × width',
  },
  {
    id: 'q3_easy',
    topic: 'Percentages',
    difficulty: 'easy',
    text: 'What is 25% of 80?',
    options: ['15', '20', '25', '30'],
    correctAnswer: 1,
    explanation: '25% of 80 = (25/100) × 80 = 0.25 × 80 = 20.',
    hint: '25% is the same as 1/4. Find 1/4 of 80.',
  },
  {
    id: 'q4_easy',
    topic: 'Statistics',
    difficulty: 'easy',
    text: 'What is the mean (average) of 4, 6, 8, 10?',
    options: ['6', '7', '8', '9'],
    correctAnswer: 2,
    explanation: 'Mean = (4 + 6 + 8 + 10) / 4 = 28 / 4 = 7.',
    hint: 'Add all numbers and divide by how many numbers there are.',
  },
  {
    id: 'q5_easy',
    topic: 'Exponents',
    difficulty: 'easy',
    text: 'What is 2^3 (2 to the power of 3)?',
    options: ['5', '6', '8', '9'],
    correctAnswer: 2,
    explanation: '2^3 = 2 × 2 × 2 = 8. You multiply the base by itself 3 times.',
    hint: 'Multiply 2 by itself 3 times.',
  },

  // MEDIUM - Intermediate Concepts
  {
    id: 'q6_med',
    topic: 'Linear Equations',
    difficulty: 'medium',
    text: 'Solve: 3x + 7 = 22',
    options: ['x = 3', 'x = 5', 'x = 7', 'x = 9'],
    correctAnswer: 1,
    explanation: '3x + 7 = 22 → 3x = 15 → x = 5. Subtract 7 then divide by 3.',
    hint: 'First subtract 7 from both sides, then divide by 3.',
  },
  {
    id: 'q7_med',
    topic: 'Polynomials',
    difficulty: 'medium',
    text: 'Simplify: (x + 3)(x + 2)',
    options: ['x² + 5x + 6', 'x² + 6x + 5', 'x² + 3x + 6', 'x² + 5x + 5'],
    correctAnswer: 0,
    explanation: '(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6. Use FOIL method.',
    hint: 'FOIL: First, Outer, Inner, Last. Then combine like terms.',
  },
  {
    id: 'q8_med',
    topic: 'Inequalities',
    difficulty: 'medium',
    text: 'Solve: 2x - 3 > 5',
    options: ['x > 4', 'x > 3', 'x < 4', 'x = 4'],
    correctAnswer: 0,
    explanation: '2x - 3 > 5 → 2x > 8 → x > 4. Add 3, then divide by 2.',
    hint: 'Add 3 to both sides, then divide by 2.',
  },
  {
    id: 'q9_med',
    topic: 'Exponential Functions',
    difficulty: 'medium',
    text: 'If 2^x = 16, what is x?',
    options: ['2', '3', '4', '5'],
    correctAnswer: 2,
    explanation: '2^x = 16 → 2^x = 2^4 → x = 4. (2^4 = 16)',
    hint: 'Express 16 as a power of 2.',
  },
  {
    id: 'q10_med',
    topic: 'Function Evaluation',
    difficulty: 'medium',
    text: 'If f(x) = 2x² - 3x + 1, what is f(2)?',
    options: ['3', '5', 'T', '9'],
    correctAnswer: 1,
    explanation: 'f(2) = 2(2)² - 3(2) + 1 = 8 - 6 + 1 = 3. Substitute x = 2.',
    hint: 'Substitute 2 for every x, then calculate.',
  },

  // HARD - Advanced Concepts
  {
    id: 'q11_hard',
    topic: 'Quadratic Equations',
    difficulty: 'hard',
    text: 'Using the quadratic formula, solve: 2x² - 5x + 3 = 0',
    options: ['x = 1 or x = 1.5', 'x = -1 or x = -1.5', 'x = 2 or x = 3', 'x = -2 or x = -3'],
    correctAnswer: 0,
    explanation: 'Using x = (5 ± √(25-24))/4 = (5 ± 1)/4. So x = 1.5 or x = 1.',
    hint: 'Use the quadratic formula: x = (-b ± √(b²-4ac)) / 2a',
  },
  {
    id: 'q12_hard',
    topic: 'Systems of Equations',
    difficulty: 'hard',
    text: 'Solve: 3x + 2y = 8 and x - 2y = 0',
    options: ['x = 2, y = 1', 'x = 1, y = 2.5', 'x = 4, y = -2', 'x = 2, y = 2'],
    correctAnswer: 0,
    explanation: 'Add equations: 4x = 8 → x = 2. Substitute: 2 - 2y = 0 → y = 1.',
    hint: 'Add the equations to eliminate y, solve for x, then back-substitute.',
  },
  {
    id: 'q13_hard',
    topic: 'Trigonometry',
    difficulty: 'hard',
    text: 'In a right triangle, if sin(θ) = 3/5, what is cos(θ)?',
    options: ['4/5', '3/5', '5/3', '5/4'],
    correctAnswer: 0,
    explanation: 'If sin(θ) = 3/5, then opposite = 3 and hypotenuse = 5. By Pythagorean theorem, adjacent = 4. So cos(θ) = 4/5.',
    hint: 'Use the Pythagorean identity: sin²(θ) + cos²(θ) = 1',
  },
  {
    id: 'q14_hard',
    topic: 'Logarithms',
    difficulty: 'hard',
    text: 'Solve: log₂(x) + log₂(4) = 5',
    options: ['x = 4', 'x = 8', 'x = 16', 'x = 32'],
    correctAnswer: 1,
    explanation: 'log₂(x) + log₂(4) = 5 → log₂(4x) = 5 → 4x = 32 → x = 8.',
    hint: 'Use the property: log(a) + log(b) = log(ab)',
  },
  {
    id: 'q15_hard',
    topic: 'Calculus',
    difficulty: 'hard',
    text: 'Find the integral of f(x) = 3x² + 2x',
    options: ['x³ + x² + C', '3x + 2 + C', '6x + 2 + C', 'x³ + x + C'],
    correctAnswer: 0,
    explanation: '∫(3x² + 2x)dx = x³ + x² + C. Use power rule: ∫xⁿdx = (xⁿ⁺¹)/(n+1) + C',
    hint: 'Apply the power rule for integration to each term.',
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
