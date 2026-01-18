import uuid
from datetime import datetime
from typing import Dict, List, Optional

class User:
    """User model for storing user information"""
    def __init__(self, name: str, email: str, phone: str, password_hash: str):
        self.id = str(uuid.uuid4())
        self.name = name
        self.email = email
        self.phone = phone
        self.password_hash = password_hash
        self.created_at = datetime.now()
    
    def to_dict(self, include_password=False):
        data = {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "phone": self.phone,
            "created_at": self.created_at.isoformat()
        }
        if include_password:
            data["password_hash"] = self.password_hash
        return data


class Service:
    """Service model for salon services"""
    def __init__(self, name: str, category: str, description: str, duration_minutes: int, price: float):
        self.id = str(uuid.uuid4())
        self.name = name
        self.category = category
        self.description = description
        self.duration_minutes = duration_minutes
        self.price = price
    
    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "category": self.category,
            "description": self.description,
            "duration_minutes": self.duration_minutes,
            "price": self.price
        }


class Appointment:
    """Appointment model for booking appointments"""
    def __init__(self, user_id: str, service_id: str, date: str, time: str, status: str = "confirmed"):
        self.id = str(uuid.uuid4())
        self.user_id = user_id
        self.service_id = service_id
        self.date = date  # Format: YYYY-MM-DD
        self.time = time  # Format: HH:MM
        self.status = status  # confirmed, pending, completed, cancelled
        self.created_at = datetime.now()
    
    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "service_id": self.service_id,
            "date": self.date,
            "time": self.time,
            "status": self.status,
            "created_at": self.created_at.isoformat()
        }


class Database:
    """In-memory database for storing users, services, and appointments"""
    def __init__(self):
        self.users: Dict[str, User] = {}
        self.services: Dict[str, Service] = {}
        self.appointments: Dict[str, Appointment] = {}
        self._init_services()
    
    def _init_services(self):
        """Initialize with Eva Aesthetics services"""
        services_data = [
            # Hair Services
            ("Haircut", "Hair", "Precision cut with consultation", 60, 500),
            ("Hair Coloring", "Hair", "Full color service", 60, 1500),
            ("Hair Spa", "Hair", "Deep conditioning treatment", 60, 800),
            ("Blowdry", "Hair", "Styling & blowdry", 60, 400),
            # Skincare Services
            ("Facial (Basic)", "Skincare", "Cleanse, exfoliate, moisturize", 60, 1000),
            ("Facial (Luxury)", "Skincare", "Advanced with serums & masks", 60, 2000),
            ("Chemical Peel", "Skincare", "Deep exfoliation treatment", 60, 1200),
            # Nails Services
            ("Manicure", "Nails", "Hand & nail care", 60, 600),
            ("Pedicure", "Nails", "Foot & nail care", 60, 700),
            ("Nail Extensions", "Nails", "Gel/acrylic extensions", 60, 1500),
            # Makeup Services
            ("Makeup Application", "Makeup", "Daily/Party makeup", 60, 1500),
            ("Bridal Makeup", "Makeup", "Full bridal package", 60, 3000),
            # Waxing Services
            ("Body Waxing", "Waxing", "Legs, arms, underarms", 60, 600),
            ("Facial Waxing", "Waxing", "Eyebrows, upper lip, chin", 60, 400),
        ]
        
        for name, category, description, duration, price in services_data:
            service = Service(name, category, description, duration, price)
            self.services[service.id] = service
    
    def add_user(self, user: User):
        """Add user to database"""
        self.users[user.id] = user
    
    def get_user_by_id(self, user_id: str) -> Optional[User]:
        """Get user by ID"""
        return self.users.get(user_id)
    
    def get_user_by_email(self, email: str) -> Optional[User]:
        """Get user by email"""
        for user in self.users.values():
            if user.email == email:
                return user
        return None
    
    def get_all_services(self) -> List[Service]:
        """Get all services"""
        return list(self.services.values())
    
    def get_service_by_id(self, service_id: str) -> Optional[Service]:
        """Get service by ID"""
        return self.services.get(service_id)
    
    def add_appointment(self, appointment: Appointment):
        """Add appointment to database"""
        self.appointments[appointment.id] = appointment
    
    def get_appointments_by_user(self, user_id: str) -> List[Appointment]:
        """Get all appointments for a user"""
        return [apt for apt in self.appointments.values() if apt.user_id == user_id]
    
    def get_appointment_by_id(self, appointment_id: str) -> Optional[Appointment]:
        """Get appointment by ID"""
        return self.appointments.get(appointment_id)
    
    def get_appointments_by_date_and_service(self, date: str, service_id: str) -> List[Appointment]:
        """Get all appointments for a specific date and service"""
        return [apt for apt in self.appointments.values() 
                if apt.date == date and apt.service_id == service_id and apt.status != "cancelled"]
    
    def update_appointment(self, appointment_id: str, **kwargs):
        """Update appointment fields"""
        if appointment_id in self.appointments:
            for key, value in kwargs.items():
                if hasattr(self.appointments[appointment_id], key):
                    setattr(self.appointments[appointment_id], key, value)
    
    def cancel_appointment(self, appointment_id: str):
        """Cancel appointment"""
        if appointment_id in self.appointments:
            self.appointments[appointment_id].status = "cancelled"
