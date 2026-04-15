from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..extensions import db
from ..models.appointment import Appointment
from ..models.availability_slot import AvailabilitySlot
from ..models.user import User
from ..utils.email_service import send_booking_confirmation

appointments_bp = Blueprint("appointments", __name__)

@appointments_bp.route("/book", methods=["POST"])
@jwt_required()
def book():
    data = request.get_json()
    user_id = int(get_jwt_identity())
    slot_id = data["slot_id"]

    slot = AvailabilitySlot.query.get(slot_id)
    if not slot or slot.is_booked:
        return jsonify({"error": "Slot not available"}), 400

    appointment = Appointment(
        user_id=user_id,
        slot_id=slot_id,
        notes=data.get("notes")
    )
    slot.is_booked = True

    db.session.add(appointment)
    db.session.commit()

    user = User.query.get(user_id)
    send_booking_confirmation(appointment, user, slot)

    return jsonify({"message": "Appointment booked successfully", "id": appointment.id}), 201

@appointments_bp.route("/my", methods=["GET"])
@jwt_required()
def my_appointments():
    user_id = int(get_jwt_identity())
    appointments = Appointment.query.filter_by(user_id=user_id).all()

    return jsonify([{
        "id": a.id,
        "date": str(a.slot.date),
        "start_time": str(a.slot.start_time),
        "end_time": str(a.slot.end_time),
        "status": a.status,
        "notes": a.notes
    } for a in appointments]), 200

@appointments_bp.route("/<int:appointment_id>/cancel", methods=["POST"])
@jwt_required()
def cancel(appointment_id):
    user_id = int(get_jwt_identity())
    appointment = Appointment.query.get_or_404(appointment_id)

    if appointment.user_id != user_id:
        return jsonify({"error": "Not authorized"}), 403

    appointment.status = "cancelled"
    appointment.slot.is_booked = False
    db.session.commit()

    return jsonify({"message": "Appointment cancelled"}), 200