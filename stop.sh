#!/bin/bash

echo "🛑 Stopping all portfolio processes..."

# Kill processes on port 3001 (backend)
PORT_3001=$(lsof -ti:3001)
if [ ! -z "$PORT_3001" ]; then
    kill -9 $PORT_3001 2>/dev/null
    echo "✅ Stopped backend server (port 3001)"
else
    echo "ℹ️  No process found on port 3001"
fi

# Kill processes on port 5173 (frontend)
PORT_5173=$(lsof -ti:5173)
if [ ! -z "$PORT_5173" ]; then
    kill -9 $PORT_5173 2>/dev/null
    echo "✅ Stopped frontend server (port 5173)"
else
    echo "ℹ️  No process found on port 5173"
fi

echo "✅ All portfolio processes stopped"
