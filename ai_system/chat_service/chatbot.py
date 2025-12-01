import json
import os

# Load knowledge base
KB_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "knowledge_base")

def load_kb():
    kb = {}
    try:
        with open(os.path.join(KB_PATH, "diseases.json"), "r") as f:
            kb["diseases"] = json.load(f)
        with open(os.path.join(KB_PATH, "pests.json"), "r") as f:
            kb["pests"] = json.load(f)
        with open(os.path.join(KB_PATH, "animals.json"), "r") as f:
            kb["animals"] = json.load(f)
        with open(os.path.join(KB_PATH, "inputs.json"), "r") as f:
            kb["inputs"] = json.load(f)
        
        # Load guides if available
        guides_path = os.path.join(KB_PATH, "guides.json")
        if os.path.exists(guides_path):
            with open(guides_path, "r") as f:
                kb["guides"] = json.load(f)
        else:
            kb["guides"] = []

        # Load plants if available
        plants_path = os.path.join(KB_PATH, "plants.json")
        if os.path.exists(plants_path):
            with open(plants_path, "r") as f:
                kb["plants"] = json.load(f)
        else:
            kb["plants"] = []

    except Exception as e:
        print(f"Error loading KB: {e}")
    return kb

knowledge_base = load_kb()

def get_chat_response(message: str):
    message = message.lower()
    
    # 1. Search for specific KB items (Diseases, Pests, Animals, Inputs, Plants)
    # This takes priority as it answers specific questions
    for category, items in knowledge_base.items():
        if category == "guides": continue 
        
        for item in items:
            if item["name"].lower() in message:
                if category == "diseases":
                    return {"response": f"**{item['name']}**\n*Symptoms:* {item['symptoms']}\n*Treatment:* {item['treatment']}\n*Prevention:* {item['prevention']}"}
                elif category == "pests":
                    return {"response": f"**{item['name']}**\n*Damage:* {item['damage']}\n*Control:* {item['control']}"}
                elif category == "animals":
                    return {"response": f"**{item['name']}**\n*Purpose:* {item['purpose']}\n*Care:* {item['care']}\n*Diet:* {item['diet']}"}
                elif category == "inputs":
                    return {"response": f"**{item['name']}**\n*Usage:* {item['usage']}\n*Method:* {item.get('method_of_administration', 'N/A')}\n*Safety:* {item['safety']}"}
                elif category == "plants":
                    return {"response": f"**{item['name']}**\n*Type:* {item['type']}\n*Maturity:* {item['days_to_maturity']} days\n*Optimal Temp:* {item['optimal_temp']}\n*Water:* {item['water_requirement']}"}

    # 2. Search for Guides
    # If no specific item found, look for a relevant guide
    if "guides" in knowledge_base:
        for guide in knowledge_base["guides"]:
            # Check if the main subject (first keyword) is in the message
            # e.g., "tomato" in "how to grow tomato"
            if guide["keywords"]:
                subject = guide["keywords"][0].lower()
                if subject in message:
                     return {"response": f"{guide['content']}"}
            
            # Also check for exact title match or strong keyword overlap
            # Useful for "IPM", "Soil Testing"
            if guide["title"].lower() in message:
                return {"response": f"{guide['content']}"}

    # 3. Hardcoded / Fallback Responses
    responses = {
        "hello": "Hello! I'm your Mojave Farm Assistant. I can help you with crop guides, disease diagnosis, pest control, and livestock advice. Try asking 'How to grow Tomato' or about a specific pest.",
        "hi": "Hi there! Ready to help you with your farm. Ask me for a guide or about a specific problem.",
        "weather": "It looks like rain is expected later this week. Make sure your drainage is clear and sensitive crops are protected.",
        "maize": "Maize grows best in well-drained, loamy soil with a pH of 6.0-7.5. Watch out for Maize Streak Virus and Fall Armyworm.",
        "corn": "Corn (Maize) needs plenty of nitrogen. If leaves are yellowing, consider a top dressing of CAN or Urea.",
        "cow": "For dairy cows, ensure they have plenty of clean water (at least 60L/day) and a balanced diet with good forage.",
        "milk": "To improve milk production, ensure consistent feeding times and minimize stress. Check for mastitis regularly.",
        "tomato": "Tomatoes love sun but hate wet feet. Water at the base to prevent fungal diseases like Blight.",
        "blight": "Blight is a common fungal disease. Remove affected leaves immediately and consider a copper-based fungicide.",
        "pest": "Integrated Pest Management (IPM) is best. Encourage natural predators, rotate crops, and use pesticides only as a last resort.",
        "fertilizer": "Soil testing is the best way to know what fertilizer you need. Generally, NPK is good for starting, and CAN for top dressing.",
        "water": "Drip irrigation is the most efficient method. It saves water and reduces weed growth.",
        "default": "I'm not sure about that specific topic yet. I can help with Guides (e.g., 'How to grow Maize'), Diseases, Pests, and Inputs. Try rephrasing your question!"
    }
    
    for key, response in responses.items():
        if key in message:
            return {"response": response}
            
    return {"response": responses["default"]}