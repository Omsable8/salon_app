"""
Simple test script for API endpoints
Run with: python test_api.py
"""

import requests
import json
from datetime import datetime, timedelta

BASE_URL = "http://localhost:5000"

class APITester:
    def __init__(self):
        self.session = requests.Session()
        self.user_id = None
        self.service_id = None
        self.appointment_id = None

    def test_health(self):
        """Test health check endpoint"""
        print("\n[TEST] Health Check")
        response = self.session.get(f"{BASE_URL}/health")
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
        assert response.status_code == 200

    def test_signup(self):
        """Test user signup"""
        print("\n[TEST] Sign Up")
        data = {
            "name": "Test User",
            "email": f"test{datetime.now().timestamp()}@example.com",
            "phone": "9876543210",
            "password": "testpass123"
        }
        response = self.session.post(f"{BASE_URL}/api/auth/signup", json=data)
        print(f"Status: {response.status_code}")
        result = response.json()
        print(f"Response: {json.dumps(result, indent=2)}")
        assert response.status_code == 201
        self.user_id = result.get("user", {}).get("id")

    def test_login(self):
        """Test user login"""
        print("\n[TEST] Login")
        data = {
            "email": "test@example.com",
            "password": "testpass123"
        }
        response = self.session.post(f"{BASE_URL}/api/auth/login", json=data)
        print(f"Status: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")

    def test_get_services(self):
        """Test get all services"""
        print("\n[TEST] Get All Services")
        response = self.session.get(f"{BASE_URL}/api/services")
        print(f"Status: {response.status_code}")
        result = response.json()
        print(f"Total services: {len(result.get('services', []))}")
        if result.get("services"):
            self.service_id = result["services"][0]["id"]
            print(f"First service: {result['services'][0]['name']}")
        assert response.status_code == 200

    def test_get_available_slots(self):
        """Test get available slots"""
        print("\n[TEST] Get Available Slots")
        tomorrow = (datetime.now() + timedelta(days=2)).strftime("%Y-%m-%d")
        response = self.session.get(
            f"{BASE_URL}/api/appointments/slots/{self.service_id}/{tomorrow}"
        )
        print(f"Status: {response.status_code}")
        result = response.json()
        print(f"Available slots: {result.get('available_slots', [])}")
        assert response.status_code == 200

    def test_book_appointment(self):
        """Test booking appointment"""
        print("\n[TEST] Book Appointment")
        tomorrow = (datetime.now() + timedelta(days=2)).strftime("%Y-%m-%d")
        data = {
            "service_id": self.service_id,
            "date": tomorrow,
            "time": "14:00"
        }
        response = self.session.post(f"{BASE_URL}/api/appointments", json=data)
        print(f"Status: {response.status_code}")
        result = response.json()
        print(f"Response: {json.dumps(result, indent=2)}")
        if response.status_code == 201:
            self.appointment_id = result.get("appointment", {}).get("id")

    def test_get_appointments(self):
        """Test get user appointments"""
        print("\n[TEST] Get User Appointments")
        response = self.session.get(f"{BASE_URL}/api/appointments")
        print(f"Status: {response.status_code}")
        result = response.json()
        print(f"Total appointments: {len(result.get('appointments', []))}")
        assert response.status_code == 200

    def test_get_profile(self):
        """Test get user profile"""
        print("\n[TEST] Get User Profile")
        response = self.session.get(f"{BASE_URL}/api/user/profile")
        print(f"Status: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        assert response.status_code == 200

    def test_update_profile(self):
        """Test update user profile"""
        print("\n[TEST] Update User Profile")
        data = {
            "name": "Updated Name",
            "phone": "9999999999"
        }
        response = self.session.put(f"{BASE_URL}/api/user/profile", json=data)
        print(f"Status: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        assert response.status_code == 200

    def test_logout(self):
        """Test logout"""
        print("\n[TEST] Logout")
        response = self.session.post(f"{BASE_URL}/api/auth/logout")
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
        assert response.status_code == 200

    def run_all_tests(self):
        """Run all tests in sequence"""
        print("=" * 50)
        print("Eva Aesthetics API Test Suite")
        print("=" * 50)

        try:
            self.test_health()
            self.test_signup()
            self.test_get_services()
            self.test_get_available_slots()
            self.test_book_appointment()
            self.test_get_appointments()
            self.test_get_profile()
            self.test_update_profile()
            self.test_logout()

            print("\n" + "=" * 50)
            print("✓ All tests passed!")
            print("=" * 50)
        except AssertionError as e:
            print(f"\n✗ Test failed: {e}")
        except Exception as e:
            print(f"\n✗ Error: {e}")

if __name__ == "__main__":
    tester = APITester()
    tester.run_all_tests()
