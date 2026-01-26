from flask import Flask, session
from flask_cors import CORS
from routes import auth_bp, services_bp, appointments_bp, user_bp
import os

app = Flask(__name__)

app.secret_key = os.environ.get('FLASK_SECRET_KEY', 'dev-secret-key-change-in-production')
app.config['SESSION_COOKIE_HTTPONLY'] = True
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'

# Enable CORS for local frontend
CORS(app, supports_credentials=True, resources={r"/api/*": {"origins": "*"}})
# CORS(app, supports_credentials=True)

# Register blueprints
app.register_blueprint(auth_bp)
app.register_blueprint(services_bp)
app.register_blueprint(appointments_bp)
app.register_blueprint(user_bp)

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return {"status": "ok"}, 200

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
