# Observability 3.0 AI-Powered APM

A comprehensive observability stack that integrates AI-powered analysis with traditional monitoring tools. This solution combines Claude (cloud-based) / Ollama (self-hosted) with MCP Server, n8n, Prometheus, Grafana, Loki, Tempo, OpenTelemetry, PostgreSQL Exporter, Node Exporter, cAdvisor, Filebeat, and Alert Manager for live monitoring with Large Language Models.

## 🚀 Features

- **AI-Powered Analysis**: Integration with Claude/Ollama for intelligent insights
- **Complete Observability Stack**: Metrics, Logs, Traces, and Alerts
- **Real-time Monitoring**: Live dashboards and alerting
- **Workflow Automation**: n8n for automated responses
- **MCP Server**: Model Context Protocol for AI integration
- **Container Monitoring**: cAdvisor for container metrics
- **Database Monitoring**: PostgreSQL exporter
- **Log Aggregation**: Filebeat + Elasticsearch + Loki
- **Distributed Tracing**: Tempo + OpenTelemetry

## 📋 Prerequisites

- Docker and Docker Compose
- At least 8GB RAM
- 20GB free disk space
- Git

## 🛠️ Quick Start

### 1. Clone and Setup

```bash
git clone <your-repo>
cd observability-3.0
```

### 2. Start the Stack

```bash
# Start all services
docker-compose up -d

# Check service status
docker-compose ps
```

### 3. Access Services

| Service | URL | Credentials |
|---------|-----|-------------|
| Grafana | http://localhost:3000 | admin/admin123 |
| Prometheus | http://localhost:9090 | - |
| AlertManager | http://localhost:9093 | - |
| n8n | http://localhost:5678 | admin/admin123 |
| Ollama | http://localhost:11434 | - |
| MCP Server | http://localhost:3001 | - |
| Sample App | http://localhost:8081 | - |

### 4. Initialize Ollama Models

```bash
# Pull a model (e.g., llama2)
docker exec ollama ollama pull llama2

# Or use a smaller model for testing
docker exec ollama ollama pull llama2:7b
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# AI Configuration
OLLAMA_MODEL=llama2
CLAUDE_API_KEY=your_claude_api_key_here

# Database
POSTGRES_PASSWORD=your_secure_password

# Grafana
GRAFANA_ADMIN_PASSWORD=your_secure_password

# n8n
N8N_BASIC_AUTH_PASSWORD=your_secure_password
```

### Customizing Dashboards

Dashboards are located in `config/grafana/dashboards/`. You can:

1. Import custom dashboards
2. Modify existing dashboards
3. Create new dashboards via Grafana UI

### Alert Rules

Alert rules are defined in `config/prometheus/alert_rules.yml`. Customize thresholds and conditions as needed.

## 🤖 AI Integration

### MCP Server Endpoints

The MCP Server provides AI-powered analysis endpoints:

```bash
# Analyze metrics
curl -X GET "http://localhost:3001/api/metrics/cpu_usage"

# Get AI insights for alerts
curl -X POST "http://localhost:3001/api/analyze" \
  -H "Content-Type: application/json" \
  -d '{"query": "CPU usage", "data": {"cpu": 85}}'

# Get optimization suggestions
curl -X POST "http://localhost:3001/api/optimize" \
  -H "Content-Type: application/json" \
  -d '{"metrics": {"cpu": 85, "memory": 70}}'
```

### n8n Workflows

Access n8n at http://localhost:5678 to create automated workflows:

1. **Alert Processing**: Automatically analyze alerts with AI
2. **Incident Response**: Trigger automated responses
3. **Report Generation**: Generate AI-powered reports
4. **Optimization Suggestions**: Automated system optimization

## 📊 Monitoring Components

### Metrics Collection
- **Prometheus**: Central metrics store
- **Node Exporter**: System metrics
- **cAdvisor**: Container metrics
- **PostgreSQL Exporter**: Database metrics
- **Custom Metrics**: Application-specific metrics

