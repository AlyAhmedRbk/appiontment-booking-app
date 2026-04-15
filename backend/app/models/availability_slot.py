from ..extensions import db
from datetime import datetime

class AvailabilitySlot(db.Model):
    __tablename__ = "availability_slots"

    id = db.Column(db.Integer, primary_key=True)
    admin_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    date = db.Column(db.Date, nullable=False)
    start_time = db.Column(db.Time, nullable=False)
    end_time = db.Column(db.Time, nullable=False)
    is_booked = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    admin = db.relationship("User", backref="availability_slots")

    __table_args__ = (
        db.UniqueConstraint("date", "start_time", "admin_id", name="uq_slot_per_admin"),
    )

    def __repr__(self):
        return f"<Slot {self.date} {self.start_time}-{self.end_time}>"