#!/bin/bash

# Deployment script for AI College System

echo "Deploying AI College System..."

# Build Docker images
echo "Building Docker images..."
docker-compose build

# Start services
echo "Starting services..."
docker-compose up -d

# Wait for services to start
echo "Waiting for services to start..."
sleep 30

# Check if services are running
if docker-compose ps | grep -q "Up"; then
    echo "Deployment successful!"
    echo "Frontend: http://localhost"
    echo "Backend API: http://localhost/api"
    echo "MongoDB: localhost:27017"
else
    echo "Deployment failed. Check logs with: docker-compose logs"
    exit 1
fi