const express = require('express');
const axios = require('axios');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const winston = require('winston');

const app = express();
const PORT = process.env.PORT || 3001;

// Configure logging
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'app.log' })
  ]
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// Service URLs
const PROMETHEUS_URL = process.env.PROMETHEUS_URL || 'http://prometheus:9090';
const GRAFANA_URL = process.env.GRAFANA_URL || 'http://grafana:3000';
const LOKI_URL = process.env.LOKI_URL || 'http://loki:3100';
const TEMPO_URL = process.env.TEMPO_URL || 'http://tempo:3200';
const OLLAMA_URL = process.env.OLLAMA_URL || 'http://ollama:11434';

// AI Analysis Functions
class AIAnalyzer {
  constructor() {
    this.ollamaUrl = OLLAMA_URL;
  }

  async analyzeMetrics(query) {
    try {
      const response = await axios.post(`${this.ollamaUrl}/api/generate`, {
        model: 'llama2',
        prompt: `Analyze these observability metrics and provide insights: ${query}`,
        stream: false
      });
      return response.data.response;
    } catch (error) {
      logger.error('AI analysis failed:', error);
      return 'AI analysis temporarily unavailable';
    }
  }

  async generateAlertInsights(alertData) {
    try {
      const prompt = `Analyze this alert and provide actionable insights: ${JSON.stringify(alertData)}`;
      const response = await axios.post(`${this.ollamaUrl}/api/generate`, {
        model: 'llama2',
        prompt: prompt,
        stream: false
      });
      return response.data.response;
    } catch (error) {
      logger.error('Alert analysis failed:', error);
      return 'Alert analysis temporarily unavailable';
    }
  }

  async suggestOptimizations(metrics) {
    try {
      const prompt = `Based on these system metrics, suggest optimizations: ${JSON.stringify(metrics)}`;
      const response = await axios.post(`${this.ollamaUrl}/api/generate`, {
        model: 'llama2',
        prompt: prompt,
        stream: false
      });
      return response.data.response;
    } catch (error) {
      logger.error('Optimization suggestion failed:', error);
      return 'Optimization suggestions temporarily unavailable';
    }
  }
}

const aiAnalyzer = new AIAnalyzer();

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Prometheus integration
app.get('/api/metrics/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const response = await axios.get(`${PROMETHEUS_URL}/api/v1/query`, {
      params: { query }
    });
    
    const aiInsights = await aiAnalyzer.analyzeMetrics(query);
    
    res.json({
      data: response.data.data,
      aiInsights: aiInsights,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Metrics query failed:', error);
    res.status(500).json({ error: 'Failed to fetch metrics' });
  }
});

// Grafana integration
app.get('/api/dashboards', async (req, res) => {
  try {
    const response = await axios.get(`${GRAFANA_URL}/api/dashboards/home`);
    res.json(response.data);
  } catch (error) {
    logger.error('Dashboard fetch failed:', error);
    res.status(500).json({ error: 'Failed to fetch dashboards' });
  }
});

// Loki integration
app.get('/api/logs/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const response = await axios.get(`${LOKI_URL}/loki/api/v1/query`, {
      params: { query }
    });
    res.json(response.data);
  } catch (error) {
    logger.error('Logs query failed:', error);
    res.status(500).json({ error: 'Failed to fetch logs' });
  }
});

// Tempo integration
app.get('/api/traces/:traceId', async (req, res) => {
  try {
    const { traceId } = req.params;
    const response = await axios.get(`${TEMPO_URL}/api/traces/${traceId}`);
    res.json(response.data);
  } catch (error) {
    logger.error('Trace fetch failed:', error);
    res.status(500).json({ error: 'Failed to fetch trace' });
  }
});

// Alert webhooks
app.post('/api/alerts/critical', async (req, res) => {
  try {
    const alertData = req.body;
    logger.warn('Critical alert received:', alertData);
    
    const aiInsights = await aiAnalyzer.generateAlertInsights(alertData);
    
    // Send to n8n for further processing
    await axios.post('http://n8n:5678/webhook/critical-alert', {
      ...alertData,
      aiInsights
    });
    
    res.json({ status: 'processed', aiInsights });
  } catch (error) {
    logger.error('Critical alert processing failed:', error);
    res.status(500).json({ error: 'Failed to process alert' });
  }
});

app.post('/api/alerts/warning', async (req, res) => {
  try {
    const alertData = req.body;
    logger.info('Warning alert received:', alertData);
    
    const aiInsights = await aiAnalyzer.generateAlertInsights(alertData);
    
    res.json({ status: 'processed', aiInsights });
  } catch (error) {
    logger.error('Warning alert processing failed:', error);
    res.status(500).json({ error: 'Failed to process alert' });
  }
});

// AI-powered analysis endpoint
app.post('/api/analyze', async (req, res) => {
  try {
    const { query, data } = req.body;
    const analysis = await aiAnalyzer.analyzeMetrics(`${query}: ${JSON.stringify(data)}`);
    res.json({ analysis, timestamp: new Date().toISOString() });
  } catch (error) {
    logger.error('Analysis failed:', error);
    res.status(500).json({ error: 'Analysis failed' });
  }
});

// Optimization suggestions
app.post('/api/optimize', async (req, res) => {
  try {
    const { metrics } = req.body;
    const suggestions = await aiAnalyzer.suggestOptimizations(metrics);
    res.json({ suggestions, timestamp: new Date().toISOString() });
  } catch (error) {
    logger.error('Optimization suggestion failed:', error);
    res.status(500).json({ error: 'Optimization suggestion failed' });
  }
});

// Start server
app.listen(PORT, () => {
  logger.info(`MCP Server running on port ${PORT}`);
  logger.info(`Prometheus URL: ${PROMETHEUS_URL}`);
  logger.info(`Grafana URL: ${GRAFANA_URL}`);
  logger.info(`Loki URL: ${LOKI_URL}`);
  logger.info(`Tempo URL: ${TEMPO_URL}`);
  logger.info(`Ollama URL: ${OLLAMA_URL}`);
});
