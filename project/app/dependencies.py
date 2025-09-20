from fastapi import HTTPException, Depends
from typing import Dict, Any
from sqlalchemy.orm import Session
from .database.models import User


# Иммитация функции получения текущего пользователя
# В реальном приложении здесь будет логика получения пользователя из JWT токена
def get_current_user_mock() -> Dict[str, Any]:
    # Для демонстрации, возвращаем админа по умолчанию
    db: Session = next(get_db())
    users = db.query(User).all()
    admin_user = next((user for user in users if user.isAdmin), None)
    if not admin_user:
        raise HTTPException(status_code=401, detail="Admin user not found in mock data")
    return admin_user

def require_admin(current_user: dict = Depends(get_current_user_mock)):
    if not current_user.isAdmin:
        raise HTTPException(status_code=403, detail="Admin access required")
    return current_user

from sqlalchemy.orm import Session
from .database.models import SessionLocal

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()