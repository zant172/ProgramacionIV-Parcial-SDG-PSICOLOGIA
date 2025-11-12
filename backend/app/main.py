from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine
from . import models
from .routes import patients, appointments

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Sistema de Gestión de Psicóloga")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(patients.router)
app.include_router(appointments.router)

@app.get("/")
def read_root():
    return {"message": "Sistema de Gestión de Psicóloga API"}