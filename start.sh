#!/bin/bash

echo "🚀 Launching Experiment 8 Premium Hub..."
echo "----------------------------------------"

# 1. Kill any existing processes on port 3000 and 5000 (Windows specific)
echo "🧹 Cleaning up port conflicts (Ports 3000 & 5000)..."
# We'll use a more robust way to find and kill the PID on Windows from Git Bash
for port in 3000 5000
do
    pid=$(netstat -ano | grep ":$port" | grep LISTENING | awk '{print $5}' | head -n 1)
    if [ ! -z "$pid" ]; then
        echo "Killing process $pid on port $port..."
        taskkill //F //PID $pid 2> /dev/null
    fi
done

# 2. Check for dependencies
if [ ! -d "node_modules" ] || [ ! -d "backend/node_modules" ] || [ ! -d "frontend/node_modules" ]; then
    echo "📦 Dependencies missing. Running installation (this may take a minute)..."
    npm run install:all
else
    echo "✅ Dependencies verified."
fi

# 3. Start the application
echo "✨ Starting Frontend and Backend..."
npm start
