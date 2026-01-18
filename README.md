# Eva Aesthetics Salon Booking Web App

A modern salon booking web application built with Flask backend and vanilla HTML/CSS/JavaScript frontend. Designed for easy customization and future AWS integration.

## Features

- **User Authentication**: Sign up, login, logout with secure password hashing
- **Service Browsing**: View all salon services with filtering by category
- **Appointment Booking**: Book appointments with available time slot selection
- **Appointment Management**: Reschedule or cancel existing appointments
- **User Profile**: Update personal information, view appointment history
- **Responsive Design**: Beautiful UI inspired by JUICE Salon with custom Eva Aesthetics color palette

## Services Offered

### Hair Services
- Haircut (₹500)
- Hair Coloring (₹1500)
- Hair Spa (₹800)
- Blowdry (₹400)

### Skincare
- Facial Basic (₹1000)
- Facial Luxury (₹2000)
- Chemical Peel (₹1200)

### Nails
- Manicure (₹600)
- Pedicure (₹700)
- Nail Extensions (₹1500)

### Makeup
- Makeup Application (₹1500)
- Bridal Makeup (₹3000)

### Waxing
- Body Waxing (₹600)
- Facial Waxing (₹400)

## Technology Stack

### Backend
- **Framework**: Flask (Python)
- **Authentication**: Session-based with SHA256 password hashing
- **Database**: In-memory Python dictionaries (ready for DynamoDB migration)
- **CORS**: Enabled for local development

### Frontend
- **Languages**: HTML5, CSS3, JavaScript (ES6+)
- **Architecture**: Vanilla JS with API wrapper pattern
- **Styling**: Custom CSS with Eva Aesthetics color palette
- **Responsive**: Mobile-first design approach

## Project Structure

```
salon-booking-app/
├── backend/
│   ├── app.py              # Flask app initialization
│   ├── models.py           # User, Service, Appointment classes & Database
│   ├── routes.py           # All API endpoint blueprints
│   ├── utils.py            # Password hashing, validation, slot logic
│   ├── requirements.txt     # Python dependencies
│   └── test_api.py         # API testing script
├── frontend/
│   ├── index.html          # Home page with dashboard
│   ├── login.html          # Sign up & login page
│   ├── services.html       # Services browse & booking modal
│   ├── profile.html        # User profile & appointments management
│   ├── css/
│   │   └── style.css       # All styling (2000+ lines)
│   └── js/
│       ├── api.js          # API wrapper functions
│       └── app.js          # Shared app functions & UI logic
├── SETUP_AND_TESTING.md    # Detailed setup & testing guide
└── README.md               # This file
```

## Quick Start

### Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
pip install -r requirements.txt

# Run Flask server
python app.py
```

Server runs on `http://localhost:5000`

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Start simple HTTP server
python -m http.server 8000
```

Access at `http://localhost:8000`

### Testing

```bash
# Run automated API tests
cd backend
python test_api.py
```

## API Endpoints (10 Total)

### Authentication (4 endpoints)
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/check` - Check authentication status
- `POST /api/auth/logout` - Logout user

### Services (2 endpoints)
- `GET /api/services` - Get all services
- `GET /api/services/<id>` - Get specific service

### Appointments (4 endpoints)
- `POST /api/appointments` - Book appointment
- `GET /api/appointments` - Get user's appointments
- `GET /api/appointments/slots/<service_id>/<date>` - Get available slots
- `PUT /api/appointments/<id>` - Reschedule appointment
- `DELETE /api/appointments/<id>` - Cancel appointment

### User Profile (2 endpoints)
- `GET /api/user/profile` - Get user info
- `PUT /api/user/profile` - Update user info

## Salon Hours & Availability

- **Operating Hours**: 10 AM - 6 PM
- **Slot Duration**: 1 hour
- **Available Slots**: 10:00, 11:00, 12:00, 13:00, 14:00, 15:00, 16:00, 17:00
- **Closed Days**: Sundays & Mondays

## Color Palette (Eva Aesthetics)

- Light Mint: `#ECF4E8`
- Mint: `#CBF3BB`
- Fresh Mint: `#ABE7B2`
- Teal: `#93BFC7`
- Sage Green: `#A8DF8E` (Primary)
- Cream: `#F0FFDF` (Background)
- Blush: `#FFD8DF`
- Pink: `#FFAAB8` (Accent)

## Future Enhancements (AWS Integration)

1. **DynamoDB Integration**
   - Replace in-memory database with DynamoDB tables
   - Implement indexes for efficient queries

2. **SNS Email Notifications**
   - Send confirmation emails on appointment booking
   - Send reminder emails before appointments
   - Send cancellation confirmations

3. **AWS Cognito** (Optional)
   - Replace custom auth with AWS Cognito
   - Multi-factor authentication support

4. **EC2 Deployment**
   - Deploy Flask backend to EC2
   - Configure security groups and IAM roles
   - Set up auto-scaling

5. **RDS Backup**
   - Automated daily backups
   - Point-in-time recovery

6. **CloudFront Distribution**
   - Cache static frontend files
   - Global content delivery

## Security Notes

- Passwords are hashed with SHA256 (use bcrypt in production)
- Session cookies are HttpOnly and SameSite=Lax
- CORS is enabled for all origins (restrict in production)
- Input validation on backend for all endpoints
- No sensitive data in client-side localStorage

## Customization Guide

### Change Salon Name
1. Update `app.py` - service names
2. Update `index.html` - hero section text
3. Update `contact-section` - salon details

### Change Logo
1. Replace `EA` text in navbar with custom SVG/image
2. Update CSS `.logo` styling

### Change Hours
1. Edit `SALON_OPEN_HOUR` and `SALON_CLOSE_HOUR` in `backend/utils.py`
2. Edit `CLOSED_DAYS` for closed days

### Add New Service
1. Add to `_init_services()` in `backend/models.py`
2. Restart Flask server

### Change Colors
1. Update CSS variables in `frontend/css/style.css` `:root`
2. All components use variables automatically

## Troubleshooting

**Port 5000 already in use?**
```bash
lsof -i :5000
kill -9 <PID>
```

**CORS errors?**
- Make sure frontend requests go to `http://localhost:5000`
- Check credentials: include in fetch requests

**Session not working?**
- Verify cookies are enabled in browser
- Check browser DevTools > Application > Cookies

## License

This project is for AWS Skills Builder capstone project. Feel free to modify and deploy for your salon.

## Contact

For the actual salon implementation, contact the salon owner for branding and customization details.
