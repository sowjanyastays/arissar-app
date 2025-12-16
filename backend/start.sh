#!/bin/bash

# Start script for FastAPI backend
# Makes it easier to run the development server

echo "Starting Arissar FastAPI Backend..."
echo "=================================="

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Virtual environment not found. Creating one..."
    python -m venv venv
    echo "Virtual environment created!"
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Check if dependencies are installed
if [ ! -f "venv/bin/uvicorn" ]; then
    echo "Dependencies not found. Installing..."
    pip install -r requirements.txt
    echo "Dependencies installed!"
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "Warning: .env file not found!"
    echo "Copying .env.example to .env..."
    cp .env.example .env
    echo "Please update .env with your configuration!"
fi

# Start the server
echo ""
echo "Starting FastAPI server on http://0.0.0.0:8000"
echo "API Docs: http://localhost:8000/api/v1/docs"
echo "Press CTRL+C to stop"
echo ""

uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
