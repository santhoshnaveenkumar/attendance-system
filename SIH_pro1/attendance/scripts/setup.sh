#!/bin/bash

# Setup script for AI College System

echo "Setting up AI College System..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if MongoDB is installed
if ! command -v mongod &> /dev/null; then
    echo "Error: MongoDB is not installed. Please install MongoDB first."
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "Error: Python is not installed. Please install Python first."
    exit 1
fi

# Install backend dependencies
echo "Installing backend dependencies..."
cd backend
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating backend .env file..."
    cat > .env << EOF
MONGO_URI=mongodb://localhost:27017/collegeSystem
JWT_SECRET=your_jwt_secret
PORT=5000
CLIENT_URL=http://localhost:3000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
EMAIL_FROM=noreply@college.edu
EOF
    echo "Backend .env file created. Please update it with your actual values."
fi

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd ../frontend
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating frontend .env file..."
    cat > .env << EOF
REACT_APP_API_URL=http://localhost:5000/api
EOF
fi

# Install ML model dependencies
echo "Installing ML model dependencies..."
cd ../ml-models/face_recognition
pip3 install -r requirements.txt

cd ../recommendation
pip3 install -r requirements.txt

echo "Setup completed successfully!"
echo ""
echo "Next steps:"
echo "1. Start MongoDB: mongod"
echo "2. Start backend: cd backend && npm start"
echo "3. Start frontend: cd frontend && npm start"
echo "4. Train ML models: cd ml-models/face_recognition && python3 train.py"
echo "5. Train recommendation model: cd ml-models/recommendation && python3 train.py"