import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
import json
import csv
import os
from typing import Dict, List, Tuple

class EmotionDetectionModel:
    def __init__(self):
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.scaler = StandardScaler()
        self.emotion_labels = ['Engaged', 'Confused', 'Frustrated', 'Bored']
        self.trained = False
        
        # Load and train
        self._load_and_train()

    def _load_and_train(self, filename="training_data.csv"):
        """Load data from CSV and train the model"""
        # Resolve absolute path relative to this file
        filepath = os.path.join(os.path.dirname(__file__), filename)
        
        if not os.path.exists(filepath):
            print(f"Warning: {filepath} not found. Running with basic initialization.")
            return

        print(f"Loading training data from {filepath}...")
        
        X = []
        y = []
        
        try:
            with open(filepath, 'r') as f:
                reader = csv.DictReader(f)
                for row in reader:
                    # Features: accuracy, avg_time_per_question, skip_count, hint_count, attempt_count
                    # Note: order matters for the scaler/model input
                    features = [
                        float(row['avg_time_per_question']), # Mapped to response_time_ms
                        float(row['accuracy']),
                        float(row['hint_count']), # Mapped to hint_usage
                        float(row['skip_count']),
                        float(row['attempt_count']),
                        0 # time_since_activity (not in CSV, defaulted to 0 for training)
                    ]
                    X.append(features)
                    y.append(int(row['emotion_label']))
            
            X = np.array(X)
            y = np.array(y)
            
            # Split for internal validation
            X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
            
            # Scale features
            X_train_scaled = self.scaler.fit_transform(X_train)
            X_test_scaled = self.scaler.transform(X_test)
            
            # Train model
            self.model.fit(X_train_scaled, y_train)
            
            # Evaluate
            score = self.model.score(X_test_scaled, y_test)
            print(f"Model trained. Validation Accuracy: {score:.4f}")
            
            self.trained = True
            
        except Exception as e:
            print(f"Error training model: {e}")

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
            # Fallback if training failed
            return 'Engaged', {'confidence': 0.0, 'probabilities': {}, 'reasoning': "Model not trained"}
        
        features = self.extract_features(interaction_data)
        features_array = np.array([features])
        
        # Scale features using the same scaler fitted on training data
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
            'reasoning': self._generate_reasoning(interaction_data, emotion),
            'model_info': self.get_model_info() # pass info back
        }

    def _generate_reasoning(self, interaction_data: Dict, emotion: str) -> str:
        """Generate human-readable reasoning for emotion prediction"""
        response_time = interaction_data.get('response_time_ms', 0)
        accuracy = interaction_data.get('accuracy', 0)
        hint_usage = interaction_data.get('hint_usage', 0)
        skip_count = interaction_data.get('skip_count', 0)
        
        reasons = []
        
        if emotion == 'Engaged':
            reasons.append(f"Quick response ({response_time}ms)")
            reasons.append(f"High accuracy ({accuracy}%)")
        elif emotion == 'Confused':
            reasons.append(f"Response time ({response_time}ms)")
            reasons.append(f"Lower accuracy ({accuracy}%)")
            if hint_usage > 0: reasons.append("Used hints")
        elif emotion == 'Frustrated':
            reasons.append(f"Very slow ({response_time}ms)")
            reasons.append(f"Low accuracy ({accuracy}%)")
            if hint_usage > 0: reasons.append("Multiple hints")
            if skip_count > 0: reasons.append("Skipped questions")
        else:  # Bored
            reasons.append("Inconsistent pattern")
            if skip_count > 0: reasons.append("Skipping content")
        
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

