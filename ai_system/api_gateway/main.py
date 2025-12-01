from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

# Import services (simulated microservice calls)
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from plant_service.model import PlantDiseaseModel
from animal_service.inference import analyze_symptoms
from input_service.recommendations import get_recommendations
from predictive_service.analytics import predict_yield, get_pest_alerts
from suitability_service.planner import analyze_suitability
from chat_service.chatbot import get_chat_response

app = FastAPI(title="Mojave Smart Farm API Gateway")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

# Initialize models
plant_model = PlantDiseaseModel()

# Data Models
# PlantDiagnosisRequest removed as we use UploadFile now

class AnimalDiagnosisRequest(BaseModel):
    symptoms: List[str]

class InputRecommendationRequest(BaseModel):
    diagnosis: str
    crop_stage: Optional[str] = "Any"

class YieldPredictionRequest(BaseModel):
    crop: str
    acreage: float

class SuitabilityRequest(BaseModel):
    soil_type: str
    rainfall: str
    location: str

class ChatRequest(BaseModel):
    message: str

# Endpoints

@app.get("/")
async def root():
    return {"message": "Welcome to Mojave Smart Farm API System"}

from fastapi import File, UploadFile

@app.post("/diagnose/plant")
async def diagnose_plant(file: UploadFile = File(...)):
    image_data = await file.read()
    result = plant_model.predict(image_data)
    return result

@app.post("/diagnose/animal")
async def diagnose_animal(request: AnimalDiagnosisRequest):
    result = analyze_symptoms(request.symptoms)
    return result

@app.post("/recommend/input")
async def recommend_input(request: InputRecommendationRequest):
    result = get_recommendations(request.diagnosis, request.crop_stage)
    return result

@app.post("/predict/yield")
async def predict_crop_yield(request: YieldPredictionRequest):
    result = predict_yield(request.crop, request.acreage)
    return result

@app.post("/plan/suitability")
async def plan_suitability(request: SuitabilityRequest):
    suitability = analyze_suitability(request.soil_type, request.rainfall)
    alerts = get_pest_alerts(request.location)
    return {"suitability": suitability, "active_alerts": alerts}

@app.post("/chat")
async def chat(request: ChatRequest):
    return get_chat_response(request.message)

@app.get("/health")
async def health_check():
    return {"status": "healthy", "services": "all_operational"}
