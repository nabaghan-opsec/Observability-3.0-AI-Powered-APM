# Observability 3.0 AI-Powered APM - Usage Guide

## 🎯 Getting Started

### Quick Start Commands

```bash
# Make startup script executable
chmod +x start.sh

# Start the entire stack
./start.sh

# Or manually start with Docker Compose
docker-compose up -d

# Check service status
docker-compose ps

# View logs
docker-compose logs -f
```

## 🤖 AI Integration Workflow

### 1. Initialize AI Models

```bash
# Pull Ollama models
docker exec ollama ollama pull llama2
docker exec ollama ollama pull codellama  # For code analysis
docker exec ollama ollama pull mistral    # Alternative model

# List available models
docker exec ollama ollama list
```

### 2. Test AI Integration

```bash
# Test MCP Server health
curl http://localhost:3001/health

# Test AI analysis
curl -X POST "http://localhost:3001/api/analyze" \
  -H "Content-Type: application/json" \
  -d '{"query": "CPU usage analysis", "data": {"cpu": 85, "memory": 70}}'

# Test optimization suggestions
curl -X POST "http://localhost:3001/api/optimize" \
  -H "Content-Type: application/json" \
  -d '{"metrics": {"cpu": 85, "memory": 70, "disk": 60}}'
```

## 📊 Monitoring Workflows

### 1. System Health Monitoring

```bash
# Check system metrics
curl "http://localhost:9090/api/v1/query?query=up"

# Get AI-powered insights
curl "http://localhost:3001/api/metrics/up"

# Check specific metrics
curl "http://localhost:9090/api/v1/query?query=node_cpu_seconds_total"
```

### 2. Application Performance Monitoring

```bash
# Monitor HTTP requests
curl "http://localhost:9090/api/v1/query?query=http_requests_total"

# Check response times
curl "http://localhost:9090/api/v1/query?query=http_request_duration_seconds"

# Get AI analysis of performance
curl -X POST "http://localhost:3001/api/analyze" \
  -H "Content-Type: application/json" \
  -d '{"query": "application performance", "data": {"requests": 1000, "errors": 50, "avg_response_time": 0.5}}'
```

### 3. Container Monitoring

```bash
# Check container metrics
curl "http://localhost:9090/api/v1/query?query=container_cpu_usage_seconds_total"

# Monitor container memory
curl "http://localhost:9090/api/v1/query?query=container_memory_usage_bytes"

# Get container insights
curl "http://localhost:3001/api/metrics/container_cpu_usage_seconds_total"
```

## 🔍 Log Analysis

### 1. Search Logs with Loki

```bash
# Search application logs
curl "http://localhost:3100/loki/api/v1/query?query={job=\"sample-app\"}"

# Search error logs
curl "http://localhost:3100/loki/api/v1/query?query={job=\"sample-app\"} |= \"error\""

# Search by time range
curl "http://localhost:3100/loki/api/v1/query_range?query={job=\"sample-app\"}&start=2024-01-01T00:00:00Z&end=2024-01-01T23:59:59Z"
```

### 2. AI-Powered Log Analysis

```bash
# Analyze logs with AI
curl -X POST "http://localhost:3001/api/analyze" \
  -H "Content-Type: application/json" \
  -d '{"query": "log analysis", "data": {"logs": "Error: Database connection failed", "level": "error"}}'
```

## 🔗 Distributed Tracing

### 1. Trace Analysis

```bash
# Get trace by ID
curl "http://localhost:3200/api/traces/your-trace-id"

# Search traces
curl "http://localhost:3200/api/search?tags=service.name=sample-app"

# Get trace insights
curl -X POST "http://localhost:3001/api/analyze" \
  -H "Content-Type: application/json" \
  -d '{"query": "trace analysis", "data": {"trace_id": "abc123", "duration": 1.5, "spans": 10}}'
```

### 2. Performance Analysis

```bash
# Analyze trace performance
curl -X POST "http://localhost:3001/api/optimize" \
  -H "Content-Type: application/json" \
  -d '{"metrics": {"trace_duration": 1.5, "span_count": 10, "error_rate": 0.05}}'
```

## 🚨 Alert Management

### 1. Alert Processing

```bash
# Check active alerts
curl "http://localhost:9093/api/v1/alerts"

# Get alert insights
curl -X POST "http://localhost:3001/api/alerts/critical" \
  -H "Content-Type: application/json" \
  -d '{"alertname": "HighCPUUsage", "instance": "server1", "value": 85}'
```

### 2. n8n Workflow Automation

```bash
# Test webhook endpoint
curl -X POST "http://localhost:5678/webhook/critical-alert" \
  -H "Content-Type: application/json" \
  -d '{"alertname": "HighCPUUsage", "instance": "server1", "value": 85}'

# Check workflow status
curl "http://localhost:5678/api/v1/workflows"
```

