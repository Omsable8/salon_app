import hashlib
from datetime import datetime, timedelta, time
from typing import List

# Salon hours and availability settings
SALON_OPEN_HOUR = 10  # 10 AM
SALON_CLOSE_HOUR = 18  # 6 PM
SLOT_DURATION_MINUTES = 60
CLOSED_DAYS = [6, 7]  # Sunday (6), Monday (7) in Python's weekday()

def hash_password(password: str) -> str:
    """Simple password hashing using SHA256"""
    return hashlib.sha256(password.encode()).hexdigest()

def verify_password(password: str, password_hash: str) -> bool:
    """Verify password against hash"""
    return hash_password(password) == password_hash

def get_available_slots(date_str: str, booked_times: List[str]) -> List[str]:
    """
    Get available time slots for a given date
    date_str: YYYY-MM-DD format
    booked_times: list of already booked times in HH:MM format
    """
    try:
        date = datetime.strptime(date_str, "%Y-%m-%d")
    except ValueError:
        return []
    
    # Check if salon is closed on this day
    if date.weekday() in CLOSED_DAYS:
        return []
    
    # Check if date is in the past
    if date.date() < datetime.now().date():
        return []
    
    available_slots = []
    current_hour = SALON_OPEN_HOUR
    
    while current_hour < SALON_CLOSE_HOUR:
        time_str = f"{current_hour:02d}:00"
        if time_str not in booked_times:
            available_slots.append(time_str)
        current_hour += 1
    
    return available_slots

def is_valid_email(email: str) -> bool:
    """Basic email validation"""
    return "@" in email and "." in email.split("@")[1]

def is_valid_phone(phone: str) -> bool:
    """Basic phone validation"""
    return len(phone.replace(" ", "").replace("-", "")) >= 10

def validate_appointment_input(date: str, time: str) -> tuple[bool, str]:
    """Validate appointment date and time"""
    try:
        appointment_date = datetime.strptime(date, "%Y-%m-%d")
        appointment_time = datetime.strptime(time, "%H:%M")
    except ValueError:
        return False, "Invalid date or time format"
    
    # Check if date is not in past
    if appointment_date.date() < datetime.now().date():
        return False, "Cannot book appointments in the past"
    
    # Check if day is not closed
    if appointment_date.weekday() in CLOSED_DAYS:
        return False, "Salon is closed on this day"
    
    # Check if time is within salon hours
    hour = appointment_time.hour
    if hour < SALON_OPEN_HOUR or hour >= SALON_CLOSE_HOUR:
        return False, f"Salon is only open from {SALON_OPEN_HOUR}:00 to {SALON_CLOSE_HOUR}:00"
    
    return True, ""
