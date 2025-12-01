import json
import random

def generate_diseases():
    diseases = []
    crops = ["Tomato", "Maize", "Potato", "Wheat", "Rice", "Coffee", "Tea", "Cotton", "Sugarcane", "Banana", "Cassava", "Beans", "Sorghum", "Millet", "Peppers", "Onions", "Cabbage", "Carrot", "Spinach", "Kale", "Mango", "Orange", "Avocado", "Papaya", "Macadamia", "Cashew", "Sunflower", "Soybean", "Barley", "Oats", "Rye", "Peas", "Lentils", "Chickpeas", "Groundnut", "Yam", "Cocoa", "Rubber", "Sisal", "Pyrethrum"]
    types = ["Blight", "Wilt", "Rot", "Rust", "Spot", "Mildew", "Mosaic", "Streak", "Smut", "Canker", "Scab", "Curl", "Anthracnose", "Dieback", "Leaf Spot", "Root Rot", "Stem Rot", "Fruit Rot", "Downy Mildew", "Powdery Mildew"]
    severities = ["Low", "Moderate", "High", "Severe", "Critical"]
    
    count = 0
    for crop in crops:
        for type_ in types:
            if count >= 250: break
            disease_name = f"{crop} {type_}"
            diseases.append({
                "id": count + 1,
                "name": disease_name,
                "crop": crop,
                "symptoms": f"Yellowing leaves, {type_.lower()} spots, reduced yield.",
                "cause": "Fungal" if type_ in ["Blight", "Rot", "Rust", "Mildew", "Anthracnose", "Scab", "Leaf Spot", "Dieback", "Downy Mildew", "Powdery Mildew"] else "Viral" if type_ in ["Mosaic", "Streak", "Curl"] else "Bacterial",
                "treatment": f"Apply appropriate fungicide for {crop} or remove infected plants.",
                "prevention": "Crop rotation, use resistant varieties, ensure good drainage."
            })
            count += 1
            
    # Add some specific real ones to ensure quality
    real_diseases = [
        {"name": "Tomato Early Blight", "crop": "Tomato", "cause": "Fungal (Alternaria solani)"},
        {"name": "Maize Lethal Necrosis", "crop": "Maize", "cause": "Viral"},
        {"name": "Coffee Berry Disease", "crop": "Coffee", "cause": "Fungal (Colletotrichum kahawae)"},
        {"name": "Potato Late Blight", "crop": "Potato", "cause": "Fungal (Phytophthora infestans)"},
        {"name": "Banana Xanthomonas Wilt", "crop": "Banana", "cause": "Bacterial"},
        {"name": "Mango Anthracnose", "crop": "Mango", "cause": "Fungal (Colletotrichum gloeosporioides)"},
        {"name": "Avocado Root Rot", "crop": "Avocado", "cause": "Fungal (Phytophthora cinnamomi)"},
        {"name": "Papaya Ringspot", "crop": "Papaya", "cause": "Viral"},
        {"name": "Cashew Powdery Mildew", "crop": "Cashew", "cause": "Fungal (Oidium anacardii)"}
    ]
    
    for i, d in enumerate(real_diseases):
        if i < len(diseases):
            diseases[i].update(d)
            
    return diseases

def generate_pests():
    pests = []
    base_pests = ["Aphid", "Beetle", "Borer", "Caterpillar", "Fly", "Mite", "Moth", "Nematode", "Thrip", "Weevil", "Worm", "Bug", "Hopper", "Slug", "Snail", "Mealybug", "Scale", "Miner", "Locust", "Cricket", "Ant", "Termite", "Spider Mite", "Whitefly"]
    modifiers = ["Red", "Green", "Black", "White", "Spotted", "Striped", "Common", "Giant", "Lesser", "Greater", "African", "American", "Asian", "European", "False", "True", "Brown", "Yellow", "Blue", "Golden", "Silver"]
    
    count = 0
    for pest in base_pests:
        for mod in modifiers:
            if count >= 250: break
            pest_name = f"{mod} {pest}"
            pests.append({
                "id": count + 1,
                "name": pest_name,
                "type": "Insect" if pest not in ["Nematode", "Slug", "Snail", "Mite", "Spider Mite"] else "Other",
                "affected_crops": ["Maize", "Tomato", "Beans", "Vegetables", "Fruits"],
                "damage": "Eats leaves, sucks sap, damages fruit.",
                "control": "Neem oil, biological control, or specific insecticides."
            })
            count += 1
            
    return pests

