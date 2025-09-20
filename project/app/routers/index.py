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
from ..database.database import init_db
from ..templates import jinja_templates


router = APIRouter()

@router.get("/", response_class= HTMLResponse)
async def root(request: Request, db: Session = Depends(get_db)):
    init_db()
    carOffer = db.query(CarOffer).all()
    last_carOffers = db.query(CarOffer).order_by(desc(CarOffer.createdAt)).limit(5).all()
    brands = db.query(CarOffer.brand).distinct().all()
    brands = [b[0] for b in brands]
    bodies = db.query(CarOffer.bodyType).distinct().all()  
    bodies = [m[0] for m in bodies]
    drives = db.query(CarOffer.drive).distinct().all()
    drives = [d[0] for d in drives]
    """
    Получение всех объявлений о продаже автомобилей.
    """
    # Исправлено: теперь возвращает данные, а не печатает их
    return jinja_templates.TemplateResponse("index.html",
                                            {"request":request,"message":"The latest offers have been loaded successfully", 
                                             "last_carOffers":last_carOffers, "brands":brands,"drives":drives,"bodies":bodies,"carOffer":carOffer,
                                             "cars_count":len(carOffer)})

@router.get("/index")
async def root(request: Request, db: Session = Depends(get_db)):
    carOffer = db.query(CarOffer).all()
    last_carOffers = db.query(CarOffer).order_by(desc(CarOffer.createdAt)).limit(5).all()
    brands = db.query(CarOffer.brand).distinct().all()
    brands = [b[0] for b in brands]
    bodies = db.query(CarOffer.bodyType).distinct().all()  
    bodies = [m[0] for m in bodies]
    drives = db.query(CarOffer.drive).distinct().all()
    drives = [d[0] for d in drives]




    """
    Получение всех объявлений о продаже автомобилей.
    """
    # Исправлено: теперь возвращает данные, а не печатает их
    return jinja_templates.TemplateResponse("index.html", 
                                            {"request":request,"message":"The latest offers have been loaded successfully", 
                                             "last_carOffers":last_carOffers, "brands":brands,"drives":drives,"bodies":bodies, "carOffer":carOffer,
                                             "cars_count":len(carOffer)})


@router.get("/calculator")
async def calculator(request: Request):
    return jinja_templates.TemplateResponse("calculator.html", {"request": request})

@router.get("/register")
async def register(request: Request):
    return jinja_templates.TemplateResponse("register.html", {"request": request})
@router.get("/account")
async def account(request: Request):
    return jinja_templates.TemplateResponse("account.html", {"request": request})
@router.get("/admin")
async def admin_page(request: Request):
    return jinja_templates.TemplateResponse("admin.html", {"request": request})
@router.get("/user-profile")
async def user_profile(request: Request):
    return jinja_templates.TemplateResponse("user-profile.html", {"request": request})    
