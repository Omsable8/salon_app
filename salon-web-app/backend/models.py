import boto3
import uuid
from datetime import datetime
from typing import Dict, List, Optional
from botocore.exceptions import ClientError

# Initialize DynamoDB
dynamodb = boto3.resource('dynamodb',region_name="ap-south-1")

# Table references
users_table = dynamodb.Table('BeautySalon_users')
appointments_table = dynamodb.Table('BeautySalon_Appointments')
beauticians_table = dynamodb.Table('BeautySalon_Beauticians')

# Initialize services table (this will be static in code, not in DynamoDB)
SERVICES_DATA = [
    {
        "id": "1",
        "name": "Haircut",
        "category": "Hair",
        "description": "Precision cut with consultation",
        "duration_minutes": 60,
        "price": 500,
        "image": "/services/haircut.jpg"
    },
    {
        "id": "2",
        "name": "Hair Coloring",
        "category": "Hair",
        "description": "Full color service",
        "duration_minutes": 60,
        "price": 1500,
        "image": "/services/hair-coloring.jpg"
    },
    {
        "id": "3",
        "name": "Hair Spa",
        "category": "Hair",
        "description": "Deep conditioning treatment",
        "duration_minutes": 60,
        "price": 800,
        "image": "/services/hair-spa.jpg"
    },
    {
        "id": "4",
        "name": "Blowdry",
        "category": "Hair",
        "description": "Styling & blowdry",
        "duration_minutes": 60,
        "price": 400,
        "image": "/services/blowdry.jpg"
    },
    {
        "id": "5",
        "name": "Facial (Basic)",
        "category": "Skincare",
        "description": "Cleanse, exfoliate, moisturize",
        "duration_minutes": 60,
        "price": 1000,
        "image": "/services/facial.jpg"
    },
    {
        "id": "6",
        "name": "Facial (Luxury)",
        "category": "Skincare",
        "description": "Advanced with serums & masks",
        "duration_minutes": 60,
        "price": 2000,
        "image": "/services/facial.jpg"
    },
    {
        "id": "7",
        "name": "Chemical Peel",
        "category": "Skincare",
        "description": "Deep exfoliation treatment",
        "duration_minutes": 60,
        "price": 1200,
        "image": "/services/chemical-peel.jpg"
    },
    {
        "id": "8",
        "name": "Manicure",
        "category": "Nails",
        "description": "Hand & nail care",
        "duration_minutes": 60,
        "price": 600,
        "image": "/services/manicure.jpg"
    },
    {
        "id": "9",
        "name": "Pedicure",
        "category": "Nails",
        "description": "Foot & nail care",
        "duration_minutes": 60,
        "price": 700,
        "image": "/services/pedicure.jpg"
    },
    {
        "id": "10",
        "name": "Nail Extensions",
        "category": "Nails",
        "description": "Gel/acrylic extensions",
        "duration_minutes": 60,
        "price": 1500,
        "image": "/services/nail-extensions.jpg"
    },
    {
        "id": "11",
        "name": "Makeup Application",
        "category": "Makeup",
        "description": "Daily/Party makeup",
        "duration_minutes": 60,
        "price": 1500,
        "image": "/services/makeup.jpg"
    },
    {
        "id": "12",
        "name": "Bridal Makeup",
        "category": "Makeup",
        "description": "Full bridal package",
        "duration_minutes": 60,
        "price": 3000,
        "image": "/services/bridal-makeup.jpg"
    },
    {
        "id": "13",
        "name": "Body Waxing",
        "category": "Waxing",
        "description": "Legs, arms, underarms",
        "duration_minutes": 60,
        "price": 600,
        "image": "/services/waxing.jpg"
    },
    {
        "id": "14",
        "name": "Facial Waxing",
        "category": "Waxing",
        "description": "Eyebrows, upper lip, chin",
        "duration_minutes": 60,
        "price": 400,
        "image": "/services/eyebrow-waxing.jpg"
    }
]


class User:
    """User model for DynamoDB"""
    def __init__(self, name: str, email: str, phone: str, password_hash: str):
        self.name = name
        self.email = email
        self.phone = phone
        self.password_hash = password_hash
        self.created_at = datetime.now().isoformat()
    
    def to_dict(self, include_password=False):
        data = {
            "email": self.email,
            "name": self.name,
            "phone": self.phone,
            "created_at": self.created_at
        }
        if include_password:
            data["password_hash"] = self.password_hash
        return data