def generate_animals():
    animals = []
    species_list = ["Cow", "Goat", "Sheep", "Chicken", "Pig", "Duck", "Turkey", "Rabbit", "Fish", "Bee", "Quail", "Camel", "Donkey", "Guinea Fowl", "Horse", "Goose", "Pigeon", "Ostrich"]
    breeds = ["Indigenous", "Exotic", "Hybrid", "High Yield", "Drought Resistant", "Fast Growing", "Dual Purpose", "Ornamental", "Layer", "Broiler", "Dairy", "Beef", "Wool", "Draft"]
    colors = ["Black", "White", "Brown", "Spotted", "Red", "Grey", "Mixed", "Golden", "Silver", "Cream", "Tan", "Piebald"]
    
    count = 0
    for species in species_list:
        for breed in breeds:
            for color in colors:
                if count >= 250: break
                animal_name = f"{breed} {color} {species}"
                animals.append({
                    "id": count + 1,
                    "name": animal_name,
                    "species": species,
                    "breed": breed,
                    "purpose": "Meat" if species in ["Pig", "Rabbit", "Fish", "Quail", "Broiler", "Beef"] else "Milk/Eggs/Honey/Labor",
                    "care": "Provide clean water, shelter, and vaccination.",
                    "diet": "Grass, hay, grains, or commercial feed."
                })
                count += 1
    return animals

def generate_inputs():
    inputs = []
    categories = ["Fertilizer", "Pesticide", "Herbicide", "Fungicide", "Seed", "Tool", "Equipment", "Soil Amendment", "Growth Regulator", "Vaccine", "Feed Supplement"]
    types = ["Organic", "Synthetic", "Biological", "Chemical", "Mineral", "Mechanical"]
    brands = ["FarmGrow", "CropSafe", "YieldMax", "EcoFarm", "AgriBest", "GreenLife", "SoilBoost", "PestAway", "HarvestPro", "VetCare", "NutriFeed", "GrowFast", "NatureBest", "ChemAgro"]
    
    count = 0
    for cat in categories:
        for type_ in types:
            for brand in brands:
                if count >= 250: break
                input_name = f"{brand} {type_} {cat}"
                
                method = "Broadcast or Side Dress"
                if cat == "Pesticide" or cat == "Fungicide" or cat == "Herbicide":
                    method = "Foliar Spray"
                elif cat == "Fertilizer":
                    method = "Soil Application or Fertigation"
                elif cat == "Seed":
                    method = "Direct Sowing or Nursery Bed"
                elif cat == "Vaccine":
                    method = "Injection or Oral"
                elif cat == "Feed Supplement":
                    method = "Mix with Feed"
                elif cat == "Tool" or cat == "Equipment":
                    method = "Manual or Mechanical Operation"
                elif cat == "Soil Amendment":
                    method = "Incorporate into Soil"
                elif cat == "Growth Regulator":
                    method = "Foliar Spray or Drench"
                    
                inputs.append({
                    "id": count + 1,
                    "name": input_name,
                    "category": cat,
                    "type": type_,
                    "usage": f"Apply to improve {cat.lower()} efficiency.",
                    "method_of_administration": method,
                    "safety": "Wear protective gear when handling."
                })
                count += 1
    return inputs

