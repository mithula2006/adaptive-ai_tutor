
import csv
import random
import numpy as np

def generate_dataset(filename="training_data.csv", num_samples=10000):
    """
    Generate synthetic dataset for emotion detection.
    Columns: accuracy, avg_time_per_question, skip_count, hint_count, attempt_count, emotion_label, emotion_name
    """
    print(f"Generating {num_samples} samples...")

    # Define emotion labels
    emotions = ['Engaged', 'Confused', 'Frustrated', 'Bored']
    emotion_map = {name: i for i, name in enumerate(emotions)}

    with open(filename, 'w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['accuracy', 'avg_time_per_question', 'skip_count', 'hint_count', 'attempt_count', 'emotion_label', 'emotion_name'])

        for _ in range(num_samples):
            # Pick a random emotion
            true_emotion = random.choice(emotions)
            
            # Default values
            accuracy = 0
            avg_time = 0
            skip_count = 0
            hint_count = 0
            attempt_count = 1

            if true_emotion == 'Engaged':
                # Sub-profile: Quick Solver vs Deep Thinker
                if random.random() < 0.7:
                    # Quick Solver: Fast, High Accuracy
                    accuracy = random.uniform(85, 100)
                    avg_time = random.uniform(2000, 10000) # 2-10s
                else:
                    # Deep Thinker: Slow, High Accuracy (The case user asked for)
                    accuracy = random.uniform(90, 100)
                    avg_time = random.uniform(20000, 90000) # 20s - 90s (includes 80s)
                
                # Engaged users rarely use helps/skips regardless of time
                skip_count = 0 if random.random() < 0.95 else 1
                hint_count = 0 if random.random() < 0.9 else 1
                attempt_count = 1 if random.random() < 0.9 else 2

            elif true_emotion == 'Confused':
                # Confused: Moderate accuracy, Slower time, Uses hints
                accuracy = random.uniform(40, 75)
                avg_time = random.uniform(10000, 40000) # 10-40s
                
                skip_count = np.random.geometric(p=0.8) - 1 # Occasional skip
                hint_count = np.random.geometric(p=0.4)     # Frequent hints
                attempt_count = random.choice([1, 2, 2, 3]) # Multiple attempts

            elif true_emotion == 'Frustrated':
                # Frustrated: Low Accuracy, Low OR High Time, High Hints/Skips/Attempts
                accuracy = random.uniform(0, 45)
                avg_time = random.uniform(5000, 60000)
                
                skip_count = np.random.geometric(p=0.3)  # High skips
                hint_count = np.random.geometric(p=0.3)  # High hints (trying hard but failing)
                attempt_count = random.choice([2, 3, 4, 5]) # Many attempts

            elif true_emotion == 'Bored':
                # Bored: Variable accuracy, Fast time (clicking through), High Skips, Low Hints
                # Sub-profile: Random Clicker (Fast, Wrong, No Skips) vs Skipper (Fast, Variable, High Skips)
                if random.random() < 0.4:
                     # "Fast Clicker/Guesser" - The case user reported
                     accuracy = random.uniform(0, 30) # Low accuracy
                     avg_time = random.uniform(500, 8000) # Fast (Widened to 8s to catch 4s cases definitely)
                     skip_count = 0 # They answered, didn't skip
                     hint_count = 0 
                     attempt_count = 1
                else:
                     # "Skipper"
                     accuracy = random.uniform(20, 90)
                     avg_time = random.uniform(500, 5000) 
                     skip_count = np.random.geometric(p=0.2) 
                     hint_count = 0
                     attempt_count = 1

            # Add noise
            if random.random() < 0.05:
                # Random outlier
                avg_time += random.uniform(-1000, 1000)
            
            # Ensure logical bounds
            avg_time = max(500, avg_time)
            feature_accuracy = max(0, min(100, accuracy))
            
            writer.writerow([
                round(feature_accuracy, 2),
                int(avg_time),
                skip_count,
                hint_count,
                attempt_count,
                emotion_map[true_emotion],
                true_emotion
            ])
            
    print(f"Dataset generated at {filename}")

if __name__ == "__main__":
    generate_dataset()
