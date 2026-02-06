from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Optional
from emotion_detection import emotion_model
from adaptive_rl import rl_decision_maker, RLAction
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="NeuroTutor Adaptive Learning Backend",
    description="Module 2 & 3: Emotion Detection and Adaptive RL Decision Making",
    version="1.0.0"
)

# Add CORS middleware for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response
class InteractionData(BaseModel):
    response_time_ms: int
    accuracy: int
    hint_usage: int = 0
    skip_count: int = 0
    attempt_count: int = 1
    time_since_activity_ms: int = 0
    question_id: Optional[str] = None
    user_id: Optional[str] = None

class EmotionDetectionRequest(BaseModel):
    interaction_data: InteractionData

class AdaptiveDecisionRequest(BaseModel):
    knowledge_level: str  # Beginner, Intermediate, Advanced
    emotion: str  # Engaged, Confused, Frustrated, Bored
    current_accuracy: Optional[float] = None
    previous_accuracy: Optional[float] = None

class UpdateRLRequest(BaseModel):
    knowledge_level: str
    emotion: str
    action: str  # RLAction name
    reward: float
    next_knowledge_level: str
    next_emotion: str

class EmotionDetectionResponse(BaseModel):
    emotion: str
    confidence: float
    reasoning: str
    probabilities: Dict[str, float]
    model_info: Dict

class AdaptiveDecisionResponse(BaseModel):
    action: str
    action_description: str
    state: Dict
    q_values: list
    model_info: Dict

# Routes

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "modules": ["Emotion Detection (Module 2)", "Adaptive RL (Module 3)"],
        "emotion_model_trained": emotion_model.trained,
        "rl_model_initialized": True
    }

@app.post("/api/detect-emotion", response_model=EmotionDetectionResponse)
async def detect_emotion(request: EmotionDetectionRequest):
    """
    Module 2: Detect learner emotion from interaction data
    
    Features used:
    - response_time_ms: Time taken to respond
    - accuracy: Percentage of correct answers
    - hint_usage: Number of hints used
    - skip_count: Number of questions skipped
    - attempt_count: Number of attempts on current question
    - time_since_activity_ms: Time since last activity
    """
    try:
        logger.info(f"Processing emotion detection for user: {request.interaction_data.user_id}")
        
        interaction_dict = request.interaction_data.dict()
        emotion, result = emotion_model.predict_emotion(interaction_dict)
        
        response = EmotionDetectionResponse(
            emotion=result['emotion'],
            confidence=result['confidence'],
            reasoning=result['reasoning'],
            probabilities=result['probabilities'],
            model_info=emotion_model.get_model_info()
        )
        
        logger.info(f"Detected emotion: {emotion} (confidence: {result['confidence']:.2f})")
        return response
    
    except Exception as e:
        logger.error(f"Error in emotion detection: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/adaptive-decision", response_model=AdaptiveDecisionResponse)
async def make_adaptive_decision(request: AdaptiveDecisionRequest):
    """
    Module 3: Make adaptive teaching decision using RL
    
    States:
    - knowledge_level: Beginner, Intermediate, Advanced
    - emotion: Engaged, Confused, Frustrated, Bored
    
    Actions selected by Q-Learning:
    - SHOW_HINT: Provide a hint
    - REDUCE_DIFFICULTY: Make question easier
    - ENCOURAGE: Motivational feedback
    - NORMAL: Continue with current difficulty
    - INCREASE_DIFFICULTY: Challenge with harder question
    - SHOW_EXPLANATION: Detailed explanation
    """
    try:
        logger.info(f"Making adaptive decision: {request.knowledge_level} learner with {request.emotion} emotion")
        
        action, decision_data = rl_decision_maker.decide_action(
            request.knowledge_level,
            request.emotion
        )
        
        response = AdaptiveDecisionResponse(
            action=decision_data['action'],
            action_description=decision_data['action_description'],
            state=decision_data['state'],
            q_values=decision_data['q_values'],
            model_info=rl_decision_maker.get_model_info()
        )
        
        logger.info(f"Selected action: {action.name}")
        return response
    
    except Exception as e:
        logger.error(f"Error in adaptive decision: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/update-rl")
async def update_rl_policy(request: UpdateRLRequest):
    """
    Update RL policy based on learning outcome
    
    This endpoint trains the Q-table based on reward signal
    """
    try:
        logger.info(f"Updating RL policy with reward: {request.reward}")
        
        # Convert action string to enum
        action = RLAction[request.action]
        
        # Calculate reward if not provided
        reward = request.reward
        
        # Update Q-value
        rl_decision_maker.update_q_value(
            knowledge_level=request.knowledge_level,
            emotion=request.emotion,
            action=action,
            reward=reward,
            next_knowledge_level=request.next_knowledge_level,
            next_emotion=request.next_emotion
        )
        
        return {
            "status": "success",
            "message": "RL policy updated",
            "reward": reward,
            "action": action.name
        }
    
    except Exception as e:
        logger.error(f"Error updating RL: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/strategy-analysis")
async def get_strategy_analysis():
    """Get analysis of current RL strategy across all states"""
    try:
        analysis = rl_decision_maker.get_strategy_analysis()
        return {
            "status": "success",
            "strategy_analysis": analysis,
            "model_info": rl_decision_maker.get_model_info()
        }
    
    except Exception as e:
        logger.error(f"Error getting strategy analysis: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/model-info")
async def get_model_info():
    """Get information about both ML models"""
    return {
        "module_2_emotion_detection": emotion_model.get_model_info(),
        "module_3_adaptive_rl": rl_decision_maker.get_model_info(),
        "backend_status": "running",
        "version": "1.0.0"
    }

@app.post("/api/full-pipeline")
async def full_pipeline(request: InteractionData):
    """
    Full pipeline: Detect emotion → Make adaptive decision
    
    This is the main endpoint that combines Module 2 and Module 3
    """
    try:
        logger.info(f"Running full pipeline for user: {request.user_id}")
        
        # Step 1: Detect emotion
        interaction_dict = request.dict()
        emotion, emotion_result = emotion_model.predict_emotion(interaction_dict)
        
        logger.info(f"Step 1 (Emotion Detection): {emotion} (confidence: {emotion_result['confidence']:.2f})")
        
        # Step 2: Make adaptive decision based on emotion
        # Assume intermediate knowledge level for this example
        knowledge_level = "Intermediate"
        
        action, decision_data = rl_decision_maker.decide_action(
            knowledge_level,
            emotion
        )
        
        logger.info(f"Step 2 (Adaptive Decision): {action.name} - {decision_data['action_description']}")
        
        return {
            "status": "success",
            "emotion_detection": {
                "emotion": emotion_result['emotion'],
                "confidence": emotion_result['confidence'],
                "reasoning": emotion_result['reasoning'],
                "probabilities": emotion_result['probabilities']
            },
            "adaptive_decision": {
                "action": decision_data['action'],
                "action_description": decision_data['action_description'],
                "state": decision_data['state'],
                "q_values": decision_data['q_values']
            },
            "pipeline_status": "completed"
        }
    
    except Exception as e:
        logger.error(f"Error in full pipeline: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
