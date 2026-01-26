from flask import Blueprint, request, jsonify, session
from models import User, Appointment, Database
from utils import hash_password, verify_password, is_valid_email, is_valid_phone, validate_appointment_input, get_available_slots
import uuid
# Initialize database (would be replaced with AWS DynamoDB later)
db = Database()

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')
services_bp = Blueprint('services', __name__, url_prefix='/api/services')
appointments_bp = Blueprint('appointments', __name__, url_prefix='/api/appointments')
user_bp = Blueprint('user', __name__, url_prefix='/api/user')

# ============= AUTH ROUTES =============

@auth_bp.route('/signup', methods=['POST'])
def signup():
    """Register a new user"""
    data = request.get_json()
    
    # Validation
    if not all(k in data for k in ['name', 'email', 'phone', 'password']):
        return jsonify({"error": "Missing required fields"}), 400
    
    if not is_valid_email(data['email']):
        return jsonify({"error": "Invalid email format"}), 400
    
    if not is_valid_phone(data['phone']):
        return jsonify({"error": "Invalid phone number"}), 400
    
    if len(data['password']) < 4:
        return jsonify({"error": "Password must be at least 4 characters"}), 400
    
    # Check if user already exists
    if db.get_user_by_email(data['email']):
        return jsonify({"error": "Email already registered"}), 400
    
    # Create new user
    user = User(
        name=data['name'],
        email=data['email'],
        phone=data['phone'],
        password_hash=hash_password(data['password'])
    )
    success = db.add_user(user)
    
    if not success:
        return jsonify({"error": "Failed to register user"}), 500
    
    # Set session with email
    session['user_email'] = user.email
    
    return jsonify({
        "message": "User registered successfully",
        "user": user.to_dict()
    }), 201


@auth_bp.route('/login', methods=['POST'])
def login():
    """Login user"""
    data = request.get_json()
    
    if not all(k in data for k in ['email', 'password']):
        return jsonify({"error": "Missing email or password"}), 400
    
    # Find user by email
    user = db.get_user_by_email(data['email'])
    if not user or not verify_password(data['password'], user.password_hash):
        return jsonify({"error": "Invalid email or password"}), 401
    
    # Set session with email
    session['user_email'] = user.email
    
    return jsonify({
        "message": "Login successful",
        "user": user.to_dict()
    }), 200


@auth_bp.route('/logout', methods=['POST'])
def logout():
    """Logout user"""
    session.pop('user_email', None)
    return jsonify({"message": "Logged out successfully"}), 200


@auth_bp.route('/check', methods=['GET'])
def check_auth():
    """Check if user is authenticated"""
    user_email = session.get('user_email')
    if not user_email:
        return jsonify({"authenticated": False}), 200
    
    user = db.get_user_by_email(user_email)
    if not user:
        session.pop('user_email', None)
        return jsonify({"authenticated": False}), 200
    
    return jsonify({
        "authenticated": True,
        "user": user.to_dict()
    }), 200

# ============= SERVICES ROUTES =============

@services_bp.route('', methods=['GET'])
def get_services():
    """Get all services"""
    services = db.get_all_services()
    return jsonify({
        "services": [service.to_dict() for service in services]
    }), 200


@services_bp.route('/<service_id>', methods=['GET'])
def get_service(service_id):
    """Get specific service"""
    service = db.get_service_by_id(service_id)
    if not service:
        return jsonify({"error": "Service not found"}), 404
    
    return jsonify({"service": service.to_dict()}), 200

# ============= APPOINTMENTS ROUTES =============

@appointments_bp.route('', methods=['POST'])
def book_appointment():
    """Book a new appointment"""
    user_email = session.get('user_email')
    if not user_email:
        return jsonify({"error": "Not authenticated"}), 401
    
    data = request.get_json()
    
    # Validation
    if not all(k in data for k in ['service_id', 'date', 'time']):
        return jsonify({"error": "Missing required fields"}), 400
    
    # Check if service exists
    # print("SERVICE_ID: ",data["service_id"])
    service = db.get_service_by_id(data['service_id'])
    if not service:
        return jsonify({"error": "Service not found"}), 404
    
    # Validate date and time
    is_valid, error_msg = validate_appointment_input(data['date'], data['time'])
    if not is_valid:
        return jsonify({"error": error_msg}), 400
    
    # Check if slot is available
    booked_appointments = db.get_appointments_by_date_and_service(data['date'], data['service_id'])
    booked_times = [apt.time for apt in booked_appointments]
    
    if data['time'] in booked_times:
        return jsonify({"error": "This time slot is already booked"}), 409
    
    # Create appointment
    appointment = Appointment(
        appointment_id=str(uuid.uuid4()),
        user_email=user_email,
        service_id=data['service_id'],
        date=data['date'],
        time=data['time']
    )
    db.add_appointment(appointment)
    
    return jsonify({
        "message": "Appointment booked successfully",
        "appointment": appointment.to_dict()
    }), 201


