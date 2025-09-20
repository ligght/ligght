from fastapi import APIRouter, HTTPException,Request
from typing import List
from sqlalchemy.orm import Session
from fastapi import Depends
from ..dependencies import get_db
from ..database.models import CarOffer
from ..schemas import CarOffers, Review
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import desc
from ..templates import jinja_templates
from fastapi.responses import HTMLResponse
import logging

logger = logging.getLogger(__name__)

# Создание маршрутизатора с префиксом и тегами
router = APIRouter(prefix="/cars")
''''@classmethod

async def find_cars(cls,**car_data):
    async with async_sessionmaker() as session:
        car_data = "SELECT * FROM cars LIMIT 5"
        query = select(cls.models)

'''



# Пока оставим этот эндпоинт, но он выглядит некорректно
@router.get("/{carOffer_id}", response_model=CarOffers)
async def get_car_by_id(carOffer_id: str, db: Session = Depends(get_db)):
    """
    Получение информации о конкретном автомобиле по его ID.
    """
    existing_car = db.query(CarOffer).filter(CarOffer.id == carOffer_id).first()
    if not existing_car:
        raise HTTPException(status_code=404, detail="Car not found")
    # Возвращаем найденную машину.
    return existing_car