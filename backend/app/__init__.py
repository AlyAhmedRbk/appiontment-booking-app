from flask import Flask
from flask_cors import CORS
from .extensions import db, migrate, jwt, mail
from .config import Config
import os

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Extensions
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    mail.init_app(app)

    # CORS - allow frontend (Both default and custom Vite ports)
    CORS(app, resources={
        r"/api/*": {
            "origins": [
                "http://localhost:3000",
                "http://127.0.0.1:3000",
                "http://localhost:5173",
                "http://127.0.0.1:5173"
            ],
            "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"]
        }
    }, supports_credentials=True)

    # Blueprints
    from .routes.auth import auth_bp
    from .routes.availability import availability_bp
    from .routes.appointments import appointments_bp
    from .routes.admin import admin_bp

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(availability_bp, url_prefix="/api/availability")
    app.register_blueprint(appointments_bp, url_prefix="/api/appointments")
    app.register_blueprint(admin_bp, url_prefix="/api/admin")

    # Seed command
    from .seed import init_app
    init_app(app)

    return app