# NeuroTutor: Three-Module Adaptive Learning System

This project implements a complete adaptive learning platform with three integrated modules:

## Module Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  Module 1: Learner Interaction & Data Collection (Frontend)  │
│  React.js + Next.js                                         │
│  - User authentication (login/signup)                       │
│  - Lesson display and quizzes                               │
│  - Capture: answers, time taken, hints, skips              │
│  - Send interaction data to backend                         │
└──────────────────┬──────────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────────┐
│  Module 2: Emotion Detection (Python ML Service)             │
│  Scikit-learn + Random Forest Classifier                    │
│  - Features: response_time, accuracy, hint_usage, etc       │
│  - Predicts: Engaged, Confused, Frustrated, Bored          │
│  - Uses feature engineering from interaction logs           │
└──────────────────┬──────────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────────┐
│  Module 3: Adaptive Decision & Feedback (RL Service)         │
│  Python Q-Learning + FastAPI                                │
│  - States: Knowledge Level × Emotion                         │
│  - Actions: Show hint, Reduce difficulty, Encourage, etc    │
│  - Updates policy based on learning rewards                 │
│  - Sends adaptive feedback to frontend                      │
└──────────────────┬──────────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────────┐
│  Backend Server (FastAPI)                                   │
│  - Integration point for Module 2 & 3                       │
│  - REST APIs for emotion detection and adaptive decisions   │
│  - Full pipeline execution                                  │
└─────────────────────────────────────────────────────────────┘
```

## Installation & Setup

### Prerequisites
- Node.js 18+ (for Module 1)
- Python 3.8+ (for Modules 2 & 3)
- npm or yarn (for Node.js dependencies)
- pip (for Python dependencies)

### Step 1: Install Frontend Dependencies (Module 1)

```bash
cd /path/to/project
npm install
```

### Step 2: Install Backend Dependencies (Modules 2 & 3)

```bash
cd backend
pip install -r requirements.txt
```

The requirements include:
- `fastapi==0.104.1` - REST API framework
- `uvicorn==0.24.0` - ASGI server
- `scikit-learn==1.3.2` - Machine learning library
- `numpy==1.26.2` - Numerical computing
- `pydantic==2.5.0` - Data validation

## Running the Application

### Terminal 1: Start the Python Backend (Modules 2 & 3)

```bash
cd backend
python main.py
```

Or using uvicorn directly:

```bash
cd backend
uvicorn main:app --reload --port 8000
```

The backend will start at `http://localhost:8000`

#### Verify Backend Health:
```bash
curl http://localhost:8000/health
```

Expected response:
```json
{
  "status": "healthy",
  "modules": ["Emotion Detection (Module 2)", "Adaptive RL (Module 3)"],
  "emotion_model_trained": true,
  "rl_model_initialized": true
}
```

### Terminal 2: Start the Frontend (Module 1)

```bash
npm run dev
```

The frontend will start at `http://localhost:3000`

### Terminal 3 (Optional): Monitor Backend

```bash
cd backend
curl http://localhost:8000/api/model-info
```

## Backend API Endpoints

All endpoints are available at `http://localhost:8000`

### Module 2: Emotion Detection

**Endpoint:** `POST /api/detect-emotion`

Request:
```json
{
  "interaction_data": {
    "response_time_ms": 3000,
    "accuracy": 85,
    "hint_usage": 1,
    "skip_count": 0,
    "attempt_count": 1,
    "time_since_activity_ms": 0,
    "user_id": "user123"
  }
}
```

Response:
```json
{
  "emotion": "Engaged",
  "confidence": 0.92,
  "reasoning": "Quick response time (3000ms) | High accuracy (85%) | Minimal need for hints",
  "probabilities": {
    "Engaged": 0.92,
    "Confused": 0.05,
    "Frustrated": 0.02,
    "Bored": 0.01
  },
  "model_info": {...}
}
```

### Module 3: Adaptive Decision

**Endpoint:** `POST /api/adaptive-decision`

Request:
```json
{
  "knowledge_level": "Intermediate",
  "emotion": "Confused",
  "current_accuracy": 65.0,
  "previous_accuracy": 70.0
}
```

Response:
```json
{
  "action": "SHOW_HINT",
  "action_description": "Let me give you a hint to guide you.",
  "state": {
    "knowledge_level": "Intermediate",
    "emotion": "Confused"
  },
  "q_values": [0.5, 0.8, 0.3, 0.4, 0.2, 0.6],
  "model_info": {...}
}
```

### Full Pipeline

**Endpoint:** `POST /api/full-pipeline`

Combines Module 2 (Emotion Detection) and Module 3 (Adaptive Decision):

Request:
```json
{
  "response_time_ms": 4500,
  "accuracy": 75,
  "hint_usage": 2,
  "skip_count": 0,
  "attempt_count": 2,
  "time_since_activity_ms": 1000,
  "user_id": "user123",
  "question_id": "q_001"
}
```

Response includes both emotion detection and adaptive decision results.

### Update RL Policy

**Endpoint:** `POST /api/update-rl`