## 📈 Dashboard Usage

### 1. Grafana Dashboards

Access Grafana at http://localhost:3000 (admin/admin123)

**Pre-built Dashboards:**
- System Overview: CPU, Memory, Disk usage
- Application Performance: HTTP metrics, response times
- Container Monitoring: Container resource usage
- AI Insights: AI-powered analysis results

### 2. Custom Dashboards

```bash
# Create custom dashboard
curl -X POST "http://localhost:3000/api/dashboards/db" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-api-key" \
  -d '{"dashboard": {"title": "Custom Dashboard", "panels": []}}'
```

## 🔧 Advanced Configuration

### 1. Custom Alert Rules

Edit `config/prometheus/alert_rules.yml`:

```yaml
groups:
  - name: custom-alerts
    rules:
      - alert: CustomAlert
        expr: your_metric > threshold
        for: 5m
        labels:
          severity: warning
        annotations:
          summary: "Custom alert triggered"
```

### 2. Custom Dashboards

Create JSON files in `config/grafana/dashboards/`:

```json
{
  "dashboard": {
    "title": "Custom Dashboard",
    "panels": [
      {
        "title": "Custom Metric",
        "targets": [
          {
            "expr": "your_custom_metric"
          }
        ]
      }
    ]
  }
}
```

### 3. AI Model Configuration

```bash
# Use different models
docker exec ollama ollama pull mistral
docker exec ollama ollama pull codellama

# Update MCP Server to use different model
# Edit mcp-server/index.js and change model name
```

## 🚀 Production Deployment

### 1. Security Hardening

```bash
# Change default passwords
# Update .env file with secure passwords

# Enable HTTPS
# Configure SSL certificates

# Set up authentication
# Configure LDAP/OAuth integration
```

### 2. Scaling

```bash
# Scale Grafana
docker-compose up -d --scale grafana=3

# Use external storage
# Configure Prometheus with external storage

# Add more exporters
# Deploy exporters on additional nodes
```

### 3. Backup

```bash
# Backup Grafana dashboards
curl "http://localhost:3000/api/dashboards/home" > dashboards-backup.json

# Backup Prometheus data
docker exec prometheus promtool tsdb create-blocks-from openmetrics /backup/metrics.txt /backup/

# Backup configuration
tar -czf config-backup.tar.gz config/
```

## 🔍 Troubleshooting

### 1. Service Issues

```bash
# Check service logs
docker-compose logs prometheus
docker-compose logs grafana
docker-compose logs ollama

# Restart specific service
docker-compose restart prometheus

# Check service health
curl http://localhost:9090/-/healthy
curl http://localhost:3000/api/health
```

### 2. AI Integration Issues

```bash
# Check Ollama status
docker exec ollama ollama list

# Test AI endpoint
curl http://localhost:11434/api/tags

# Check MCP Server logs
docker-compose logs mcp-server
```

### 3. Performance Issues

```bash
# Check resource usage
docker stats

# Monitor system metrics
curl "http://localhost:9090/api/v1/query?query=node_cpu_seconds_total"

# Get AI optimization suggestions
curl -X POST "http://localhost:3001/api/optimize" \
  -H "Content-Type: application/json" \
  -d '{"metrics": {"cpu": 90, "memory": 80, "disk": 70}}'
```

## 📚 API Reference

### MCP Server Endpoints

- `GET /health` - Health check
- `GET /api/metrics/:query` - Get metrics with AI insights
- `POST /api/analyze` - AI analysis of data
- `POST /api/optimize` - Get optimization suggestions
- `POST /api/alerts/critical` - Process critical alerts
- `POST /api/alerts/warning` - Process warning alerts

### Prometheus API

- `GET /api/v1/query` - Query metrics
- `GET /api/v1/targets` - List targets
- `GET /api/v1/alerts` - List alerts

### Grafana API

- `GET /api/dashboards` - List dashboards
- `POST /api/dashboards/db` - Create dashboard
- `GET /api/datasources` - List data sources

## 🎓 Learning Resources

1. **Prometheus**: https://prometheus.io/docs/
2. **Grafana**: https://grafana.com/docs/
3. **OpenTelemetry**: https://opentelemetry.io/docs/
4. **Ollama**: https://ollama.ai/docs
5. **n8n**: https://docs.n8n.io/

## 🤝 Community Support

- GitHub Issues: Report bugs and feature requests
- Discussions: Community discussions and Q&A
- Documentation: Comprehensive guides and tutorials
- Examples: Sample configurations and use cases

---

**Happy Monitoring with AI! 🚀🤖**
