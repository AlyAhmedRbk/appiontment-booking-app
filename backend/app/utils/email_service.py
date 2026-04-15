from flask_mail import Message
from ..extensions import mail
from ..config import Config

def send_booking_confirmation(appointment, user, slot):
    try:
        # Email to client
        msg = Message("Appointment Confirmed", recipients=[user.email])
        msg.body = f"""
        Hi {user.name},

        Your appointment has been confirmed:
        Date: {slot.date}
        Time: {slot.start_time} - {slot.end_time}

        Thank you!
        """
        mail.send(msg)

        # Email to admin
        admin_email = Config.ADMIN_EMAIL or "admin@yourbusiness.com"
        msg = Message("New Appointment Booked", recipients=[admin_email])
        msg.body = f"New booking by {user.name} on {slot.date} {slot.start_time}"
        mail.send(msg)
    except Exception as e:
        print(f"SMTP Error: {str(e)}. Appointment was still booked successfully.")
        return False
    return True