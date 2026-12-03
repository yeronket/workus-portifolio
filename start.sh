#!/bin/bash

# Portfolio Project Startup Script
# This script starts both the backend server and frontend client

echo "======================================"
echo "🚀 Starting Portfolio Application"
echo "======================================"
echo ""

# Check if node_modules exist
if [ ! -d "Client/node_modules" ]; then
    echo "⚠️  Frontend dependencies not found. Installing..."
    cd Client && npm install && cd ..
    echo "✅ Frontend dependencies installed"
    echo ""
fi

if [ ! -d "server/node_modules" ]; then
    echo "⚠️  Backend dependencies not found. Installing..."
    cd server && npm install && cd ..
    echo "✅ Backend dependencies installed"
    echo ""
fi

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "======================================"
    echo "🛑 Stopping servers..."
    echo "======================================"
    kill $(jobs -p) 2>/dev/null
    exit 0
}

# Set trap to cleanup on Ctrl+C
trap cleanup INT TERM

# Start backend server
echo "🔧 Starting Backend Server (Port 3001)..."
(cd server && node index.js) &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 2

# Start frontend client
echo "🎨 Starting Frontend Client (Port 5173)..."
(cd Client && npm run dev) &
FRONTEND_PID=$!

echo ""
echo "======================================"
echo "✅ Application Started Successfully!"
echo "======================================"
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "⚙️  Backend:  http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop both servers"
echo "======================================"
echo ""

# Wait for all background jobs
wait
