#!/bin/bash

# Appointment Booking System - Deployment Script
# Targets: Ubuntu 22.04 / 24.04

set -e

echo "🚀 Starting Deployment Process..."

# 1. Update & Install Dependencies
echo "📦 Updating system and installing dependencies..."
sudo apt-get update
sudo apt-get install -y apt-transport-https ca-certificates curl software-properties-common

# 2. Install Docker if not present
if ! command -v docker &> /dev/null; then
    echo "🐳 Installing Docker..."
    curl -fsSL https://get.docker.com -o get-docker.sh
    sudo sh get-docker.sh
    sudo usermod -aG docker $USER
    echo "Docker installed successfully."
else
    echo "✅ Docker is already installed."
fi

# 3. Install Docker Compose if not present
if ! docker compose version &> /dev/null; then
    echo "🏗️ Installing Docker Compose..."
    sudo apt-get install -y docker-compose-plugin
    echo "Docker Compose installed successfully."
else
    echo "✅ Docker Compose is already installed."
fi

# 4. Environment Setup
if [ ! -f .env ]; then
    echo "📄 Creating .env file from template..."
    cp .env.example .env
    echo "⚠️  Please edit the .env file with your production credentials!"
    echo "Run 'nano .env' to edit, then run this script again."
    exit 0
fi

# 5. Build and Launch
echo "🏗️ Building and launching containers..."
sudo docker compose up --build -d

echo "🎉 Deployment Complete!"
echo "--------------------------------------------------"
echo "Your app is now running on port 80."
echo "Check logs with: sudo docker compose logs -f"
echo "--------------------------------------------------"
