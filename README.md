# Bookly - Premium Appointment Booking System

Bookly is a high-performance, full-stack appointment booking application (mini-Calendly) built with a focus on premium UI/UX, seamless integration, and secure role-based access.

![Bookly Preview](https://via.placeholder.com/1200x600/0a0a0c/ffffff?text=Bookly+Premium+Scheduling)

## 🚀 Key Features

- **Stunning UI/UX**: Modern dark-themed design system using OKLCH colors, glassmorphism, and smooth animations (Framer Motion).
- **Intelligent Scheduling**: Real-time availability fetching and a seamless multi-step booking wizard.
- **Role-Based Access**: Dedicated dashboards for standard Users and Administrators.
- **Robust Backend**: Python Flask API with JWT authentication and MySQL persistence.
- **Production Ready**: Fully containerized with Docker and optimized for AWS EC2 deployment.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React, Sonner.
- **Backend**: Python 3.12, Flask, Flask-SQLAlchemy, Flask-JWT-Extended, Flask-Mail.
- **Infrastructure**: Docker, Docker Compose, Nginx, Gunicorn, MySQL 8.0.

---

## ⚡ Quick Start (Local Development)

### 1. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python run.py
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 🐳 Docker Deployment (Recommended)

To launch the entire stack (Frontend, Backend, Database) in seconds:

```bash
# Clone the repository
git clone https://github.com/yourusername/appointment-booking-system.git
cd appointment-booking-system

# Set up environment variables
cp .env.example .env

# Build and start
docker compose up --build -d
```

---

## ☁️ AWS EC2 Deployment

We've provided a one-click deployment script for Ubuntu instances:

```bash
chmod +x deploy.sh
./deploy.sh
```

---

## 🛡️ Security & Role Access

Access to administrative features is strictly guarded by JWT-based role verification.
- **Standard User**: Can book appointments and view their schedule.
- **Administrator**: Can manage all appointments and monitor user activity.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