def generate_guides():
    guides = []
    
    # Crop Guides
    crops = ["Tomato", "Maize", "Potato", "Wheat", "Rice", "Coffee", "Tea", "Cotton", "Sugarcane", "Banana", "Cassava", "Beans", "Sorghum", "Millet", "Peppers", "Onions", "Cabbage", "Carrot", "Spinach", "Kale", "Mango", "Orange", "Avocado", "Papaya", "Macadamia", "Cashew", "Sunflower", "Soybean"]
    
    for crop in crops:
        guides.append({
            "title": f"How to Grow {crop}",
            "category": "Crop Guide",
            "keywords": [crop, "grow", "plant", "cultivate", "guide"],
            "content": f"**Growing {crop}:**\n1. **Soil Preparation:** Ensure well-drained soil rich in organic matter. pH should be 6.0-7.0.\n2. **Planting:** Plant seeds or seedlings at recommended spacing. Water immediately.\n3. **Care:** Water regularly, weed often, and apply fertilizer as needed.\n4. **Pest/Disease Control:** Monitor for common pests and diseases. Use IPM strategies.\n5. **Harvesting:** Harvest when mature. Handle with care to avoid damage."
        })
        
    # Animal Guides
    animals = ["Cow", "Goat", "Sheep", "Chicken", "Pig", "Duck", "Turkey", "Rabbit", "Fish", "Bee"]
    for animal in animals:
        guides.append({
            "title": f"Raising {animal}s",
            "category": "Animal Guide",
            "keywords": [animal, "raise", "care", "livestock", "guide"],
            "content": f"**Raising {animal}s:**\n1. **Housing:** Provide clean, dry, and ventilated shelter.\n2. **Feeding:** Ensure a balanced diet appropriate for the species and age.\n3. **Health:** Vaccinate regularly and deworm. Monitor for signs of illness.\n4. **Breeding:** Manage breeding carefully to ensure healthy offspring.\n5. **Hygiene:** Keep the living area clean to prevent disease."
        })
        
    # General Guides
    general_topics = [
        {"title": "Soil Testing Guide", "keywords": ["soil", "test", "ph", "nutrient"], "content": "**How to Test Soil:**\n1. Collect samples from different parts of the field.\n2. Mix them in a clean bucket.\n3. Take a representative sample to a lab or use a home kit.\n4. Analyze results to determine fertilizer needs."},
        {"title": "Integrated Pest Management (IPM)", "keywords": ["ipm", "pest", "control", "management"], "content": "**IPM Steps:**\n1. **Monitor:** Regularly check crops for pests.\n2. **Identify:** Know your enemy.\n3. **Prevent:** Use crop rotation and resistant varieties.\n4. **Control:** Use biological controls first, then chemical only if needed."},
        {"title": "Drip Irrigation Setup", "keywords": ["drip", "irrigation", "water", "setup"], "content": "**Setting up Drip Irrigation:**\n1. Lay out main and sub-main lines.\n2. Install filters to prevent clogging.\n3. Lay drip lines along crop rows.\n4. Connect to water source and test for leaks."}
    ]
    
    for topic in general_topics:
        guides.append({
            "title": topic["title"],
            "category": "General Guide",
            "keywords": topic["keywords"],
            "content": topic["content"]
        })
        
    return guides

