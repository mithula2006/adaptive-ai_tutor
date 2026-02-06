# NeuroTutor Three-Module Architecture

## System Overview Diagram

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                   USER FACING INTERFACE (React)                    ┃
┃                      Module 1: Frontend                             ┃
┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
┃                                                                    ┃
┃  ┌─────────────┐  ┌──────────────┐  ┌─────────────┐              ┃
┃  │  Login/     │  │  Question    │  │ Performance │              ┃
┃  │  Signup     │→ │  Display &   │→ │  Analytics  │              ┃
┃  │             │  │  Interaction │  │             │              ┃
┃  └─────────────┘  └──────┬───────┘  └─────────────┘              ┃
┃                          │                                        ┃
┃  [User Data Storage]     │ [Interaction Data]                    ┃
┃  - Email                 │ - Response time                       ┃
┃  - Performance metrics   │ - Correctness                         ┃
┃  - Learning history      │ - Hints used                          ┃
┃                          │ - Skips                               ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
                           │
                    HTTP POST Request
                    (Interaction Data)
                           │
        ┌──────────────────┴──────────────────┐
        │                                     │
        ▼                                     ▼
┌───────────────────────────────────────────────────────────────┐
│         FastAPI Integration Server (Backend)                  │
│         Port: 8000                                            │
│         Role: Orchestrate Module 2 & 3                       │
│                                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ /api/detect-emotion      → Module 2                 │   │
│  │ /api/adaptive-decision   → Module 3                 │   │
│  │ /api/full-pipeline       → Module 2 + Module 3      │   │
│  │ /api/update-rl           → Update Q-table           │   │
│  │ /health                  → Health check             │   │
│  └─────────────────────────────────────────────────────┘   │
└──────┬─────────────────────────────────┬──────────────────┘
       │                                 │
       │                                 │
       ▼                                 ▼
┌──────────────────────────┐    ┌──────────────────────────┐
│  Module 2:               │    │  Module 3:               │
│  EMOTION DETECTION       │    │  ADAPTIVE RL             │
│                          │    │                          │
│  Algorithm:              │    │  Algorithm:              │
│  Random Forest ML Model  │    │  Q-Learning RL           │
│                          │    │                          │
│  Language: Python        │    │  Language: Python        │
│  Library: Scikit-learn   │    │  Computation: NumPy      │
│                          │    │                          │
│  ┌────────────────────┐  │    │  ┌────────────────────┐  │
│  │ Input Features:    │  │    │  │ Input States:      │  │
│  │ - Response time    │  │    │  │ - Knowledge level  │  │
│  │ - Accuracy %       │  │    │  │ - Emotional state  │  │
│  │ - Hint usage       │  │    │  │                    │  │
│  │ - Skip count       │  │    │  │ 12 Total States:   │  │
│  │ - Attempts         │  │    │  │ 3 Know × 4 Emotions│  │
│  │ - Time since activity│  │    │  └────────────────────┘  │
│  └────────────────────┘  │    │                          │
│                          │    │  ┌────────────────────┐  │
│  ┌────────────────────┐  │    │  │ Output Actions:    │  │
│  │ Output (Emotions): │  │    │  │ - SHOW_HINT        │  │
│  │ - Engaged (92%)    │  │    │  │ - REDUCE_DIFFICULTY│  │
│  │ - Confused (5%)    │  │    │  │ - ENCOURAGE        │  │
│  │ - Frustrated (2%)  │  │    │  │ - NORMAL           │  │
│  │ - Bored (1%)       │  │    │  │ - INCREASE_DIFF    │  │
│  │                    │  │    │  │ - SHOW_EXPLANATION │  │
│  │ + Confidence score │  │    │  │                    │  │
│  │ + Reasoning text   │  │    │  │ Q-table:           │  │
│  │ + Probabilities    │  │    │  │ [12 states × 6 actions]│
│  └────────────────────┘  │    │  └────────────────────┘  │
└──────────────┬───────────┘    └──────────────┬───────────┘
               │                               │
               │          Emotion             │
               │        (Engaged with          │
               │        92% confidence)        │
               │                               │
               │                          Decision
               │                         (ENCOURAGE)
               │                               │
               └───────────────┬───────────────┘
                              │
                       HTTP Response
                       (Adaptive Feedback)
                              │
                              ▼
┌──────────────────────────────────────────────────────────────┐
│            Frontend Receives Decision                        │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ Action: ENCOURAGE                                      │ │
│  │ Description: "You're doing great! Keep it up!"        │ │
│  │ Next Question: Same difficulty (learner is engaged)   │ │
│  │ Feedback: Show motivational message                   │ │
│  └────────────────────────────────────────────────────────┘ │
└────────────────┬───────────────────────────────────────────┘
                 │
                 ▼
        User sees adaptive
        feedback and next
        question adjusted
        for their state
