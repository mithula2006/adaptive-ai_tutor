
import sys
import os
import json

# Add backend to path
sys.path.append(os.path.join(os.getcwd(), 'backend'))

from backend.emotion_detection import emotion_model
from backend.adaptive_rl import rl_decision_maker

def verify_ml_rl():
    print("Verifying ML & RL Backend...")
    
    # 1. Force retrain to pick up new data
    print("Retraining model with new dataset...")
    data_path = os.path.join(os.getcwd(), 'backend', 'training_data.csv')
    emotion_model._load_and_train(data_path)
    
    # Check Emotion Detection
    print("\n1. Emotion Detection Model:")
    info = emotion_model.get_model_info()
    print(f"   Model Type: {info['model_type']}")
    print(f"   Trained: {info['trained']}")
    
    # Test Prediction - Edge Case reported by user: Fast Time, 0 Accuracy -> Should NOT be Engaged
    print("\n   Testing Edge Case: 'Fast Guesser'")
    test_data = {
        'response_time_ms': 4030,   # EXACT User Case
        'accuracy': 0,              # Wrong
        'hint_usage': 0,
        'skip_count': 0,
        'attempt_count': 1,
        'time_since_activity_ms': 500
    }
    emotion, result = emotion_model.predict_emotion(test_data)
    print(f"   Input(4030ms, 0% acc) -> Output({emotion})")
    print(f"   Confidence: {result['confidence']:.2f}")
    
    if emotion == 'Bored' or emotion == 'Confused':
         print("   SUCCESS: Model identified Fast Guesser correctly.")
    else:
         print(f"   FAILURE: Model predicted {emotion} (Likely due to low skips/hints matching Engaged profile).")

    # Check RL Agent
    print("\n2. Adaptive RL Agent:")
    # Test Decision
    action, decision = rl_decision_maker.decide_action("Intermediate", "Bored")
    print(f"   Test Decision: State(Intermediate, Bored) -> Action({action.name})")
    
    print("\nVerification Complete!")

if __name__ == "__main__":
    verify_ml_rl()
