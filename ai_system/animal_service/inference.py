def analyze_symptoms(symptoms: list):
    symptoms = [s.lower() for s in symptoms]
    
    if "coughing" in symptoms and "fever" in symptoms:
        return {
            "diagnosis": "Pneumonia",
            "recommendation": "Isolate animal, administer antibiotics (consult vet), keep warm.",
            "urgency": "High"
        }
    elif "lesions" in symptoms or "blisters" in symptoms:
        return {
            "diagnosis": "Foot and Mouth Disease (Suspected)",
            "recommendation": "IMMEDIATE QUARANTINE. Notify authorities. Do not move animal.",
            "urgency": "Critical"
        }
    elif "diarrhea" in symptoms:
        return {
            "diagnosis": "Gastrointestinal Infection",
            "recommendation": "Ensure hydration, check feed quality.",
            "urgency": "Moderate"
        }
    else:
        return {
            "diagnosis": "Unknown",
            "recommendation": "Monitor closely. If symptoms persist for 24h, consult a vet.",
            "urgency": "Low"
        }