```

## Detailed Module Interactions

### Module 1 → Module 2 Flow
```
Frontend (React)
       │
       │ 1. User answers question
       ├─→ Capture metrics:
       │   • Response time: 3500ms
       │   • Correct: true (accuracy=100%)
       │   • Hints used: 0
       │   • Skips: 0
       │
       │ 2. Send to backend
       ├─→ POST /api/detect-emotion
       │   {
       │     "response_time_ms": 3500,
       │     "accuracy": 100,
       │     "hint_usage": 0,
       │     ...
       │   }
       │
       ▼
Backend → Module 2 (Emotion Detection)
       │
       │ 3. Feature extraction
       ├─→ [3500, 100, 0, 0, 1, 0]
       │
       │ 4. Random Forest prediction
       ├─→ 92% confidence: Engaged
       │
       │ 5. Explanation generation
       ├─→ "Quick response time (3500ms) | High accuracy (100%) | Minimal hints needed"
       │
       ▼
Response sent to Module 3
```

### Module 2 → Module 3 Flow
```
Module 2 Output (Emotion)
       │
       │ Emotion: Engaged
       │ Confidence: 92%
       │
       ├─→ Sent to Module 3
       │   along with
       │   Knowledge Level: Intermediate
       │
       ▼
Module 3 (Adaptive RL)
       │
       │ 6. Construct state
       ├─→ State Index = (Knowledge: 1) * 4 + (Emotion: 0) = 4
       │
       │ 7. Look up Q-values
       ├─→ Q[4, :] = [0.3, 0.2, 0.4, 0.8, 0.6, 0.3]
       │              [HINT, REDUCE, ENCOUR, NORMAL, INCREASE, EXPLAIN]
       │
       │ 8. Argmax selection
       ├─→ Best action: NORMAL (Q=0.8)
       │   (Engaged intermediate learner continues at same level)
       │
       │ 9. Return decision
       └─→ {
           "action": "NORMAL",
           "action_description": "Here's the next question.",
           "q_values": [0.3, 0.2, 0.4, 0.8, 0.6, 0.3]
         }

       ▼
Response sent back to Frontend
```

### Frontend Implementation of Feedback
```
Frontend receives:
{
  "action": "NORMAL",
  "action_description": "Here's the next question."
}

Frontend implements:
1. Display message: "Here's the next question."
2. Keep difficulty: Same as current
3. Show next question from question bank
4. Continue session

Different actions would:
- SHOW_HINT: Display hint for current question
- REDUCE_DIFFICULTY: Select easier question from bank
- INCREASE_DIFFICULTY: Select harder question from bank
- ENCOURAGE: Show motivational message before next question
- SHOW_EXPLANATION: Display concept explanation
```

## Data Structures

### Module 1: Interaction Data
```typescript
interface InteractionData {
  response_time_ms: number      // 0-15000
  accuracy: number              // 0-100 (%)
  hint_usage: number            // 0+
  skip_count: number            // 0+
  attempt_count: number         // 1+
  time_since_activity_ms: number // 0-6000+
  question_id?: string
  user_id?: string
}
```

### Module 2: Emotion Detection Output
```json
{
  "emotion": "Engaged",
  "confidence": 0.92,
  "reasoning": "Quick response time | High accuracy | Minimal hints",
  "probabilities": {
    "Engaged": 0.92,
    "Confused": 0.05,
    "Frustrated": 0.02,
    "Bored": 0.01
  },
  "model_info": {
    "model_type": "Random Forest",
    "trained": true
  }
}
```

### Module 3: RL Decision Output
```json
{
  "action": "NORMAL",
  "action_description": "Here's the next question.",
  "state": {
    "knowledge_level": "Intermediate",
    "emotion": "Engaged"
  },
  "q_values": [0.3, 0.2, 0.4, 0.8, 0.6, 0.3],
  "model_info": {
    "model_type": "Q-Learning",
    "num_states": 12,
    "num_actions": 6
  }
}
```

## State Space Visualization

### Module 3 Q-Table Structure
```
                    ACTIONS (6)
                 0      1      2      3      4      5
        (HINT) (RED)  (ENC)  (NOR)  (INC)  (EXP)
        
BEGINNER+ENGAGED  0.7   0.2    0.3    0.4    0.8*   0.2
BEGINNER+CONFUSED 0.8*  0.3    0.4    0.3    0.2    0.7
BEGINNER+FRUST.   0.9*  0.8*   0.7    0.2    0.1    0.6
BEGINNER+BORED    0.6   0.7*   0.8*   0.4    0.3    0.4

INTER+ENGAGED     0.3   0.2    0.4    0.8*   0.6    0.3
INTER+CONFUSED    0.7*  0.3    0.4    0.3    0.2    0.7
INTER+FRUST.      0.9*  0.8*   0.7    0.2    0.1    0.6
INTER+BORED       0.6   0.7*   0.8*   0.4    0.3    0.4

