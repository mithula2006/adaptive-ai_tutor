import numpy as np
from typing import Dict, List, Tuple
from enum import Enum
import json

class RLAction(Enum):
    SHOW_HINT = 0
    REDUCE_DIFFICULTY = 1
    ENCOURAGE = 2
    NORMAL = 3
    INCREASE_DIFFICULTY = 4
    SHOW_EXPLANATION = 5

class RLState:
    """Represents the learning state for RL"""
    def __init__(self, knowledge_level: str, emotion: str):
        self.knowledge_level = knowledge_level  # Beginner, Intermediate, Advanced
        self.emotion = emotion  # Engaged, Confused, Frustrated, Bored
    
    def to_index(self) -> int:
        """Convert state to index for Q-table"""
        knowledge_map = {'Beginner': 0, 'Intermediate': 1, 'Advanced': 2}
        emotion_map = {'Engaged': 0, 'Confused': 1, 'Frustrated': 2, 'Bored': 3}
        
        k_idx = knowledge_map.get(self.knowledge_level, 1)
        e_idx = emotion_map.get(self.emotion, 0)
        
        return k_idx * 4 + e_idx

class AdaptiveRLDecisionMaker:
    def __init__(self):
        self.num_states = 12  # 3 knowledge levels * 4 emotions
        self.num_actions = 6  # Number of RLAction options
        
        # Initialize Q-table
        self.q_table = np.zeros((self.num_states, self.num_actions))
        self.q_table_file = "q_table.npy"
        
        # Try loading existing table, else initialize
        if not self._load_q_table():
            self._initialize_q_table()
        
        # Hyperparameters
        self.learning_rate = 0.1
        self.discount_factor = 0.95
        self.epsilon = 0.2  # Exploration rate
        
        # Action rewards based on state and outcome
        self.action_descriptions = {
            RLAction.SHOW_HINT: "Let me give you a hint to guide you.",
            RLAction.REDUCE_DIFFICULTY: "Let's step back with an easier question to build confidence.",
            RLAction.ENCOURAGE: "You're doing great! Keep it up!",
            RLAction.NORMAL: "Here's the next question.",
            RLAction.INCREASE_DIFFICULTY: "You're doing well! Let's challenge you with a harder question.",
            RLAction.SHOW_EXPLANATION: "Let me explain this concept in detail.",
        }

    def _initialize_q_table(self):
        """Initialize Q-table with domain knowledge"""
        # Heuristic initialization based on best practices
        
        # For Frustrated learners (emotion index 2):
        # Prefer: SHOW_HINT, REDUCE_DIFFICULTY, ENCOURAGE
        for k in range(3):
            state_idx = k * 4 + 2
            self.q_table[state_idx, RLAction.SHOW_HINT.value] = 0.8
            self.q_table[state_idx, RLAction.REDUCE_DIFFICULTY.value] = 0.8
            self.q_table[state_idx, RLAction.ENCOURAGE.value] = 0.7
        
        # For Confused learners (emotion index 1):
        # Prefer: SHOW_HINT, SHOW_EXPLANATION
        for k in range(3):
            state_idx = k * 4 + 1
            self.q_table[state_idx, RLAction.SHOW_HINT.value] = 0.7
            self.q_table[state_idx, RLAction.SHOW_EXPLANATION.value] = 0.7
        
        # For Engaged learners (emotion index 0):
        # Prefer: INCREASE_DIFFICULTY, NORMAL
        for k in range(3):
            state_idx = k * 4
            if k == 2:  # Advanced
                self.q_table[state_idx, RLAction.NORMAL.value] = 0.8
            else:  # Beginner, Intermediate
                self.q_table[state_idx, RLAction.INCREASE_DIFFICULTY.value] = 0.8
    
    def _save_q_table(self):
        """Save Q-table to file"""
        try:
            np.save(self.q_table_file, self.q_table)
        except Exception as e:
            print(f"Error saving Q-table: {e}")

    def _load_q_table(self) -> bool:
        """Load Q-table from file if exists"""
        try:
            import os
            if os.path.exists(self.q_table_file):
                self.q_table = np.load(self.q_table_file)
                print("Loaded persisted Q-table.")
                return True
        except Exception as e:
            print(f"Error loading Q-table: {e}")
        return False

    def decide_action(self, knowledge_level: str, emotion: str) -> Tuple[RLAction, Dict]:
        """Decide the best teaching action based on learner state"""
        state = RLState(knowledge_level, emotion)
        state_idx = state.to_index()
        
        # Epsilon-greedy selection
        if np.random.random() < self.epsilon:
            action_idx = np.random.choice(self.num_actions)
        else:
            action_idx = np.argmax(self.q_table[state_idx])
        
        action = RLAction(action_idx)
        
        return action, {
            'action': action.name,
            'action_description': self.action_descriptions[action],
            'state': {
                'knowledge_level': knowledge_level,
                'emotion': emotion
            },
            'q_values': self.q_table[state_idx].tolist()
        }

    def update_q_value(self, 
                      knowledge_level: str, 
                      emotion: str, 
                      action: RLAction, 
                      reward: float, 
                      next_knowledge_level: str,
                      next_emotion: str):
        """Update Q-value using Q-learning update rule"""
        state = RLState(knowledge_level, emotion)
        next_state = RLState(next_knowledge_level, next_emotion)
        
        state_idx = state.to_index()
        next_state_idx = next_state.to_index()
        action_idx = action.value
        
        # Q-learning update: Q(s,a) = Q(s,a) + α[r + γ*max(Q(s',a')) - Q(s,a)]
        current_q = self.q_table[state_idx, action_idx]
        max_next_q = np.max(self.q_table[next_state_idx])
        
        new_q = current_q + self.learning_rate * (reward + self.discount_factor * max_next_q - current_q)
        new_q = current_q + self.learning_rate * (reward + self.discount_factor * max_next_q - current_q)
        self.q_table[state_idx, action_idx] = new_q
        self._save_q_table()

    def calculate_reward(self, 
                        correct: bool, 
                        emotion: str, 
                        previous_accuracy: float,
                        current_accuracy: float) -> float:
        """Calculate reward signal for Q-learning"""
        reward = 0.0
        
        # Base reward for correctness
        reward += 1.0 if correct else -0.5
        
        # Emotional state bonus/penalty
        emotion_modifiers = {
            'Engaged': 0.3,      # Positive reinforcement
            'Confused': 0.2,     # Moderate reinforcement
            'Frustrated': 0.5,   # High reinforcement to encourage
            'Bored': 0.4         # Higher reinforcement to re-engage
        }
        reward += emotion_modifiers.get(emotion, 0)
        
        # Accuracy improvement bonus
        if current_accuracy > previous_accuracy:
            reward += 0.3
        
        return reward

    def get_strategy_analysis(self) -> Dict:
        """Get analysis of current RL strategy"""
        analysis = {}
        
        emotions = ['Engaged', 'Confused', 'Frustrated', 'Bored']
        knowledge_levels = ['Beginner', 'Intermediate', 'Advanced']
        
        for k_level in knowledge_levels:
            for emotion in emotions:
                state = RLState(k_level, emotion)
                state_idx = state.to_index()
                
                best_action_idx = np.argmax(self.q_table[state_idx])
                best_action = RLAction(best_action_idx)
                
                key = f"{k_level}_{emotion}"
                analysis[key] = {
                    'recommended_action': best_action.name,
                    'q_values': self.q_table[state_idx].tolist(),
                    'confidence': float(self.q_table[state_idx, best_action_idx])
                }
        
        return analysis

    def get_model_info(self) -> Dict:
        """Get information about the RL model"""
        return {
            'model_type': 'Q-Learning',
            'num_states': self.num_states,
            'num_actions': self.num_actions,
            'learning_rate': self.learning_rate,
            'discount_factor': self.discount_factor,
            'exploration_rate': self.epsilon,
            'actions': [action.name for action in RLAction],
            'knowledge_levels': ['Beginner', 'Intermediate', 'Advanced'],
            'emotions': ['Engaged', 'Confused', 'Frustrated', 'Bored']
        }

# Initialize global RL decision maker
rl_decision_maker = AdaptiveRLDecisionMaker()
