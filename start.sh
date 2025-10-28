#!/bin/bash

# Observability 3.0 AI-Powered APM Startup Script

echo "🚀 Starting Observability 3.0 AI-Powered APM Stack..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cat > .env << EOF
# AI Configuration
OLLAMA_MODEL=llama2
CLAUDE_API_KEY=your_claude_api_key_here

# Database
POSTGRES_PASSWORD=password

# Grafana
GRAFANA_ADMIN_PASSWORD=admin123

# n8n
N8N_BASIC_AUTH_PASSWORD=admin123

# MCP Server
MCP_SERVER_PORT=3001
EOF
    echo "✅ .env file created. Please update with your actual values."
fi

# Pull required images
echo "📥 Pulling Docker images..."
docker-compose pull

# Start services
echo "🔄 Starting services..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 30

# Check service health
echo "🔍 Checking service health..."

# Check Prometheus
if curl -s http://localhost:9090/-/healthy > /dev/null; then
    echo "✅ Prometheus is healthy"
else
    echo "❌ Prometheus is not responding"
fi

# Check Grafana
if curl -s http://localhost:3000/api/health > /dev/null; then
    echo "✅ Grafana is healthy"
else
    echo "❌ Grafana is not responding"
fi

# Check Ollama
if curl -s http://localhost:11434/api/tags > /dev/null; then
    echo "✅ Ollama is healthy"
else
    echo "❌ Ollama is not responding"
fi

# Check MCP Server
if curl -s http://localhost:3001/health > /dev/null; then
    echo "✅ MCP Server is healthy"
else
    echo "❌ MCP Server is not responding"
fi

# Check n8n
if curl -s http://localhost:5678/healthz > /dev/null; then
    echo "✅ n8n is healthy"
else
    echo "❌ n8n is not responding"
fi

echo ""
echo "🎉 Observability 3.0 AI-Powered APM Stack is running!"
echo ""
echo "📊 Access your services:"
echo "   Grafana:      http://localhost:3000 (admin/admin123)"
echo "   Prometheus:   http://localhost:9090"
echo "   AlertManager: http://localhost:9093"
echo "   n8n:          http://localhost:5678 (admin/admin123)"
echo "   Ollama:       http://localhost:11434"
echo "   MCP Server:   http://localhost:3001"
echo "   Sample App:   http://localhost:8081"
echo ""
echo "🤖 To initialize Ollama models:"
echo "   docker exec ollama ollama pull llama2"
echo ""
echo "📈 To view logs:"
echo "   docker-compose logs -f"
echo ""
echo "🛑 To stop the stack:"
echo "   docker-compose down"
echo ""
echo "Happy monitoring! 🚀"