Request:
```json
{
  "knowledge_level": "Intermediate",
  "emotion": "Confused",
  "action": "SHOW_HINT",
  "reward": 0.8,
  "next_knowledge_level": "Intermediate",
  "next_emotion": "Engaged"
}
```

### Get Strategy Analysis

**Endpoint:** `GET /api/strategy-analysis`

Returns current RL strategy recommendations for all 12 states (3 knowledge levels × 4 emotions).

### Get Model Information

**Endpoint:** `GET /api/model-info`

Returns detailed information about both ML models.

## How the Three Modules Interact

### Data Flow:

1. **Module 1 (Frontend) → Module 2 (ML)**
   - User answers a question
   - Frontend captures interaction data (response time, accuracy, hints, etc.)
   - Sends to Module 2 for emotion detection

2. **Module 2 (ML) → Module 3 (RL)**
   - Module 2 predicts learner's emotional state
   - Module 3 uses this emotion + knowledge level to decide best teaching action

3. **Module 3 (RL) → Module 1 (Frontend)**
   - Module 3 selects action (e.g., "Show Hint", "Reduce Difficulty")
   - Frontend displays the adaptive feedback and adjusts next question difficulty

4. **Learning Loop**
   - User responds to adapted feedback
   - New metrics sent to Module 2
   - Loop continues, improving RL policy over time

### Example Learning Session:

```
1. User answers question correctly in 3 seconds
   ↓
2. Module 2 detects: "Engaged" (high accuracy + fast response)
   ↓
3. Module 3 decides: "INCREASE_DIFFICULTY" (learner is doing well)
   ↓
4. Frontend shows harder question
   ↓
5. User takes longer on harder question (5 seconds)
   ↓
6. Module 2 detects: "Confused" (slower response, still correct)
   ↓
7. Module 3 decides: "SHOW_HINT" (learner needs help)
   ↓
8. Frontend shows hint and waits for response
   ↓
9. Policy updates based on reward signal
   ↓
10. Next similar situation will show hint faster
```

## Environment Configuration

### Frontend (.env.local)

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

The frontend automatically uses this to communicate with the Python backend.

### Backend

The backend runs on `http://localhost:8000` by default. The frontend configuration will automatically connect to it.

## Testing the Modules

### Test Module 2 (Emotion Detection)

```bash
curl -X POST http://localhost:8000/api/detect-emotion \
  -H "Content-Type: application/json" \
  -d '{
    "interaction_data": {
      "response_time_ms": 8000,
      "accuracy": 40,
      "hint_usage": 4,
      "skip_count": 2,
      "attempt_count": 3,
      "time_since_activity_ms": 3000,
      "user_id": "test_user"
    }
  }'
```

Expected: Should detect "Frustrated" emotion with high confidence.

### Test Module 3 (Adaptive Decision)

```bash
curl -X POST http://localhost:8000/api/adaptive-decision \
  -H "Content-Type: application/json" \
  -d '{
    "knowledge_level": "Beginner",
    "emotion": "Frustrated"
  }'
```

Expected: Should recommend "SHOW_HINT" or "REDUCE_DIFFICULTY" action.

## Production Deployment

### Frontend (Module 1)
Deploy to Vercel:
```bash
npm run build
vercel deploy
```

### Backend (Modules 2 & 3)
Deploy to Heroku, AWS, or other Python hosting:

```bash
cd backend
pip install gunicorn
gunicorn main:app
```

Update frontend `.env.production` with production backend URL.

## Architecture Details

### Module 2: Emotion Detection
- **Algorithm:** Random Forest Classifier
- **Training Data:** Synthetic interactions covering all emotion states
- **Features:** 6 interaction metrics
- **Output:** Emotion probability distribution

### Module 3: Adaptive RL
- **Algorithm:** Q-Learning
- **States:** 12 (3 knowledge levels × 4 emotions)
- **Actions:** 6 teaching strategies
- **Rewards:** Based on correctness, emotion, and accuracy improvement
- **Learning Rate:** 0.1
- **Discount Factor:** 0.95

## Troubleshooting

### Backend won't start
```
Error: ModuleNotFoundError
Solution: pip install -r requirements.txt
```

### Frontend can't connect to backend
```
Error: Failed to fetch from localhost:8000
Solution: 
1. Ensure backend is running
2. Check NEXT_PUBLIC_BACKEND_URL in .env.local
3. Verify CORS is enabled (should be by default)
```

### Emotion detection always returns same emotion
```
This is expected in early testing. The ML model learns from interactions.
Run more learning sessions to get varied emotion detection.
```

## Key Files

- **Frontend:** `/components/tutor-page.tsx` - Integrates with backend
- **Module 2:** `/backend/emotion_detection.py` - ML model
- **Module 3:** `/backend/adaptive_rl.py` - RL decision maker
- **Backend:** `/backend/main.py` - FastAPI integration server
- **Integration Service:** `/lib/backend-service.ts` - Frontend to backend communication

## Next Steps

1. Run the three modules together
2. Test the learning pipeline with different demo modes
3. Observe emotion detection accuracy
4. Monitor RL policy improvement over time
5. Check analytics dashboard for performance insights

The system is now fully operational with all three modules working together!
