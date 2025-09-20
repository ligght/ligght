from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers.users import router as users_router
from .routers.items import router as items_router
from .internal.admin import router as admin_router
from .routers.index import router as index_router
from .internal import admin
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi import Request
from .database.database import init_db
from .templates import jinja_templates

app = FastAPI(title="AutoShop API", description="API for a car marketplace application")

# Настройка CORS для разрешения запросов с вашего фронтенда
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Разрешить все источники (для разработки)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/static", StaticFiles(directory="app/templates/static"), name="static")

# Настройка шаблонов (для рендеринга HTML)
templates = Jinja2Templates(directory="app/templates")

# Подключение маршрутизаторов
app.include_router(users_router)
app.include_router(items_router)
app.include_router(admin_router)
app.include_router(index_router)

