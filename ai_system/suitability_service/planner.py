def analyze_suitability(soil_type: str, rainfall: str):
    # Mock suitability logic
    recommendations = []
    
    if soil_type.lower() == "loam" and rainfall.lower() == "high":
        recommendations = ["Tea", "Maize", "Dairy Cattle"]
    elif soil_type.lower() == "sandy" and rainfall.lower() == "low":
        recommendations = ["Sorghum", "Millet", "Goats"]
    elif soil_type.lower() == "clay":
        recommendations = ["Rice", "Soybeans"]
    else:
        recommendations = ["Cassava", "Sweet Potatoes", "Poultry"]
        
    return {
        "soil_type": soil_type,
        "rainfall": rainfall,
        "recommended_crops": recommendations
    }
