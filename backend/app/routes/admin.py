from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..extensions import db
from ..models.user import User
from ..models.appointment import Appointment

admin_bp = Blueprint("admin", __name__)

def admin_required():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if user.role != "admin":
        return False
    return user

@admin_bp.route("/appointments", methods=["GET"])
@jwt_required()
def all_appointments():
    if not admin_required():
        return jsonify({"error": "Admin access required"}), 403
    appointments = Appointment.query.all()
    return jsonify([{
        "id": a.id,
        "user_name": a.user.name,
        "user_email": a.user.email,
        "date": str(a.slot.date),
        "start_time": str(a.slot.start_time),
        "end_time": str(a.slot.end_time),
        "status": a.status,
        "notes": a.notes
    } for a in appointments])

@admin_bp.route("/users", methods=["GET"])
@jwt_required()
def all_users():
    if not admin_required():
        return jsonify({"error": "Admin access required"}), 403
    users = User.query.all()
    return jsonify([{"id": u.id, "name": u.name, "email": u.email, "role": u.role} for u in users])