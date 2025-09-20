from sqlalchemy import create_engine, Column, Integer, String, Boolean, DateTime, Float, ARRAY, ForeignKey
from sqlalchemy.orm import declarative_base, relationship, sessionmaker
import datetime

# Создаем базу данных SQLite. db.db будет создан в папке database
engine = create_engine("sqlite:///app/database/db.db")
Base = declarative_base()

# Определяем модели
class User(Base):
    __tablename__ = 'users'
    id = Column(String, primary_key=True)
    email = Column(String, unique=True, nullable=False)
    password = Column(String, nullable=False)
    nickname = Column(String, nullable=False)
    avatar = Column(String)
    isAdmin = Column(Boolean, default=False)
    status = Column(String, default="pending")
    bio = Column(String)
    phone = Column(String)
    location = Column(String)
    joinDate = Column(DateTime, default=datetime.datetime.now)

    offers = relationship("CarOffer", back_populates="owner")
    reviews_received = relationship("Review", foreign_keys="Review.toUserId", back_populates="to_user")
    reviews_given = relationship("Review", foreign_keys="Review.fromUserId", back_populates="from_user")

class CarOffer(Base):
    __tablename__ = 'car_offers'
    id = Column(String, primary_key=True)
    brand = Column(String,nullable = False)
    model = Column(String, nullable = False)
    year = Column(Integer)
    price = Column(Float, nullable = False)
    odometer = Column(Integer)
    power = Column(Integer,nullable = False)
    bodyType = Column(String)
    drive = Column(String)
    images = Column(String) # Будем хранить как JSON-строку или простой строкой
    ownerId = Column(String, ForeignKey('users.id'),nullable = False)
    status = Column(String,default = "pending",nullable= False)
    createdAt = Column(DateTime, default=datetime.datetime.now)
    description = Column(String)
    transmission = Column(String)
    fuelType = Column(String)
    color = Column(String)
    location = Column(String)

    owner = relationship("User", back_populates="offers")

class Review(Base):
    __tablename__ = 'reviews'
    id = Column(String, primary_key=True)
    fromUserId = Column(String, ForeignKey('users.id'))
    toUserId = Column(String, ForeignKey('users.id'))
    offerId = Column(String, nullable=False)
    offerTitle = Column(String)
    rating = Column(Integer, nullable=False)
    comment = Column(String)
    photos = Column(String)
    createdAt = Column(DateTime, default=datetime.datetime.now)

    from_user = relationship("User", foreign_keys=[fromUserId], back_populates="reviews_given")
    to_user = relationship("User", foreign_keys=[toUserId], back_populates="reviews_received")

# Создаем таблицы в базе данных
def create_db_and_tables():
    Base.metadata.create_all(bind=engine)

# Создаем сессию для взаимодействия с базой данных
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)