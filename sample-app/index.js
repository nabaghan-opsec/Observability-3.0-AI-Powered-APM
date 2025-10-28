const express = require('express');
const client = require('prom-client');

// Initialize OpenTelemetry
require('./tracing');

const app = express();
const PORT = process.env.PORT || 8080;

// Prometheus metrics
const register = new client.Registry();
client.collectDefaultMetrics({ register });

// Custom metrics
const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.3, 0.5, 0.7, 1, 3, 5, 7, 10]
});

const httpRequestTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code']
});

const activeConnections = new client.Gauge({
  name: 'active_connections',
  help: 'Number of active connections'
});

register.registerMetric(httpRequestDuration);
register.registerMetric(httpRequestTotal);
register.registerMetric(activeConnections);

// Middleware for metrics
app.use((req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    const labels = {
      method: req.method,
      route: req.route?.path || req.path,
      status_code: res.statusCode
    };
    
    httpRequestDuration.observe(labels, duration);
    httpRequestTotal.inc(labels);
  });
  
  next();
});

app.use(express.json());

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.get('/metrics', (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(register.metrics());
});

app.get('/api/users', (req, res) => {
  // Simulate some processing time
  setTimeout(() => {
    res.json([
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
    ]);
  }, Math.random() * 100);
});

app.get('/api/users/:id', (req, res) => {
  const { id } = req.params;
  
  // Simulate occasional errors
  if (Math.random() < 0.1) {
    return res.status(500).json({ error: 'Internal server error' });
  }
  
  setTimeout(() => {
    res.json({
      id: parseInt(id),
      name: `User ${id}`,
      email: `user${id}@example.com`
    });
  }, Math.random() * 200);
});

app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  
  setTimeout(() => {
    res.status(201).json({
      id: Math.floor(Math.random() * 1000),
      name,
      email
    });
  }, Math.random() * 150);
});

app.get('/api/slow', (req, res) => {
  // Simulate slow endpoint
  setTimeout(() => {
    res.json({ message: 'This is a slow endpoint' });
  }, 3000);
});

app.get('/api/error', (req, res) => {
  // Simulate error endpoint
  res.status(500).json({ error: 'Simulated error' });
});

// Simulate connection tracking
let connections = 0;
app.use((req, res, next) => {
  connections++;
  activeConnections.set(connections);
  
  res.on('finish', () => {
    connections--;
    activeConnections.set(connections);
  });
  
  next();
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Sample app running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Metrics: http://localhost:${PORT}/metrics`);
});
