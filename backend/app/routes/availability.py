from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime
from ..extensions import db
from ..models.availability_slot import AvailabilitySlot
from ..models.user import User
from ..services.scheduling import create_recurring_slots

availability_bp = Blueprint("availability", __name__)

# Admin only
@availability_bp.route("/recurring", methods=["POST"])
@jwt_required()
def create_recurring():
    claims = get_jwt_identity()  # we store user id as string
    user = User.query.get(int(claims))
    if user.role != "admin":
        return jsonify({"error": "Admin access required"}), 403

    data = request.get_json()
    admin_id = user.id

    try:
        start_date = datetime.strptime(data["start_date"], "%Y-%m-%d").date()
        end_date = datetime.strptime(data["end_date"], "%Y-%m-%d").date()
        days = data["days_of_week"]  # ["monday", "tuesday", ...]
        start_time = datetime.strptime(data["start_time"], "%H:%M").time()
        end_time = datetime.strptime(data["end_time"], "%H:%M").time()
        interval = data.get("interval_minutes", 30)

        count = create_recurring_slots(admin_id, start_date, end_date, days, start_time, end_time, interval)
        return jsonify({"message": f"{count} slots created successfully"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@availability_bp.route("", methods=["GET"])
def get_available_slots():
    date_str = request.args.get("date")
    if not date_str:
        return jsonify({"error": "date is required"}), 400

    date = datetime.strptime(date_str, "%Y-%m-%d").date()
    slots = AvailabilitySlot.query.filter_by(date=date, is_booked=False).all()

    return jsonify([{
        "id": s.id,
        "date": str(s.date),
        "start_time": str(s.start_time),
        "end_time": str(s.end_time)
    } for s in slots]), 200