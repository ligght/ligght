from fastapi import APIRouter, HTTPException, Depends,Request,Body
from fastapi.responses import HTMLResponse

from ..database.models import User, CarOffer, Review
from ..dependencies import get_db
from sqlalchemy.orm import Session
from ..templates import jinja_templates



from ..schemas import UserCreate, UserLogin, UserProfile
import uuid

router = APIRouter(prefix="/users", tags=["users"])

@router.post("/register")
async def register_user(user_data = Body(), db: Session = Depends(get_db)):
    print(type(user_data),user_data)
    if type(user_data) ==str:
        user_data = str(user_data)[2:-1].replace('%40','@').split('&')
        info = {}
        print(user_data)
        for user in user_data:
            key,value = user.split('=')
            info.update({key:value})

        print(info)
    else:
        info = user_data
        
    existing_user = db.query(User).filter(User.email == info['email']).first()
    if existing_user:
        raise HTTPException(status_code=409, detail="Email already registered")
    
    new_user = User(
        id=str(uuid.uuid4()),
        email=info['email'],
        password=info['password'],  # В реальном приложении пароль должен быть захеширован
        nickname=info['nickname'],
        isAdmin=False,
        status="pending",
        #avatar=user_data.avatar or f"https://i.pravatar.cc/150?u={user_data.email}"
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    #db.refresh(new_user)
    return {"request":{},"message": "Registration successful","user":new_user}
#jinja_templates.TemplateResponse("account.html", {"request": {}, "user": new_user})#get_user_profile(new_user.id)#{"message": "User registered successfully", "user": new_user}

@router.post("/login")
async def login_user(user_data: UserLogin,db: Session = Depends(get_db)):
    users = db.query(User).all()
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if not existing_user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    if existing_user.status == "blocked":
        raise HTTPException(status_code=403, detail="YOUR ACCOUNT WAS BLOCKED DUE TO SUSPICIOUS ACTIVITY")
    
    # В реальном приложении здесь будет генерация JWT токена
    return {"message": "Login successful", "user": existing_user}


@router.get("/{user_id}", response_model=UserProfile)
async def get_user_profile(user_id: str,db: Session = Depends(get_db)):
    users = db.query(User).all()
    user = next((u for u in users if u.id == user_id), None)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return jinja_templates.TemplateResponse("account", {"request": {}, "user": user})

@router.get("/{user_id}/cars")
async def get_user_cars(user_id: str,db: Session = Depends(get_db)):
    cars = db.query(CarOffer).all()
    user_cars = [c for c in cars if c.ownerId == user_id]
    return user_cars

@router.get("/{user_id}/reviews")
async def get_reviews_for_user(user_id: str,db: Session = Depends(get_db)):
    reviews = db.query(Review).all()
    user_reviews = [r for r in reviews if r["toUserId"] == user_id]
    return user_reviews



