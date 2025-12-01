import sys
import os

# Add the project root to the python path
sys.path.append(os.getcwd())

from ai_system.input_service.recommendations import get_recommendations

def test_recommendations():
    test_cases = [
        "Mango Anthracnose",
        "Avocado Root Rot",
        "Papaya Ringspot",
        "Cashew Powdery Mildew",
        "Unknown Disease"
    ]
    
    for diagnosis in test_cases:
        rec = get_recommendations(diagnosis)
        print(f"Diagnosis: {diagnosis}")
        print(f"Recommendation: {rec}")
        print("-" * 20)

if __name__ == "__main__":
    test_recommendations()
