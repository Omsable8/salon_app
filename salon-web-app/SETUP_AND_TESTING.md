# Eva Aesthetics Salon Web App - Setup & Testing Guide

## Project Structure

```
salon-booking-app/
├── backend/
│   ├── app.py                 # Flask app
│   ├── models.py              # Data models
│   ├── routes.py              # API endpoints
│   ├── utils.py               # Helper functions
│   └── requirements.txt        # Dependencies
└── frontend/
    ├── index.html             # Home page
    ├── login.html             # Login/Signup page
    ├── services.html          # Services listing
    ├── booking.html           # Booking confirmation
    ├── profile.html           # User profile & appointments
    ├── css/
    │   └── style.css          # All styling
    └── js/
        ├── api.js             # API wrapper
        └── app.js             # App logic
```

## Backend Setup (Flask)

### 1. Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Run Flask Server

```bash
python app.py
```

Server will start at `http://localhost:5000`

You should see:
```
WARNING: This is a development server. Do not use it in production.
Running on http://0.0.0.0:5000
```

## Frontend Setup

### 1. Simple HTTP Server

```bash
cd frontend
python -m http.server 8000
```

Access at `http://localhost:8000`

### 2. Alternative: Using Live Server (if installed)

```bash
cd frontend
live-server
```

## API Endpoints Testing

### Authentication Endpoints

#### 1. Sign Up
```
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123"
}

Expected: 201 Created
{
  "message": "User registered successfully",
  "user": {
    "id": "uuid...",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "created_at": "2026-01-14T..."
  }
}
```

#### 2. Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Expected: 200 OK
(Same user object as above)
```

#### 3. Check Auth Status
```
GET /api/auth/check

Expected: 200 OK
{
  "authenticated": true,
  "user": { ... }
}
```

#### 4. Logout
```
POST /api/auth/logout

Expected: 200 OK
{
  "message": "Logged out successfully"
}
```

### Services Endpoints

#### 1. Get All Services
```
GET /api/services

Expected: 200 OK
{
  "services": [
    {
      "id": "uuid...",
      "name": "Haircut",
      "category": "Hair",
      "description": "Precision cut with consultation",
      "duration_minutes": 60,
      "price": 500
    },
    ...
  ]
}
```

#### 2. Get Specific Service
```
GET /api/services/<service_id>

Expected: 200 OK
{
  "service": { ... }
}
```

### Appointments Endpoints

#### 1. Get Available Slots
```
GET /api/appointments/slots/<service_id>/2026-01-20

Expected: 200 OK
{
  "date": "2026-01-20",
  "service_id": "uuid...",
  "available_slots": ["10:00", "11:00", "12:00", ...]
}
```

#### 2. Book Appointment (requires auth)
```
POST /api/appointments
Content-Type: application/json

{
  "service_id": "uuid...",
  "date": "2026-01-20",
  "time": "14:00"
}

Expected: 201 Created
{
  "message": "Appointment booked successfully",
  "appointment": {
    "id": "uuid...",
    "user_id": "uuid...",
    "service_id": "uuid...",
    "date": "2026-01-20",
    "time": "14:00",
    "status": "confirmed",
    "created_at": "2026-01-14T..."
  }
}
```

#### 3. Get User Appointments (requires auth)
```
GET /api/appointments

Expected: 200 OK
{
  "appointments": [ ... ]
}
```

#### 4. Reschedule Appointment (requires auth)
```
PUT /api/appointments/<appointment_id>
Content-Type: application/json

{
  "date": "2026-01-21",
  "time": "15:00"
}

Expected: 200 OK
{
  "message": "Appointment rescheduled successfully",
  "appointment": { ... }
}
```

#### 5. Cancel Appointment (requires auth)
```
DELETE /api/appointments/<appointment_id>

Expected: 200 OK
{
  "message": "Appointment cancelled successfully"
}
```

### User Profile Endpoints

#### 1. Get User Profile (requires auth)
```
GET /api/user/profile

Expected: 200 OK
{
  "user": { ... }
}
```

#### 2. Update User Profile (requires auth)
```
PUT /api/user/profile
Content-Type: application/json

{
  "name": "New Name",
  "phone": "9999999999"
}

Expected: 200 OK
{
  "message": "Profile updated successfully",
  "user": { ... }
}
```

## Testing Workflow

### Test 1: User Registration & Login
1. Open frontend at `http://localhost:8000`
2. Click "Login" link
3. Toggle to "Sign Up"
4. Fill in:
   - Name: `Test User`
   - Email: `test@example.com`
   - Phone: `9876543210`
   - Password: `testpass123`
5. Click "Sign Up"
6. Should redirect to home page and show "Welcome Test User!"

### Test 2: Browse Services
1. Click "Services" in navigation
2. See all 14 services displayed
3. Use filter buttons to filter by category
4. Click "Book Now" on any service (should redirect to login if not authenticated)

### Test 3: Book Appointment
1. Ensure you're logged in
2. Go to Services page
3. Click "Book Now" on a service
4. Select a date (tomorrow or later)
5. Select an available time slot
6. Click "Confirm Booking"
7. Should show success message and redirect to profile

### Test 4: View Profile & Appointments
1. Click "Profile" in navigation
2. Should see your user information
3. Should see your upcoming appointments
4. Can reschedule or cancel from appointment card

### Test 5: Reschedule Appointment
1. Go to Profile page
2. Find an upcoming appointment
3. Click "Reschedule"
4. Select new date and time
5. Click "Confirm Reschedule"
6. Should update in the list

### Test 6: Cancel Appointment
1. Go to Profile page
2. Click "Cancel" on an appointment
3. Confirm cancellation
4. Appointment should move to "Past" tab with cancelled status

### Test 7: Edge Cases

#### Cannot book in past
- Try booking for today or yesterday - should get error

#### Cannot book on closed days
- Try booking for Sunday or Monday - should get error

#### Cannot double-book same slot
- Book a service at 2 PM on a date
- Try booking same service at same time - should get error

#### Cannot access profile without login
- Logout and go to `http://localhost:8000/profile.html`
- Should redirect to login

#### Password validation
- Try signing up with password < 4 characters - should get error

## Using cURL for Testing (Alternative)

```bash
# Test sign up
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "9876543210",
    "password": "testpass123"
  }' \
  -c cookies.txt

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "testpass123"
  }' \
  -c cookies.txt

# Test get services
curl http://localhost:5000/api/services

# Test get appointments (with cookies)
curl http://localhost:5000/api/appointments \
  -b cookies.txt
```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### CORS Errors
- Flask has CORS enabled for `*` origins
- Make sure frontend is making requests to `http://localhost:5000`
- Credentials should be included in fetch requests

### Session Not Working
- Make sure cookies are enabled in your browser
- Check "Credentials: include" in fetch requests
- Flask uses `HttpOnly` cookies for security

### Services Not Loading
- Ensure Flask server is running
- Check browser console for network errors
- Verify API_BASE_URL is correct in `api.js`

## Database Notes

- Currently using in-memory Python dictionaries
- Data is lost when server restarts
- For AWS deployment:
  - Replace `Database` class with DynamoDB integration
  - Replace password hashing with AWS Cognito (optional)
  - Add SNS email notifications
  - Add CloudFront for static files

## Next Steps for AWS Deployment

1. Replace in-memory database with DynamoDB tables
2. Add SNS for appointment confirmation emails
3. Create Lambda functions for API endpoints (or keep Flask)
4. Deploy to EC2 with proper security groups
5. Set up RDS backup for appointment data
6. Add CloudWatch monitoring and logging
7. Implement proper error handling and logging
