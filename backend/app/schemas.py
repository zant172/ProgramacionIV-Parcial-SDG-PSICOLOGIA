from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class PatientBase(BaseModel):
    name: str
    email: EmailStr
    phone: str

class PatientCreate(PatientBase):
    pass

class Patient(PatientBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class AppointmentBase(BaseModel):
    patient_id: int
    date: datetime
    notes: Optional[str] = None
    status: str = "scheduled"

class AppointmentCreate(AppointmentBase):
    pass

class Appointment(AppointmentBase):
    id: int

    class Config:
        from_attributes = True
    