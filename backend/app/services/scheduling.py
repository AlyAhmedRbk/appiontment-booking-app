from datetime import datetime, time, timedelta
from ..extensions import db
from ..models.availability_slot import AvailabilitySlot
from ..models.user import User

def create_recurring_slots(admin_id: int, start_date: datetime.date, end_date: datetime.date,
                           days_of_week: list[str], start_time: time, end_time: time, interval_minutes: int = 30):
    """Create recurring availability slots"""
    current = start_date
    slots_created = 0

    day_map = {"mon": 0, "tue": 1, "wed": 2, "thu": 3, "fri": 4, "sat": 5, "sun": 6}

    while current <= end_date:
        if current.weekday() in [day_map[d.lower()] for d in days_of_week]:
            slot_start = datetime.combine(current, start_time)
            slot_end = datetime.combine(current, end_time)

            current_time = slot_start
            while current_time + timedelta(minutes=interval_minutes) <= slot_end:
                slot = AvailabilitySlot(
                    admin_id=admin_id,
                    date=current,
                    start_time=current_time.time(),
                    end_time=(current_time + timedelta(minutes=interval_minutes)).time(),
                    is_booked=False
                )
                db.session.add(slot)
                slots_created += 1
                current_time += timedelta(minutes=interval_minutes)

        current += timedelta(days=1)

    db.session.commit()
    return slots_created