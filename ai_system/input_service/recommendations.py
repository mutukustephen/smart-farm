def get_recommendations(diagnosis: str, crop_stage: str = "Any"):
    recommendations = {
        "Tomato Blight": {
            "product": "Copper-based Fungicide",
            "dosage": "2.5g per liter of water",
            "timing": "Apply early morning or late evening",
            "method": "Foliar Spray",
            "safety": "Wear mask and gloves."
        },
        "Maize Streak Virus": {
            "product": "Imidacloprid (to control leafhoppers)",
            "dosage": "Follow label instructions",
            "timing": "At first sign of vector",
            "method": "Foliar Spray",
            "safety": "Toxic to bees. Do not spray flowering crops."
        },
        "Potato Late Blight": {
            "product": "Mancozeb",
            "dosage": "2kg per hectare",
            "timing": "Preventative every 7-10 days",
            "method": "Foliar Spray",
            "safety": "Standard PPE required."
        },
        "Banana Xanthomonas Wilt": {
            "product": "No cure (Prevention only)",
            "dosage": "N/A",
            "timing": "Remove infected mats immediately",
            "method": "Mechanical Removal",
            "safety": "Sterilize tools with bleach."
        },
        "Mango Anthracnose": {
            "product": "Azoxystrobin",
            "dosage": "0.5ml per liter",
            "timing": "During flowering and fruit set",
            "method": "Foliar Spray",
            "safety": "Avoid contact with skin and eyes."
        },
        "Avocado Root Rot": {
            "product": "Phosphorous Acid",
            "dosage": "Inject into trunk or soil drench",
            "timing": "Spring and late summer",
            "method": "Trunk Injection or Soil Drench",
            "safety": "Follow label for injection safety."
        },
        "Papaya Ringspot": {
            "product": "No cure (Vector control)",
            "dosage": "N/A",
            "timing": "Remove infected trees",
            "method": "Mechanical Removal",
            "safety": "N/A"
        },
        "Cashew Powdery Mildew": {
            "product": "Sulfur Dust",
            "dosage": "20kg per hectare",
            "timing": "When shoots appear",
            "method": "Dusting",
            "safety": "Irritating to eyes and skin."
        },
        "Healthy": {
            "product": "N/A",
            "dosage": "N/A",
            "timing": "Continue routine care",
            "method": "N/A",
            "safety": "N/A"
        }
    }
    
    return recommendations.get(diagnosis, {
        "product": "Consult Agronomist",
        "dosage": "N/A",
        "timing": "N/A",
        "method": "N/A",
        "safety": "N/A"
    })
