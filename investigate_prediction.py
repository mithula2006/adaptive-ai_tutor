
import sys
import os
import json

# Add backend to path
sys.path.append(os.path.join(os.getcwd(), 'backend'))

from backend.emotion_detection import emotion_model

def investigate():
    print("Investigating Prediction Logic...")
    
    # 1. Simulate what the frontend is currently sending (Hardcoded 0s)
    # Scenario: Fast Wrong Answer (Should be Bored, but might look like a slip if hints/skips are 0)
    frontend_current_payload = {
        'response_time_ms': 3500,
        'accuracy': 0,
        'hint_usage': 0,      # <--- HARDCODED IN FRONTEND
        'skip_count': 0,      # <--- HARDCODED IN FRONTEND
        'attempt_count': 1,   # <--- HARDCODED IN FRONTEND
        'time_since_activity_ms': 0
    }
    
    emotion_bad, result_bad = emotion_model.predict_emotion(frontend_current_payload)
    print(f"\n[Current Frontend Logic]")
    print(f"Data Sent: {frontend_current_payload}")
    print(f"Prediction: {emotion_bad} (Confidence: {result_bad['confidence']:.2f})")
    print(f"Probabilities: {json.dumps(result_bad['probabilities'], indent=2)}")
    
    # 2. Simulate what SHOULD be sent (Real metrics)
    # Scenario: Fast Wrong Answer + History of skipping (Bored profile)
    frontend_corrected_payload = {
        'response_time_ms': 3500,
        'accuracy': 0,
        'hint_usage': 0,
        'skip_count': 3,      # <--- Real skip count form session
        'attempt_count': 1,
        'time_since_activity_ms': 0
    }
    
    emotion_good, result_good = emotion_model.predict_emotion(frontend_corrected_payload)
    print(f"\n[Corrected Payload Logic]")
    print(f"Data Sent: {frontend_corrected_payload}")
    print(f"Prediction: {emotion_good} (Confidence: {result_good['confidence']:.2f})")
    
    # 3. Scenario: Struggling (Slow, Wrong, Hints used)
    struggling_payload = {
        'response_time_ms': 15000,
        'accuracy': 0,
        'hint_usage': 2,      # <--- User asked for hints
        'skip_count': 0,
        'attempt_count': 2,   # <--- Second try
        'time_since_activity_ms': 0
    }
    emotion_struggle, _ = emotion_model.predict_emotion(struggling_payload)
    print(f"\n[Struggling Payload]")
    print(f"Data: {struggling_payload}")
    print(f"Prediction: {emotion_struggle}")

if __name__ == "__main__":
    # Ensure model is trained
    data_path = os.path.join(os.getcwd(), 'backend', 'training_data.csv')
    if os.path.exists(data_path):
        emotion_model._load_and_train(data_path)
    investigate()
