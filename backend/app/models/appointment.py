from ..extensions import db
from datetime import datetime

class Appointment(db.Model):
    __tablename__ = "appointments"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    slot_id = db.Column(db.Integer, db.ForeignKey("availability_slots.id"), nullable=False)
    status = db.Column(db.String(20), default="confirmed")  # confirmed | cancelled
    notes = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    user = db.relationship("User", backref="appointments")
    slot = db.relationship("AvailabilitySlot", backref="appointment")

    def __repr__(self):
        return f"<Appointment {self.id} - Status: {self.status}>"