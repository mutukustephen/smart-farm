import random
from datetime import datetime, timedelta

def predict_yield(crop: str, acreage: float):
    # Mock yield prediction logic
    base_yield_per_acre = {
        "Maize": 20, # bags
        "Beans": 10,
        "Potatoes": 150 # bags
    }
    
    expected_yield = base_yield_per_acre.get(crop, 0) * acreage
    variance = random.uniform(0.8, 1.2) # Weather factor
    
    return {
        "crop": crop,
        "predicted_yield": int(expected_yield * variance),
        "unit": "bags",
        "confidence": "85%"
    }

def get_pest_alerts(location: str):
    # Mock pest alerts
    alerts = [
        {"pest": "Fall Armyworm", "risk": "High", "area": "North Rift"},
        {"pest": "Desert Locust", "risk": "Low", "area": "Eastern"}
    ]
    return [a for a in alerts if location in a.get("area", "")]
