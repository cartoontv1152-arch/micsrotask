#!/usr/bin/env bash

set -e

echo "🚀 Starting Skill Bounty Application Setup..."

# Initialize variables
APP_ID=""

# Setup Linera network
eval "$(linera net helper)"
linera_spawn linera net up --with-faucet

export LINERA_FAUCET_URL=http://localhost:8080

# Initialize wallet and request chain
echo "💰 Initializing wallet..."
linera wallet init --faucet="$LINERA_FAUCET_URL" || true
linera wallet request-chain --faucet="$LINERA_FAUCET_URL" || true

# Build Rust contract
echo "🔨 Building Rust contract..."
cd apps/skillbounty
if cargo build --release --target wasm32-unknown-unknown; then
    echo "✅ Contract built successfully"
    cd ../..
    
    # Publish bytecode (optional - frontend can work without it for demo)
    echo "📦 Publishing contract bytecode..."
    if BYTECODE_ID=$(linera project publish-bytecode apps/skillbounty/target/wasm32-unknown-unknown/release/skillbounty.wasm --json 2>/dev/null | jq -r '.bytecode_id' 2>/dev/null); then
        if [ "$BYTECODE_ID" != "null" ] && [ -n "$BYTECODE_ID" ]; then
            # Create application
            echo "🎯 Creating application..."
            if APP_ID=$(linera project create-application "$BYTECODE_ID" --json-argument '{}' --json 2>/dev/null | jq -r '.application_id' 2>/dev/null); then
                if [ "$APP_ID" != "null" ] && [ -n "$APP_ID" ]; then
                    echo "✅ Application created with ID: $APP_ID"
                else
                    echo "⚠️  Application creation returned empty ID (this is okay for demo)"
                fi
            else
                echo "⚠️  Could not create application (frontend will still work)"
            fi
        else
            echo "⚠️  Bytecode ID is empty (frontend will still work)"
        fi
    else
        echo "⚠️  Could not publish bytecode (frontend will still work with mock data)"
    fi
else
    echo "⚠️  Contract build failed, but frontend will still work with mock data"
    cd ../..
fi

# Start Linera service
echo "🌐 Starting Linera service..."
# Kill any existing linera service if needed
pkill -f "linera service" 2>/dev/null || true
sleep 1
linera service --port 9001 &

# Wait for service to be ready
sleep 5

# Build and run frontend
echo "🎨 Building frontend..."
cd skillbounty-web

# Source nvm to get pnpm
export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
    # Temporarily disable unbound variable check for nvm
    set +u
    \. "$NVM_DIR/nvm.sh"
    # Use default node version
    nvm use default 2>/dev/null || nvm use node 2>/dev/null || true
    set -u
    # Add node to PATH (find the latest installed version)
    if [ -d "$NVM_DIR/versions/node" ]; then
        NODE_VERSION=$(ls -1 "$NVM_DIR/versions/node" | sort -V | tail -1)
        if [ -n "$NODE_VERSION" ]; then
            export PATH="$NVM_DIR/versions/node/$NODE_VERSION/bin:$PATH"
        fi
    fi
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📥 Installing frontend dependencies..."
    if command -v pnpm &> /dev/null; then
        pnpm install
    elif command -v npm &> /dev/null; then
        npm install
    else
        echo "❌ Neither pnpm nor npm found!"
        exit 1
    fi
fi

# Start frontend dev server
echo "🚀 Starting frontend server..."
if command -v pnpm &> /dev/null; then
    pnpm dev --host 0.0.0.0 &
elif command -v npm &> /dev/null; then
    npm run dev -- --host 0.0.0.0 &
else
    echo "❌ Neither pnpm nor npm found!"
    exit 1
fi

echo "✨ Setup complete!"
echo "📱 Frontend: http://localhost:5173"
if [ -n "$APP_ID" ]; then
    echo "🔗 Application ID: $APP_ID"
else
    echo "ℹ️  Running in demo mode (frontend will use mock data)"
fi
echo ""
echo "Press Ctrl+C to stop all services"

# Keep script running
# Set up trap to clean up on exit
cleanup() {
    echo ""
    echo "🛑 Shutting down services..."
    JOBS=$(jobs -p)
    if [ -n "$JOBS" ]; then
        echo "$JOBS" | xargs kill 2>/dev/null || true
    fi
    exit 0
}
trap cleanup EXIT INT TERM
wait
