from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field
from pymongo import MongoClient
from datetime import datetime
from typing import Optional, List
import os
from dotenv import load_dotenv
import uuid

load_dotenv()

app = FastAPI(title="Carwash API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017/carwash")
client = MongoClient(MONGO_URL)
db = client.get_database()
bookings_collection = db["bookings"]

# Models
class BookingCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=7, max_length=20)
    email: EmailStr
    service: str = Field(..., min_length=2, max_length=100)
    date: str = Field(..., min_length=10, max_length=10)
    vehicle_type: Optional[str] = Field(None, max_length=100)
    message: Optional[str] = Field(None, max_length=500)

class Booking(BookingCreate):
    id: str
    created_at: str
    status: str = "pending"

# API Endpoints
@app.get("/")
def read_root():
    return {"message": "Carwash API is running", "version": "1.0.0"}

@app.get("/api/health")
def health_check():
    try:
        # Test MongoDB connection
        client.admin.command('ping')
        return {"status": "healthy", "database": "connected"}
    except Exception as e:
        raise HTTPException(status_code=503, detail=f"Service unhealthy: {str(e)}")

@app.post("/api/bookings", response_model=dict)
def create_booking(booking: BookingCreate):
    try:
        booking_dict = booking.model_dump()
        booking_dict["id"] = str(uuid.uuid4())
        booking_dict["created_at"] = datetime.now().isoformat()
        booking_dict["status"] = "pending"
        
        result = bookings_collection.insert_one(booking_dict)
        
        if result.inserted_id:
            return {
                "success": True,
                "message": "Booking created successfully",
                "booking_id": booking_dict["id"]
            }
        else:
            raise HTTPException(status_code=500, detail="Failed to create booking")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/bookings", response_model=List[dict])
def get_bookings():
    try:
        bookings = list(bookings_collection.find({}, {"_id": 0}).sort("created_at", -1))
        return bookings
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/bookings/{booking_id}", response_model=dict)
def get_booking(booking_id: str):
    try:
        booking = bookings_collection.find_one({"id": booking_id}, {"_id": 0})
        if not booking:
            raise HTTPException(status_code=404, detail="Booking not found")
        return booking
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
