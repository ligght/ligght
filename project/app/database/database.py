import uuid
from sqlalchemy.orm import Session
import datetime
from .models import Base, User, CarOffer, Review, engine, SessionLocal

# Функция для создания таблиц и добавления данных
def init_db():
    """
    Создает таблицы в базе данных и заполняет их начальными данными.
    """
    # Удаляем и создаем все таблицы заново для чистого старта
    print("🗑️ Удаление существующих таблиц...")
    Base.metadata.drop_all(bind=engine)
    print("✅ Таблицы удалены.")
    
    print("🛠️ Создание новых таблиц...")
    Base.metadata.create_all(bind=engine)
    print("✅ Таблицы созданы.")

    db: Session = SessionLocal()
    try:
        # Создание 5 пользователей
        print("👤 Создание 5 пользователей...")
        users = [
            User(
                id=str(uuid.uuid4()),
                email="admin@example.com",
                password="adminpassword",
                nickname="Admin User",
                isAdmin=True,
                avatar="https://i.pravatar.cc/150?u=admin"
            ),
            User(
                id=str(uuid.uuid4()),
                email="user1@example.com",
                password="password1",
                nickname="Василий",
                avatar="https://i.pravatar.cc/150?u=user1"
            ),
            User(
                id=str(uuid.uuid4()),
                email="user2@example.com",
                password="password2",
                nickname="Елена",
                avatar="https://i.pravatar.cc/150?u=user2"
            ),
            User(
                id=str(uuid.uuid4()),
                email="user3@example.com",
                password="password3",
                nickname="Иван",
                avatar="https://i.pravatar.cc/150?u=user3"
            ),
            User(
                id=str(uuid.uuid4()),
                email="user4@example.com",
                password="password4",
                nickname="Ольга",
                avatar="https://i.pravatar.cc/150?u=user4"
            )
        ]
        db.add_all(users)
        db.commit()

        # Создание 5 объявлений
        print("🚗 Создание 5 объявлений...")
        car_offers = [
            CarOffer(
                id=str(uuid.uuid4()),
                brand="BMW",
                model="X5",
                year=2020,
                price=4500000.0,
                odometer=35000,
                power=340,
                bodyType="SUV",
                drive="AWD",
                images='["https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop"]',
                ownerId=users[1].id,
                status="open",
                description="Отличное состояние, полный сервис.",
                transmission="Automatic",
                fuelType="Gasoline",
                color="Black",
                location="Moscow, Russia"
            ),
            CarOffer(
                id=str(uuid.uuid4()),
                brand="Toyota",
                model="Camry",
                year=2019,
                price=2200000.0,
                odometer=45000,
                power=203,
                bodyType="Sedan",
                drive="FWD",
                images='["https://images.unsplash.com/photo-1621590490-67215359b32e?w=400&h=300&fit=crop"]',
                ownerId=users[2].id,
                status="open",
                description="Надежный и экономичный автомобиль.",
                transmission="Automatic",
                fuelType="Gasoline",
                color="White",
                location="Saint Petersburg, Russia"
            ),
            CarOffer(
                id=str(uuid.uuid4()),
                brand="Mercedes",
                model="C-Class",
                year=2021,
                price=3800000.0,
                odometer=20000,
                power=255,
                bodyType="Sedan",
                drive="RWD",
                images='["https://images.unsplash.com/photo-1624647363659-573523f669a8?w=400&h=300&fit=crop"]',
                ownerId=users[1].id,
                status="sold",
                description="Как новый, в идеальном состоянии.",
                transmission="Automatic",
                fuelType="Gasoline",
                color="Grey",
                location="Kazan, Russia"
            ),
            CarOffer(
                id=str(uuid.uuid4()),
                brand="Audi",
                model="A4",
                year=2018,
                price=1800000.0,
                odometer=75000,
                power=190,
                bodyType="Sedan",
                drive="FWD",
                images='["https://images.unsplash.com/photo-1616801931362-7935f8a02c34?w=400&h=300&fit=crop"]',
                ownerId=users[3].id,
                status="open",
                description="Свежий, ухоженный автомобиль, один владелец.",
                transmission="Automatic",
                fuelType="Diesel",
                color="Blue",
                location="Yekaterinburg, Russia"
            ),
            CarOffer(
                id=str(uuid.uuid4()),
                brand="Lada",
                model="Vesta",
                year=2022,
                price=1100000.0,
                odometer=15000,
                power=106,
                bodyType="Sedan",
                drive="FWD",
                images='["https://images.unsplash.com/photo-1624647363659-573523f669a8?w=400&h=300&fit=crop"]',
                ownerId=users[4].id,
                status="open",
                description="Надежный бюджетный вариант, для города самое то.",
                transmission="Manual",
                fuelType="Gasoline",
                color="Red",
                location="Nizhny Novgorod, Russia"
            )
        ]
        db.add_all(car_offers)
        db.commit()

        # Создание 5 отзывов
        print("⭐ Создание 5 отзывов...")
        reviews = [
            Review(
                id=str(uuid.uuid4()),
                fromUserId=users[1].id,
                toUserId=users[2].id,
                offerId=car_offers[1].id,
                offerTitle=f'{car_offers[1].brand} {car_offers[1].model} {car_offers[1].year}',
                rating=5,
                comment="Отличный продавец, всё чётко и быстро!",
                photos='[]'
            ),
            Review(
                id=str(uuid.uuid4()),
                fromUserId=users[2].id,
                toUserId=users[1].id,
                offerId=car_offers[0].id,
                offerTitle=f'{car_offers[0].brand} {car_offers[0].model} {car_offers[0].year}',
                rating=4,
                comment="Машина в хорошем состоянии, но пришлось немного подождать.",
                photos='[]'
            ),
            Review(
                id=str(uuid.uuid4()),
                fromUserId=users[3].id,
                toUserId=users[4].id,
                offerId=car_offers[4].id,
                offerTitle=f'{car_offers[4].brand} {car_offers[4].model} {car_offers[4].year}',
                rating=5,
                comment="Продавец был очень вежлив, помог с оформлением. Рекомендую!",
                photos='[]'
            ),
            Review(
                id=str(uuid.uuid4()),
                fromUserId=users[4].id,
                toUserId=users[3].id,
                offerId=car_offers[3].id,
                offerTitle=f'{car_offers[3].brand} {car_offers[3].model} {car_offers[3].year}',
                rating=3,
                comment="В описании было указано одно, по факту оказалось другое.",
                photos='[]'
            ),
            Review(
                id=str(uuid.uuid4()),
                fromUserId=users[0].id,
                toUserId=users[1].id,
                offerId=car_offers[0].id,
                offerTitle=f'{car_offers[3].brand} {car_offers[3].model} {car_offers[3].year}',
                rating=5,
                comment="Профессиональный подход и широкий выбор.",
                photos='[]'
            )
        ]
        db.add_all(reviews)
        db.commit()
        
        print("✅ Заполнение базы данных успешно завершено!")

    except Exception as e:
        print(f"❌ Произошла ошибка: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    init_db()