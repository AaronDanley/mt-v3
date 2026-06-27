#!/bin/bash

echo "🎬 My Movies List - Setup Guide"
echo "================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install it from https://nodejs.org/"
    exit 1
fi

echo "✅ npm version: $(npm -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ Dependencies installed!"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created!"
    echo ""
    echo "⚠️  Important: You need to add your OMDb API key to .env"
    echo "   1. Visit https://www.omdbapi.com/apikey.aspx"
    echo "   2. Sign up for a free account"
    echo "   3. Copy your API key"
    echo "   4. Open .env and replace 'your_api_key_here' with your actual key"
    echo ""
else
    echo "✅ .env file already exists"
    echo ""
fi

echo "🚀 To start the server, run:"
echo "   npm start"
echo ""
echo "   For development with auto-reload, run:"
echo "   npm run dev"
echo ""
echo "Then open http://localhost:5000 in your browser"
echo ""
