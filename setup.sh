#!/bin/bash
# Quick Start Setup Script for Intek Solution

echo "🚀 Intek Lankan Solution - Quick Start Setup"
echo "==========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi

echo "✓ Node.js $(node --version) found"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✓ npm $(npm --version) found"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo ""
echo "⚙️  Setting up Firebase..."
echo ""
echo "1. Create a .env.local file (copy from .env.local.example)"
echo "2. Add your Firebase project credentials"
echo ""
echo "3. Firebase Collections to create in Firestore:"
echo "   - users (user profiles)"
echo "   - orders (order data)"
echo "   - products (product catalog)"
echo "   - templates (design templates)"
echo "   - messages (chat messages)"
echo "   - receipts (payment receipts)"
echo ""

# Ask if user wants to start dev server
read -p "Start development server? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "🔥 Starting development server..."
    npm run dev
fi
