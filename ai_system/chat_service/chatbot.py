import json
import os
from duckduckgo_search import DDGS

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

from duckduckgo_search import DDGS
import requests
from bs4 import BeautifulSoup
import wikipedia

def fetch_page_summary(url: str):
    """Fetches the URL and returns a summary of the text content."""
    try:
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
        }
        response = requests.get(url, headers=headers, timeout=5)
        if response.status_code == 200:
            soup = BeautifulSoup(response.text, "html.parser")
            # Extract text from paragraphs
            paragraphs = soup.find_all("p")
            text_content = " ".join([p.get_text() for p in paragraphs])
            
            # Clean up whitespace
            text_content = " ".join(text_content.split())
            
            if len(text_content) > 100:
                return text_content[:400] + "..." # Return first 400 chars as summary
    except Exception as e:
        print(f"Error fetching {url}: {e}")
    return None

def search_web(query: str):
    """Performs a web search using DuckDuckGo, browses pages, and returns detailed summaries. Falls back to Wikipedia."""
    print(f"Searching DDG for: {query}")
    try:
        # region='us-en' for US English, safe_search='moderate', backend='lite'
        results = DDGS().text(query, region='us-en', backend='lite', max_results=10)
        
        filtered_results = []
        if results:
            for result in results:
                filtered_results.append(result)
                if len(filtered_results) >= 5:
                    break
        
        if filtered_results:
            response = f"I found some detailed information regarding '{query}':\n\n"
            for i, result in enumerate(filtered_results, 1):
                title = result['title']
                link = result['href']
                snippet = result['body']
                
                # Try to fetch more detailed summary from the page
                page_summary = fetch_page_summary(link)
                
                # Use page summary if available, otherwise fallback to snippet
                display_text = page_summary if page_summary else snippet
                
                response += f"{i}. **{title}**\n   {display_text}\n   [Read more]({link})\n\n"
            return response
            
        # Fallback to Wikipedia if DDG fails or filters everything
        print("Fallback to Wikipedia...")
        try:
            wiki_summary = wikipedia.summary(query, sentences=3)
            return f"I couldn't find web results, but here is what Wikipedia says about '{query}':\n\n{wiki_summary}\n\n[Read more on Wikipedia](https://en.wikipedia.org/wiki/{query.replace(' ', '_')})"
        except wikipedia.exceptions.DisambiguationError as e:
            return f"The term '{query}' is ambiguous. Did you mean: {', '.join(e.options[:5])}?"
        except wikipedia.exceptions.PageError:
            return "I couldn't find any specific information on the web or Wikipedia for that."
            
    except Exception as e:
        print(f"Search error: {e}")
        return "I encountered an error while searching the web. Please try again later."

def get_chat_response(message: str):
    message_lower = message.lower()
    
    # 1. Try Web Search First
    web_response = search_web(message)
    
    # Check if web search was successful
    is_web_success = "I found some detailed information" in web_response or "Wikipedia says" in web_response
    
    if is_web_success:
        return {"response": web_response}
        
    # 2. If Web Search failed or was irrelevant, Fallback to Local Knowledge Base
    print("Web search failed/irrelevant, falling back to Local KB...")
    
    # Search for specific KB items (Diseases, Pests, Animals, Inputs, Plants)
    for category, items in knowledge_base.items():
        if category == "guides": continue 
        
        for item in items:
            if item["name"].lower() in message_lower:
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

    # Search for Guides
    if "guides" in knowledge_base:
        guide_intents = ["how to", "grow", "plant", "cultivate", "guide", "care", "raising", "rearing"]
        # market_intents logic is less relevant now as web search is prioritized, but kept for fallback structure
        
        for guide in knowledge_base["guides"]:
            if guide["keywords"]:
                subject = guide["keywords"][0].lower()
                if subject in message_lower:
                     if any(intent in message_lower for intent in guide_intents) or len(message_lower.split()) <= 2:
                        return {"response": f"{guide['content']}"}
            
            if guide["title"].lower() in message_lower:
                return {"response": f"{guide['content']}"}

    # 3. Hardcoded / Fallback Responses
    responses = {
        "hello": "Hello! I'm your Mojave Farm Assistant. I can help you with crop guides, disease diagnosis, pest control, and livestock advice. Try asking 'How to grow Tomato' or about a specific pest.",
        "hi": "Hi there! Ready to help you with your farm. Ask me for a guide or about a specific problem.",
        "weather": "It looks like rain is expected later this week. Make sure your drainage is clear and sensitive crops are protected.",
    }
    
    for key, response in responses.items():
        if key in message_lower:
            return {"response": response}
            
    # 4. If all else fails, return the Web Search result (even if it was an error/filtered message)
    # This lets the user know we tried but couldn't find anything.
    return {"response": web_response}