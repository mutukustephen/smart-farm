import random

class PlantDiseaseModel:
    def __init__(self):
        self.diseases = [
            "Healthy",
            "Tomato Blight",
            "Maize Streak Virus",
            "Coffee Berry Disease",
            "Potato Late Blight"
        ]

    def predict(self, image_data: bytes):
        # Simulate processing time and prediction
        # In a real system, this would load the image bytes (e.g., using PIL) and run the CNN
        # For now, we just check if we got bytes
        if not image_data:
             return {"error": "No image data provided"}

        diagnosis = random.choice(self.diseases)
        confidence = round(random.uniform(0.7, 0.99), 2)
        
        return {
            "diagnosis": diagnosis,
            "confidence": confidence,
            "severity": "High" if confidence > 0.9 else "Moderate"
        }