### Log Management
- **Filebeat**: Log shipping
- **Elasticsearch**: Log storage
- **Loki**: Log aggregation
- **Grafana**: Log visualization

### Distributed Tracing
- **OpenTelemetry**: Instrumentation
- **Tempo**: Trace storage
- **Grafana**: Trace visualization

### Alerting
- **AlertManager**: Alert routing
- **AI Analysis**: Intelligent alert processing
- **n8n**: Automated responses

## 🔍 Usage Examples

### 1. Monitor System Health

```bash
# Check system metrics
curl "http://localhost:9090/api/v1/query?query=up"

# Get AI analysis
curl "http://localhost:3001/api/metrics/up"
```

### 2. Analyze Application Performance

```bash
# Check application metrics
curl "http://localhost:9090/api/v1/query?query=http_requests_total"

# Get AI insights
curl "http://localhost:3001/api/analyze" \
  -H "Content-Type: application/json" \
  -d '{"query": "application performance", "data": {"requests": 1000, "errors": 50}}'
```

### 3. Investigate Issues

```bash
# Search logs
curl "http://localhost:3100/loki/api/v1/query?query={job=\"sample-app\"}"

# Get traces
curl "http://localhost:3200/api/traces/your-trace-id"
```

## 🚨 Alerting

### Alert Rules

The system includes pre-configured alert rules for:

- High CPU usage (>80%)
- High memory usage (>85%)
- Low disk space (<10%)
- Container resource usage
- Service availability
- Error rates

### AI-Powered Alert Analysis

When alerts fire, the MCP Server automatically:

1. Analyzes the alert context
2. Provides intelligent insights
3. Suggests remediation steps
4. Triggers automated responses via n8n

## 🔧 Troubleshooting

### Common Issues

1. **Services not starting**
   ```bash
   # Check logs
   docker-compose logs <service-name>
   
   # Restart specific service
   docker-compose restart <service-name>
   ```

2. **AI analysis not working**
   ```bash
   # Check Ollama status
   docker exec ollama ollama list
   
   # Pull model if missing
   docker exec ollama ollama pull llama2
   ```

3. **Metrics not appearing**
   ```bash
   # Check Prometheus targets
   curl "http://localhost:9090/api/v1/targets"
   
   # Verify exporters are running
   docker-compose ps | grep exporter
   ```

### Performance Tuning

1. **Increase resources** for AI models:
   ```yaml
   # In docker-compose.yml
   ollama:
     deploy:
       resources:
         limits:
           memory: 4G
   ```

2. **Adjust retention** for metrics:
   ```yaml
   # In prometheus.yml
   storage.tsdb.retention.time: 30d
   ```

## 📈 Scaling

### Horizontal Scaling

1. **Add more exporters** for additional nodes
2. **Scale Grafana** with multiple instances
3. **Use external storage** for Prometheus

### Vertical Scaling

1. **Increase memory** for AI models
2. **Add CPU cores** for processing
3. **Use SSD storage** for better I/O

## 🔒 Security

### Best Practices

1. **Change default passwords**
2. **Use HTTPS** in production
3. **Implement authentication**
4. **Restrict network access**
5. **Regular security updates**

### Production Deployment

```bash
# Use production docker-compose
docker-compose -f docker-compose.prod.yml up -d

# Enable SSL/TLS
# Configure authentication
# Set up monitoring for the monitoring stack
```

## 📚 Additional Resources

- [Prometheus Documentation](https://prometheus.io/docs/)
- [Grafana Documentation](https://grafana.com/docs/)
- [OpenTelemetry Documentation](https://opentelemetry.io/docs/)
- [Ollama Documentation](https://ollama.ai/docs)
- [n8n Documentation](https://docs.n8n.io/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:

1. Check the troubleshooting section
2. Review the logs
3. Open an issue on GitHub
4. Join our community discussions

---

**Happy Monitoring! 🚀**
