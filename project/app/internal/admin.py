from fastapi import APIRouter, Depends, HTTPException,Request
from ..database.models import User, CarOffer
from ..dependencies import require_admin,get_db
from ..schemas import CarOffers, UserProfile
from sqlalchemy.orm import Session
from ..templates import jinja_templates

router = APIRouter(prefix="/admin", tags=["admin"], dependencies=[Depends(require_admin)])

@router.get("")
async def get_service_info(request = Request,db: Session = Depends(get_db)):
    users = db.query(User)
    carOffers = db.query(CarOffer)
    user_moderation = users.filter(User.status == "pending")
    carOffer_moderation = carOffers.filter(CarOffer.status == 'pending')

    return jinja_templates.TemplateResponse("admin.html",{"request":{},"users_count":users.count(),
            "carOffers_count":carOffers.count(),
            "user_moderation":user_moderation.count(),
            "carOffer_moderation":carOffer_moderation.count()})




@router.post("/block_user/{user_id}")
async def block_user(user_id: str,db: Session = Depends(get_db)):
    users = db.query(User).all()
    user = next((u for u in users if u["id"] == user_id), None)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    user["isBlocked"] = True
    return {"message": "User blocked successfully", "user_id": user_id}

@router.delete("/delete_car/{car_id}")
async def delete_car(car_id: str,db: Session = Depends(get_db)):
    cars = db.query(CarOffer).all()
    initial_len = len(cars)
    cars = [c for c in cars if c["id"] != car_id]
    if len(cars) == initial_len:
        raise HTTPException(status_code=404, detail="Car not found")
    return {"message": "Car deleted successfully", "car_id": car_id}