def generate_plants():
    plants = []
    base_crops = ["Maize", "Tomato", "Potato", "Wheat", "Rice", "Coffee", "Tea", "Cotton", "Sugarcane", "Banana", "Cassava", "Beans", "Sorghum", "Millet", "Peppers", "Onions", "Cabbage", "Carrot", "Spinach", "Kale", "Mango", "Orange", "Avocado", "Papaya", "Macadamia", "Cashew", "Sunflower", "Soybean", "Barley", "Oats", "Rye", "Peas", "Lentils", "Chickpeas", "Groundnut", "Yam", "Cocoa", "Rubber", "Sisal", "Pyrethrum", "Garlic", "Ginger", "Turmeric", "Eggplant", "Okra", "Pumpkin", "Watermelon", "Melon", "Cucumber", "Zucchini", "Lettuce", "Broccoli", "Cauliflower", "Celery", "Parsley", "Coriander", "Mint", "Basil", "Rosemary", "Thyme", "Oregano", "Lavender", "Aloe Vera", "Vanilla", "Cardamom", "Cinnamon", "Cloves", "Nutmeg", "Black Pepper", "Chili", "Bell Pepper", "Sweet Potato", "Arrowroot", "Taro", "Coconut", "Date Palm", "Oil Palm", "Pineapple", "Strawberry", "Raspberry", "Blueberry", "Blackberry", "Grape", "Apple", "Pear", "Peach", "Plum", "Apricot", "Cherry", "Lemon", "Lime", "Grapefruit", "Tangerine", "Pomegranate", "Fig", "Guava", "Passion Fruit", "Jackfruit", "Breadfruit", "Durian", "Mangosteen", "Rambutan", "Lychee", "Longan", "Dragon Fruit", "Kiwi", "Persimmon", "Custard Apple", "Soursop", "Star Fruit", "Tamarind", "Baobab", "Shea", "Neem", "Moringa", "Bamboo", "Eucalyptus", "Pine", "Cypress", "Grevillea", "Acacia"]
    
    varieties = ["Early Maturing", "Late Maturing", "Drought Resistant", "Disease Resistant", "High Yield", "Hybrid", "Heirloom", "GMO", "Organic", "Dwarf", "Giant", "Climbing", "Bush", "Red", "Green", "Yellow", "Purple", "White", "Black", "Sweet", "Bitter", "Spicy", "Aromatic", "Medicinal", "Ornamental", "Fodder", "Industrial", "Wild", "Improved", "Local"]
    
    count = 0
    for crop in base_crops:
        for variety in varieties:
            if count >= 250: break
            plant_name = f"{variety} {crop}"
            
            # Determine type based on crop (simplified logic)
            plant_type = "Other"
            if crop in ["Maize", "Wheat", "Rice", "Sorghum", "Millet", "Barley", "Oats", "Rye"]: plant_type = "Cereal"
            elif crop in ["Beans", "Peas", "Lentils", "Chickpeas", "Groundnut", "Soybean"]: plant_type = "Legume"
            elif crop in ["Potato", "Cassava", "Yam", "Sweet Potato", "Arrowroot", "Taro"]: plant_type = "Tuber"
            elif crop in ["Tomato", "Peppers", "Onions", "Cabbage", "Carrot", "Spinach", "Kale", "Garlic", "Ginger", "Eggplant", "Okra", "Pumpkin", "Cucumber", "Lettuce", "Broccoli"]: plant_type = "Vegetable"
            elif crop in ["Mango", "Orange", "Avocado", "Papaya", "Banana", "Pineapple", "Apple", "Pear", "Peach", "Plum", "Grape", "Lemon", "Lime", "Watermelon"]: plant_type = "Fruit"
            elif crop in ["Coffee", "Tea", "Cocoa"]: plant_type = "Beverage"
            elif crop in ["Cotton", "Sisal"]: plant_type = "Fiber"
            elif crop in ["Sunflower", "Oil Palm", "Coconut"]: plant_type = "Oilseed"
            elif crop in ["Basil", "Mint", "Rosemary", "Thyme", "Oregano", "Parsley", "Coriander"]: plant_type = "Herb"
            elif crop in ["Black Pepper", "Chili", "Cardamom", "Cinnamon", "Cloves", "Nutmeg", "Turmeric", "Vanilla"]: plant_type = "Spice"

            plants.append({
                "id": count + 1,
                "name": plant_name,
                "type": plant_type,
                "variety": variety,
                "days_to_maturity": random.randint(60, 180),
                "optimal_temp": f"{random.randint(15, 25)}-{random.randint(26, 35)}°C",
                "water_requirement": random.choice(["Low", "Moderate", "High"]),
                "soil_ph": f"{random.uniform(5.5, 6.5):.1f}-{random.uniform(6.6, 7.5):.1f}"
            })
            count += 1
            
    return plants

if __name__ == "__main__":
    base_path = "ai_system/knowledge_base"
    
    with open(f"{base_path}/diseases.json", "w") as f:
        json.dump(generate_diseases(), f, indent=2)
        
    with open(f"{base_path}/pests.json", "w") as f:
        json.dump(generate_pests(), f, indent=2)
        
    with open(f"{base_path}/animals.json", "w") as f:
        json.dump(generate_animals(), f, indent=2)
        
    with open(f"{base_path}/inputs.json", "w") as f:
        json.dump(generate_inputs(), f, indent=2)
        
    with open(f"{base_path}/guides.json", "w") as f:
        json.dump(generate_guides(), f, indent=2)

    with open(f"{base_path}/plants.json", "w") as f:
        json.dump(generate_plants(), f, indent=2)
        
    print("Knowledge base generated successfully.")