@appointments_bp.route('', methods=['GET'])
def get_appointments():
    """Get user's appointments"""
    user_email = session.get('user_email')
    if not user_email:
        return jsonify({"error": "Not authenticated"}), 401
    
    appointments = db.get_appointments_by_user(user_email)
    
    # Enrich with service details
    result = []
    for apt in appointments:
        apt_data = apt.to_dict()
        service = db.get_service_by_id(apt.service_id)
        if service:
            apt_data['service'] = service
        result.append(apt_data)
    
    return jsonify({"appointments": result}), 200


@appointments_bp.route('/<appointment_id>', methods=['GET'])
def get_appointment(appointment_id):
    """Get appointment details"""
    user_email = session.get('user_email')
    if not user_email:
        return jsonify({"error": "Not authenticated"}), 401
    
    appointment = db.get_appointment_by_id(appointment_id)
    if not appointment:
        return jsonify({"error": "Appointment not found"}), 404
    
    if appointment.user_email != user_email:
        return jsonify({"error": "Unauthorized"}), 403
    
    apt_data = appointment.to_dict()
    service = db.get_service_by_id(appointment.service_id)
    if service:
        apt_data['service'] = service.to_dict()
    
    return jsonify({"appointment": apt_data}), 200


@appointments_bp.route('/<appointment_id>', methods=['PUT'])
def reschedule_appointment(appointment_id):
    """Reschedule appointment"""
    user_email = session.get('user_email')
    if not user_email:
        return jsonify({"error": "Not authenticated"}), 401
    
    appointment = db.get_appointment_by_id(appointment_id)
    if not appointment:
        return jsonify({"error": "Appointment not found"}), 404
    
    if appointment.user_email != user_email:
        return jsonify({"error": "Unauthorized"}), 403
    
    data = request.get_json()
    
    # Validate new date and time
    if 'date' in data and 'time' in data:
        is_valid, error_msg = validate_appointment_input(data['date'], data['time'])
        if not is_valid:
            return jsonify({"error": error_msg}), 400
        
        # Check if new slot is available (excluding current appointment)
        booked_appointments = db.get_appointments_by_date_and_service(data['date'], appointment.service_id)
        booked_times = [apt.time for apt in booked_appointments if apt.appointment_id != appointment_id]
        
        if data['time'] in booked_times:
            return jsonify({"error": "This time slot is already booked"}), 409
        
        db.update_appointment(appointment_id, date=data['date'], time=data['time'])
    
    updated_apt = db.get_appointment_by_id(appointment_id)
    return jsonify({
        "message": "Appointment rescheduled successfully",
        "appointment": updated_apt.to_dict()
    }), 200


@appointments_bp.route('/<appointment_id>', methods=['DELETE'])
def cancel_appointment(appointment_id):
    """Cancel appointment"""
    user_email = session.get('user_email')
    if not user_email:
        return jsonify({"error": "Not authenticated"}), 401
    
    appointment = db.get_appointment_by_id(appointment_id)
    if not appointment:
        return jsonify({"error": "Appointment not found"}), 404
    
    if appointment.user_email != user_email:
        return jsonify({"error": "Unauthorized"}), 403
    
    db.cancel_appointment(appointment_id)
    
    return jsonify({"message": "Appointment cancelled successfully"}), 200


@appointments_bp.route('/slots/<service_id>/<date>', methods=['GET'])
def get_slots(service_id, date):
    """Get available time slots for a service on a given date"""
    service = db.get_service_by_id(service_id)
    if not service:
        return jsonify({"error": "Service not found"}), 404
    
    # Get booked times
    booked_appointments = db.get_appointments_by_date_and_service(date, service_id)
    booked_times = [apt.time for apt in booked_appointments]
    
    # Get available slots
    available_slots = get_available_slots(date, booked_times)
    
    return jsonify({
        "date": date,
        "service_id": service_id,
        "available_slots": available_slots
    }), 200

# ============= USER PROFILE ROUTES =============

@user_bp.route('/profile', methods=['GET'])
def get_profile():
    """Get user profile"""
    user_email = session.get('user_email')
    if not user_email:
        return jsonify({"error": "Not authenticated"}), 401
    
    user = db.get_user_by_email(user_email)
    if not user:
        return jsonify({"error": "User not found"}), 404
    
    return jsonify({"user": user.to_dict()}), 200


@user_bp.route('/profile', methods=['PUT'])
def update_profile():
    """Update user profile"""
    user_email = session.get('user_email')
    if not user_email:
        return jsonify({"error": "Not authenticated"}), 401
    
    user = db.get_user_by_email(user_email)
    if not user:
        return jsonify({"error": "User not found"}), 404
    
    data = request.get_json()
    
    # Update fields if provided
    if 'name' in data:
        user.name = data['name']
    if 'phone' in data:
        if not is_valid_phone(data['phone']):
            return jsonify({"error": "Invalid phone number"}), 400
        user.phone = data['phone']
    
    return jsonify({
        "message": "Profile updated successfully",
        "user": user.to_dict()
    }), 200
