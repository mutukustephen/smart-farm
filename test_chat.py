import sys
import os

# Add the project root to the python path
sys.path.append(os.getcwd())

from ai_system.chat_service.chatbot import get_chat_response, load_kb

# Reload KB to ensure guides are loaded
load_kb()

def test_chat():
    print("=== Mojave Smart Farm AI Chatbot Test ===\n")
    
    scenarios = {
        "Greetings": ["Hello", "Hi there"],
        "Crop Guides": ["How to grow Maize", "How to grow Cotton"],
        "Animal Guides": ["Guide for raising Cows", "Raising Chickens"],
        "General Guides": ["What is IPM?", "Soil Testing Guide"],
        "Specific Plants (New Data)": ["Early Maturing Maize", "Drought Resistant Sorghum", "Red Tomato"],
        "Diseases": ["Tomato Early Blight", "Mango Anthracnose"],
        "Inputs & Methods": ["FarmGrow Pesticide", "YieldMax Fertilizer"],
        "General Advice": ["Advice on Tomato Blight"]
    }
    
    for category, queries in scenarios.items():
        print(f"--- {category} ---")
        for message in queries:
            print(f"User: {message}")
            response = get_chat_response(message)
            print(f"Bot: {response['response']}")
            print("")
        print("-" * 30)

if __name__ == "__main__":
    test_chat()
