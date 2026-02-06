import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
import json
from typing import Dict, List, Tuple

class EmotionDetectionModel:
    def __init__(self):
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.scaler = StandardScaler()
        self.emotion_labels = ['Engaged', 'Confused', 'Frustrated', 'Bored']
        self.trained = False
        self._initialize_synthetic_training_data()

    def _initialize_synthetic_training_data(self):
        """Initialize with synthetic training data for demonstration"""
        # Features: [response_time_ms, accuracy, hint_usage, skip_count, attempts, time_since_last_activity]
        
        # Engaged: Quick responses, high accuracy, minimal hints
        engaged_samples = np.array([
            [3000, 90, 0, 0, 1, 1000],
            [2500, 85, 1, 0, 1, 800],
            [3500, 88, 0, 0, 1, 1200],
            [2800, 92, 0, 0, 1, 900],
            [3200, 87, 1, 0, 1, 1100],
        ])
        
        # Confused: Longer response times, moderate accuracy, more hints
        confused_samples = np.array([
            [6000, 65, 2, 1, 2, 2000],
            [5500, 70, 3, 0, 2, 1800],
            [6500, 60, 2, 1, 2, 2200],
            [5800, 68, 2, 1, 2, 2100],
            [6200, 62, 3, 0, 2, 2300],
        ])
        
        # Frustrated: Very long response times, low accuracy, many hints, skips
        frustrated_samples = np.array([
            [8000, 40, 4, 2, 3, 3000],
            [9000, 35, 5, 2, 3, 3500],
            [8500, 38, 4, 3, 3, 3200],
            [9500, 32, 5, 3, 3, 3800],
            [8200, 42, 4, 2, 3, 3100],
        ])
        
        # Bored: Inconsistent response times, variable accuracy, skips
        bored_samples = np.array([
            [2000, 75, 0, 3, 1, 5000],
            [1500, 70, 0, 4, 1, 6000],
            [2500, 65, 1, 4, 1, 5500],
            [1800, 72, 0, 3, 1, 5800],
            [2200, 68, 1, 3, 1, 5200],
        ])
        
        X_train = np.vstack([engaged_samples, confused_samples, frustrated_samples, bored_samples])
        y_train = np.array([0]*5 + [1]*5 + [2]*5 + [3]*5)
        
        # Scale features
        X_train_scaled = self.scaler.fit_transform(X_train)
        
        # Train model
        self.model.fit(X_train_scaled, y_train)
        self.trained = True

    def extract_features(self, interaction_data: Dict) -> List[float]:
        """Extract features from learner interaction data"""
        response_time = interaction_data.get('response_time_ms', 3000)
        accuracy = interaction_data.get('accuracy', 0)
        hint_usage = interaction_data.get('hint_usage', 0)
        skip_count = interaction_data.get('skip_count', 0)
        attempt_count = interaction_data.get('attempt_count', 1)
        time_since_activity = interaction_data.get('time_since_activity_ms', 0)
        
        return [response_time, accuracy, hint_usage, skip_count, attempt_count, time_since_activity]

    def predict_emotion(self, interaction_data: Dict) -> Tuple[str, Dict]:
        """Predict learner emotion from interaction data"""
        if not self.trained:
            return 'Engaged', {'confidence': 0.0, 'probabilities': {}}
        
        features = self.extract_features(interaction_data)
        features_array = np.array([features])
        features_scaled = self.scaler.transform(features_array)
        
        prediction = self.model.predict(features_scaled)[0]
        probabilities = self.model.predict_proba(features_scaled)[0]
        
        emotion = self.emotion_labels[prediction]
        confidence = float(probabilities[prediction])
        
        emotion_probs = {
            self.emotion_labels[i]: float(probabilities[i]) 
            for i in range(len(self.emotion_labels))
        }
        
        return emotion, {
            'emotion': emotion,
            'confidence': confidence,
            'probabilities': emotion_probs,
            'reasoning': self._generate_reasoning(interaction_data, emotion)
        }

    def _generate_reasoning(self, interaction_data: Dict, emotion: str) -> str:
        """Generate human-readable reasoning for emotion prediction"""
        response_time = interaction_data.get('response_time_ms', 0)
        accuracy = interaction_data.get('accuracy', 0)
        hint_usage = interaction_data.get('hint_usage', 0)
        skip_count = interaction_data.get('skip_count', 0)
        
        reasons = []
        
        if emotion == 'Engaged':
            reasons.append(f"Quick response time ({response_time}ms)")
            reasons.append(f"High accuracy ({accuracy}%)")
            reasons.append("Minimal need for hints")
        elif emotion == 'Confused':
            reasons.append(f"Moderate response time ({response_time}ms)")
            reasons.append(f"Moderate accuracy ({accuracy}%)")
            reasons.append(f"Using hints for help ({hint_usage} times)")
        elif emotion == 'Frustrated':
            reasons.append(f"Very slow response time ({response_time}ms)")
            reasons.append(f"Low accuracy ({accuracy}%)")
            reasons.append(f"Multiple hint requests ({hint_usage})")
            reasons.append(f"Attempted multiple times (Skips: {skip_count})")
        else:  # Bored
            reasons.append("Inconsistent engagement pattern")
            reasons.append(f"Multiple skips ({skip_count})")
            reasons.append("Not using hints - showing disinterest")
        
        return " | ".join(reasons)

    def get_model_info(self) -> Dict:
        """Get information about the emotion detection model"""
        return {
            'model_type': 'Random Forest Classifier',
            'n_estimators': 100,
            'features': ['response_time_ms', 'accuracy', 'hint_usage', 'skip_count', 'attempt_count', 'time_since_activity'],
            'emotion_classes': self.emotion_labels,
            'trained': self.trained
        }

# Initialize global model
emotion_model = EmotionDetectionModel()