class Appointment:
    """Appointment model for DynamoDB"""
    def __init__(self, appointment_id: str, user_email: str, service_id: str, date: str, time: str, status: str = "confirmed", beautician_id: Optional[str] = None):
        self.appointment_id = appointment_id
        self.user_email = user_email
        self.service_id = service_id
        self.date = date
        self.time = time
        self.status = status
        self.beautician_id = beautician_id
        self.created_at = datetime.now().isoformat()
    
    def to_dict(self):
        return {
            "appointment_id": self.appointment_id,
            "user_email": self.user_email,
            "service_id": self.service_id,
            "date": self.date,
            "time": self.time,
            "status": self.status,
            "beautician_id": self.beautician_id,
            "created_at": self.created_at
        }


class Beautician:
    """Beautician model for DynamoDB"""
    def __init__(self, beautician_id: str, name: str, specialty: str, bio: str = "", phone: str = ""):
        self.beautician_id = beautician_id
        self.name = name
        self.specialty = specialty
        self.bio = bio
        self.phone = phone
    
    def to_dict(self):
        return {
            "beautician_id": self.beautician_id,
            "name": self.name,
            "specialty": self.specialty,
            "bio": self.bio,
            "phone": self.phone
        }


class Database:
    """DynamoDB database interface"""
    
    @staticmethod
    def add_user(user: User) -> bool:
        """Add user to DynamoDB"""
        try:
            users_table.put_item(Item={
                'email': user.email,
                'name': user.name,
                'phone': user.phone,
                'password_hash': user.password_hash,
                'created_at': user.created_at
            })
            return True
        except ClientError as e:
            print(f"Error adding user: {e}")
            return False
    
    @staticmethod
    def get_user_by_email(email: str) -> Optional[User]:
        """Get user by email from DynamoDB"""
        try:
            response = users_table.get_item(Key={'email': email})
            if 'Item' in response:
                item = response['Item']
                user = User(
                    name=item.get('name'),
                    email=item.get('email'),
                    phone=item.get('phone'),
                    password_hash=item.get('password_hash')
                )
                user.created_at = item.get('created_at')
                return user
            return None
        except ClientError as e:
            print(f"Error getting user: {e}")
            return None
    
    @staticmethod
    def update_user(email: str, **kwargs) -> bool:
        """Update user in DynamoDB"""
        try:
            update_expr = "SET " + ", ".join([f"{key} = :{key}" for key in kwargs.keys()])
            expr_values = {f":{key}": value for key, value in kwargs.items()}
            
            users_table.update_item(
                Key={'email': email},
                UpdateExpression=update_expr,
                ExpressionAttributeValues=expr_values
            )
            return True
        except ClientError as e:
            print(f"Error updating user: {e}")
            return False
    
    @staticmethod
    def get_all_services() -> List[Dict]:
        """Get all services from static data"""
        return SERVICES_DATA
    
    @staticmethod
    def get_service_by_id(service_id: str) -> Optional[Dict]:
        """Get service by ID from static data"""
        for service in SERVICES_DATA:
            if service['id'] == service_id:
                return service
        return None
    
    @staticmethod
    def add_appointment(appointment: Appointment) -> bool:
        """Add appointment to DynamoDB"""
        try:
            appointments_table.put_item(Item={
                'appointment_id': appointment.appointment_id,
                'user_email': appointment.user_email,
                'service_id': appointment.service_id,
                'date': appointment.date,
                'time': appointment.time,
                'status': appointment.status,
                'beautician_id': appointment.beautician_id or 'unassigned',
                'created_at': appointment.created_at
            })
            return True
        except ClientError as e:
            print(f"Error adding appointment: {e}")
            return False
    
    @staticmethod
    def get_appointments_by_user(user_email: str) -> List[Appointment]:
        """Get all appointments for a user from DynamoDB"""
        try:
            response = appointments_table.query(
                IndexName='user_email-created_at-index',
                KeyConditionExpression='user_email = :email',
                ExpressionAttributeValues={':email': user_email}
            )
            appointments = []
            for item in response.get('Items', []):
                apt = Appointment(
                    appointment_id=item.get('appointment_id'),
                    user_email=item.get('user_email'),
                    service_id=item.get('service_id'),
                    date=item.get('date'),
                    time=item.get('time'),
                    status=item.get('status'),
                    beautician_id=item.get('beautician_id')
                )
                apt.created_at = item.get('created_at')
                appointments.append(apt)
            return appointments
        except ClientError as e:
            print(f"Error getting appointments: {e}")
            return []
    
    @staticmethod
    def get_appointment_by_id(appointment_id: str) -> Optional[Appointment]:
        """Get appointment by ID from DynamoDB"""
        try:
            response = appointments_table.get_item(Key={'appointment_id': appointment_id})
            if 'Item' in response:
                item = response['Item']
                apt = Appointment(
                    appointment_id=item.get('appointment_id'),
                    user_email=item.get('user_email'),
                    service_id=item.get('service_id'),
                    date=item.get('date'),
                    time=item.get('time'),
                    status=item.get('status'),
                    beautician_id=item.get('beautician_id')
                )
                apt.created_at = item.get('created_at')
                return apt
            return None
        except ClientError as e:
            print(f"Error getting appointment: {e}")
            return None
    
    @staticmethod
    def get_appointments_by_date_and_service(date: str, service_id: str) -> List[Appointment]:
        """Get all appointments for a specific date and service from DynamoDB"""
        try:
            response = appointments_table.scan(
                FilterExpression='#d = :date AND service_id = :service_id AND #s <> :cancelled',
                ExpressionAttributeNames={'#d': 'date', '#s': 'status'},
                ExpressionAttributeValues={
                    ':date': date,
                    ':service_id': service_id,
                    ':cancelled': 'cancelled'
                }
            )
            appointments = []
            for item in response.get('Items', []):
                apt = Appointment(
                    appointment_id=item.get('appointment_id'),
                    user_email=item.get('user_email'),
                    service_id=item.get('service_id'),
                    date=item.get('date'),
                    time=item.get('time'),
                    status=item.get('status'),
                    beautician_id=item.get('beautician_id')
                )
                apt.created_at = item.get('created_at')
                appointments.append(apt)
            return appointments
        except ClientError as e:
            print(f"Error getting appointments by date and service: {e}")
            return []
    
    @staticmethod
    def update_appointment(appointment_id: str, **kwargs) -> bool:
        """Update appointment in DynamoDB"""
        try:
            # Build UpdateExpression and ExpressionAttributeNames for reserved keywords
            update_expr = "SET " + ", ".join([f"#{key} = :{key}" for key in kwargs.keys()])
            expr_values = {f":{key}": value for key, value in kwargs.items()}
            
            # Map attribute names (for reserved keywords like 'date', 'status')
            expr_names = {f"#{key}": key for key in kwargs.keys()}
            
            appointments_table.update_item(
                Key={'appointment_id': appointment_id},
                UpdateExpression=update_expr,
                ExpressionAttributeNames=expr_names,
                ExpressionAttributeValues=expr_values
            )
            return True
        except ClientError as e:
            print(f"Error updating appointment: {e}")
            return False
    
    @staticmethod
    def cancel_appointment(appointment_id: str) -> bool:
        """Cancel appointment in DynamoDB"""
        return Database.update_appointment(appointment_id, status='cancelled')
    
    @staticmethod
    def get_all_beauticians() -> List[Beautician]:
        """Get all beauticians from DynamoDB"""
        try:
            response = beauticians_table.scan()
            beauticians = []
            for item in response.get('Items', []):
                beautician = Beautician(
                    beautician_id=item.get('beautician_id'),
                    name=item.get('name'),
                    specialty=item.get('specialty'),
                    bio=item.get('bio', ''),
                    phone=item.get('phone', '')
                )
                beauticians.append(beautician)
            return beauticians
        except ClientError as e:
            print(f"Error getting beauticians: {e}")
            return []
    
    @staticmethod
    def get_beautician_by_id(beautician_id: str) -> Optional[Beautician]:
        """Get beautician by ID from DynamoDB"""
        try:
            response = beauticians_table.get_item(Key={'beautician_id': beautician_id})
            if 'Item' in response:
                item = response['Item']
                beautician = Beautician(
                    beautician_id=item.get('beautician_id'),
                    name=item.get('name'),
                    specialty=item.get('specialty'),
                    bio=item.get('bio', ''),
                    phone=item.get('phone', '')
                )
                return beautician
            return None
        except ClientError as e:
            print(f"Error getting beautician: {e}")
            return None
