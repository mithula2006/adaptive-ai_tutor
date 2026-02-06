# Quick Start: Running All Three Modules

This guide walks you through running the complete NeuroTutor system with all three modules integrated.

## System Overview

Your project now includes:
- **Module 1**: React frontend with user authentication and interactive learning interface
- **Module 2**: Python ML service for emotion detection using Scikit-learn
- **Module 3**: Python RL service for adaptive decisions using Q-Learning

All three modules communicate through a FastAPI backend server.

## Prerequisites

### Required Software
- **Node.js** 18 or higher (for Module 1)
- **Python** 3.8 or higher (for Modules 2 & 3)
- **npm** or **yarn** (Node package manager)
- **pip** (Python package manager)

### Verify Installation
```bash
node --version    # Should be 18+
npm --version     # Should be 8+
python --version  # Should be 3.8+
pip --version     # Should be 21+
```

## Step-by-Step Setup

### Step 1: Install Frontend Dependencies (Module 1)

From the project root directory:
```bash
npm install
```

This installs all Node.js dependencies for the React/Next.js frontend.

### Step 2: Install Backend Dependencies (Modules 2 & 3)

```bash
cd backend
pip install -r requirements.txt
```

This installs the Python dependencies:
- `fastapi` - REST API framework
- `uvicorn` - ASGI server
- `scikit-learn` - Machine learning library for emotion detection
- `numpy` - Numerical computing
- `pydantic` - Data validation

Verify installation:
```bash
python -c "import sklearn; print(sklearn.__version__)"  # Should be 1.3.2
```

### Step 3: Create Environment File

From project root:
```bash
cp .env.example .env.local
```

The `.env.local` file contains:
```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

This tells the frontend where to find the Python backend.

## Running All Three Modules

### Terminal 1: Start Python Backend (Modules 2 & 3)

```bash
cd backend
python main.py
```

You should see output like:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

The backend is now ready at `http://localhost:8000`

### Terminal 2: Start React Frontend (Module 1)

In a new terminal from project root:
```bash
npm run dev
```

You should see:
```
> next dev
  ▲ Next.js 14.x.x
  - Local: http://localhost:3000
```

Open your browser to `http://localhost:3000`

### Terminal 3 (Optional): Monitor Backend Health

In a new terminal:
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

## Testing the System

### 1. Test Module 1 (Frontend)
- Open `http://localhost:3000`
- Click "Get Started"
- Sign up with email and password
- Click "Learn" to access the tutoring interface

### 2. Test Module 2 (Emotion Detection)
The frontend automatically sends interaction data to Module 2. You can manually test:

```bash
curl -X POST http://localhost:8000/api/detect-emotion \
  -H "Content-Type: application/json" \
  -d '{
    "interaction_data": {
      "response_time_ms": 3000,
      "accuracy": 90,
      "hint_usage": 0,
      "skip_count": 0,
      "attempt_count": 1,
      "time_since_activity_ms": 0
    }
  }'
```

Expected: Emotion should be "Engaged" (quick response, high accuracy)

### 3. Test Module 3 (Adaptive Decisions)

```bash
curl -X POST http://localhost:8000/api/adaptive-decision \
  -H "Content-Type: application/json" \
  -d '{
    "knowledge_level": "Intermediate",
    "emotion": "Confused"
  }'
```

Expected: Action should recommend "SHOW_HINT" (confused learner)

### 4. Test Full Pipeline (All Modules Together)

```bash
curl -X POST http://localhost:8000/api/full-pipeline \
  -H "Content-Type: application/json" \
  -d '{
    "response_time_ms": 5000,
    "accuracy": 65,
    "hint_usage": 2,
    "skip_count": 1,
    "attempt_count": 2,
    "time_since_activity_ms": 2000,
    "user_id": "test_user",
    "question_id": "q_001"
  }'
```

This tests the complete pipeline: frontend → Module 2 → Module 3

## Demo Modes

Once logged in, try different demo modes to see how the system adapts:

1. **Normal Learner**: Quick responses, high accuracy → System recommends harder questions
2. **Struggling Learner**: Slow responses, low accuracy → System shows hints and reduces difficulty
3. **Bored Learner**: Fast but random responses → System provides more engaging content

