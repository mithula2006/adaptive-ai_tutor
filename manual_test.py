
import sys
import os
import json

# Add backend to path
sys.path.append(os.path.join(os.getcwd(), 'backend'))

from backend.emotion_detection import emotion_model

def manual_test():
    print("=== Manual ML Model Tester ===")
    print("Press Ctrl+C to exit")
    
    # Ensure model is trained
    data_path = os.path.join(os.getcwd(), 'backend', 'training_data.csv')
    if os.path.exists(data_path):
        emotion_model._load_and_train(data_path)
    else:
        print("Error: training_data.csv not found!")
        return

    while True:
        try:
            print("\n--- Enter Interaction Metrics ---")
            
            # Get inputs
            try:
                response_time = float(input("Response Time (ms): "))
                accuracy = float(input("Accuracy (0-100): "))
                hints = int(input("Hints Used (0+): "))
                skips = int(input("Skips (0+): "))
                attempts = int(input("Attempts (1+): "))
            except ValueError:
                print("Invalid input! Please enter numbers.")
                continue

            # Build payload
            data = {
                'response_time_ms': response_time,
                'accuracy': accuracy,
                'hint_usage': hints,
                'skip_count': skips,
                'attempt_count': attempts,
                'time_since_activity_ms': 0
            }

            # Predict
            emotion, result = emotion_model.predict_emotion(data)

            # Display Result
            print(f"\n>>> PREDICTION: {emotion.upper()}")
            print(f"Confidence: {result['confidence']:.2f}")
            print("Probabilities:")
            for e, p in result['probabilities'].items():
                print(f"  {e}: {p:.2f}")
            print(f"Reasoning: {result['reasoning']}")
            
        except KeyboardInterrupt:
            print("\nExiting...")
            break
        except Exception as e:
            print(f"Error: {e}")
            break

if __name__ == "__main__":
    manual_test()
