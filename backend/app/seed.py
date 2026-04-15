from flask import Flask
from .extensions import db
from .models.user import User
from datetime import date, time
from .models.availability_slot import AvailabilitySlot
from datetime import timedelta

def seed_data():
    # Create or get admin
    admin = User.query.filter_by(email="admin@demo.com").first()
    if not admin:
        admin = User(name="System Admin", email="admin@demo.com", role="admin")
        admin.set_password("admin123")
        db.session.add(admin)
        db.session.commit()
    
    admin_id = admin.id

    # Create sample slots if none exist for today/future
    existing_slots = AvailabilitySlot.query.filter(AvailabilitySlot.date >= date.today()).first()
    if not existing_slots:
        print("Seeding sample availability slots...")
        start = date.today()
        for i in range(30): # Seed next 30 days
            current = start + timedelta(days=i)
            if current.weekday() < 5:  # Mon-Fri
                for hour in range(9, 17, 1): # 9 AM to 5 PM
                    slot = AvailabilitySlot(
                        admin_id=admin_id,
                        date=current,
                        start_time=time(hour, 0),
                        end_time=time(hour + 1, 0),
                        is_booked=False
                    )
                    db.session.add(slot)
        db.session.commit()
        print("Sample data seeded successfully!")
    else:
        print("Slots already exist, skipping slot seeding.")

def init_app(app: Flask):
    @app.cli.command("seed")
    def seed_command():
        seed_data()