## Monitoring & Debugging

### Check Backend Logs
Terminal 1 shows all backend activity. Look for:
- `Detected emotion: Engaged` - Emotion detection working
- `Selected action: SHOW_HINT` - RL decision making working
- API errors if any integration fails

### Check Frontend Logs
Terminal 2 shows Next.js activity. Look for compilation errors or API failures.

### Browser Developer Console
Open browser DevTools (F12) → Console tab. Look for:
- `[v0] Backend Pipeline Result:` - Full pipeline output
- Network errors if backend is unreachable
- React error boundaries if components crash

### Test Backend Connectivity

```bash
# From terminal, test if backend is running
curl http://localhost:8000/health

# Get detailed model information
curl http://localhost:8000/api/model-info
```

## Troubleshooting

### Issue: Backend won't start
**Error:** `ModuleNotFoundError: No module named 'fastapi'`
**Solution:**
```bash
cd backend
pip install -r requirements.txt
```

### Issue: Frontend can't reach backend
**Error:** `Failed to fetch from localhost:8000`
**Solution:**
1. Verify backend is running (Terminal 1)
2. Check `.env.local` has `NEXT_PUBLIC_BACKEND_URL=http://localhost:8000`
3. Rebuild frontend: `npm run dev` (Terminal 2)

### Issue: Emotion detection not working
**Error:** Backend runs but emotion always "Engaged"
**Solution:** This is normal. The ML model needs more interactions to learn variation. Keep the app running and answer more questions.

### Issue: Port already in use
**Error:** `Address already in use: ('0.0.0.0', 8000)`
**Solution:**
```bash
# Kill process on port 8000
lsof -ti:8000 | xargs kill -9

# Or use different port
python main.py --port 8001
# Then update .env.local: NEXT_PUBLIC_BACKEND_URL=http://localhost:8001
```

## API Documentation

All APIs are fully documented. Access Swagger docs at:
```
http://localhost:8000/docs
```

This provides an interactive API explorer where you can:
- See all available endpoints
- Test endpoints with sample data
- View request/response schemas

## What's Happening Behind the Scenes

### Flow When You Answer a Question:

1. **Frontend (Module 1)** captures:
   - Your response time
   - Whether you were correct
   - Hints you used
   - Questions you skipped

2. **Backend sends to Module 2**:
   - Emotion Detection analyzes your interaction pattern
   - Returns: "Engaged", "Confused", "Frustrated", or "Bored"
   - Includes confidence score and reasoning

3. **Backend sends to Module 3**:
   - Adaptive RL receives your emotion + knowledge level
   - Q-Learning selects best teaching action
   - Returns: "Show hint", "Reduce difficulty", "Challenge harder", etc.

4. **Frontend displays**:
   - Next question adjusted based on recommendation
   - Emotional feedback appropriate to your state

5. **RL Policy updates**:
   - Based on your performance with the recommendation
   - Over time, the system learns optimal strategies

## Accessing Analytics

Once you've completed several questions:
1. Click "Analytics" in the dashboard
2. See your:
   - Accuracy trends
   - Emotion distribution
   - Topic performance
   - RL decision history

## Performance Tips

- **Keep both terminals open** while developing
- **Check browser console** for any frontend errors
- **Monitor backend output** to see emotion predictions
- **Test with curl** if you suspect API issues

## Next Steps

1. Answer 5-10 questions to generate performance data
2. Check emotion detection accuracy in browser console
3. Observe how recommendations change with your performance
4. Try different demo modes to see system adapt
5. Review analytics to see learning patterns

## Stopping the System

To stop all modules:

- **Terminal 1**: Press `Ctrl+C` to stop backend
- **Terminal 2**: Press `Ctrl+C` to stop frontend
- **Terminal 3**: Close the terminal

All data for this session is saved in your user profile (stored in browser localStorage).

## Support

For detailed documentation, see:
- `THREE_MODULES_SETUP.md` - Complete architecture and API docs
- `SYSTEM_FIXES.md` - Recent improvements and fixes
- `FEATURES.md` - Complete feature list

The system is now ready to run! Open your browser to `http://localhost:3000` and start learning.