ADVANCED+ENGAGED  0.2   0.1    0.3    0.8*   0.5    0.2
ADVANCED+CONFUSED 0.7*  0.3    0.4    0.3    0.2    0.7
ADVANCED+FRUST.   0.8*  0.6    0.7    0.2    0.1    0.8*
ADVANCED+BORED    0.5   0.6*   0.7*   0.4    0.3    0.4

* = Recommended action (highest Q-value)
```

## Learning Loop

```
┌─────────────────────────────────────────────────────────────┐
│                    CONTINUOUS LEARNING LOOP                 │
└─────────────────────────────────────────────────────────────┘

1. USER INTERACTION
   User: Answers question in 4000ms, correct = true
   ↓

2. MODULE 2 EMOTION DETECTION
   Input: response_time=4000ms, accuracy=100%, ...
   Output: "Confused" (84% confidence)
   Reasoning: "Moderate response time with high accuracy suggests learner is thinking carefully"
   ↓

3. MODULE 3 ADAPTIVE DECISION
   State: Intermediate + Confused
   Q-values: [0.7, 0.3, 0.4, 0.3, 0.2, 0.7]
   Decision: SHOW_HINT (argmax = 0.7)
   ↓

4. FRONTEND IMPLEMENTS DECISION
   - Shows hint for current question
   - Waits for user response
   ↓

5. USER RESPONDS TO ADAPTED FEEDBACK
   User: Uses hint and selects answer (3000ms, correct)
   ↓

6. REWARD CALCULATION
   - Correct answer: +1.0
   - Fast response: +0.2
   - Emotion-based bonus (Confused): +0.2
   Total reward: +1.4
   ↓

7. Q-TABLE UPDATE
   Q[state][SHOW_HINT] ← Q[state][SHOW_HINT] + 
                         α × (reward + γ × max(Q[next_state]) - Q[state][SHOW_HINT])
   
   Old Q-value: 0.7
   New Q-value: 0.75 (increased because reward was positive)
   ↓

8. IMPROVED STRATEGY
   Next similar situation: System more likely to recommend SHOW_HINT
   ↓

9. CYCLE CONTINUES
   System gets smarter with each learner interaction
   Each user's learning behavior shapes the system
```

## Performance Characteristics

### Time Complexity
```
Module 2 (Emotion Detection):
- Feature extraction: O(1) - 6 features
- Model prediction: O(log n) - Tree-based
- Total: ~5ms per prediction

Module 3 (RL Decision):
- State lookup: O(1) - Direct table access
- Argmax: O(6) - 6 actions
- Total: ~1ms per decision

Full Pipeline: ~10-20ms (including HTTP overhead)
```

### Space Complexity
```
Module 2 Model:
- Random Forest: O(log n × d × t)
  n = 20 samples (training)
  d = 6 features
  t = 100 trees
  ≈ 50MB memory

Module 3 Q-table:
- Q[12][6] = 72 values
- Storage: ~1KB
- ≈ <1MB with utilities

Total Backend: ~50MB
```

## Integration Points

### For Frontend Developers
```typescript
import { backendService } from '@/lib/backend-service'

// Call full pipeline
const result = await backendService.runFullPipeline({
  response_time_ms: 4000,
  accuracy: 90,
  ...
})

// Access results
console.log(result.emotion_detection.emotion)  // "Engaged"
console.log(result.adaptive_decision.action)   // "INCREASE_DIFFICULTY"
```

### For Backend Developers
```python
from fastapi import FastAPI
from emotion_detection import emotion_model
from adaptive_rl import rl_decision_maker

# Use Module 2
emotion, result = emotion_model.predict_emotion(interaction_data)

# Use Module 3
action, decision = rl_decision_maker.decide_action(knowledge_level, emotion)

# Update learning
rl_decision_maker.update_q_value(...)
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│               PRODUCTION DEPLOYMENT                     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Frontend (Module 1)          Backend (Modules 2 & 3)  │
│  ├─ Vercel / AWS S3           ├─ Heroku / AWS / GCP  │
│  ├─ CDN: CloudFlare           ├─ Docker container     │
│  └─ SPA Bundle (~500KB)       └─ Python ASGI server   │
│                                                         │
│  API Communication:                                    │
│  HTTPS POST /api/full-pipeline                        │
│  Rate limit: 100 req/sec per user                     │
│  Timeout: 5 seconds                                   │
│                                                         │
│  Database (optional):                                 │
│  - PostgreSQL for user data                           │
│  - Redis for session cache                            │
│  - MongoDB for learning history                       │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

This architecture ensures:
- High availability
- Low latency
- Scalability
- Continuous learning
