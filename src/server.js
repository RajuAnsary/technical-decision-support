import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { RefereeSystem } from './RefereeSystem.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// Initialize The Referee system
const referee = new RefereeSystem();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// API endpoint for analysis
app.post('/api/analyze', async (req, res) => {
    try {
        console.log('Received analysis request:', req.body);
        
        // Validate request
        const validation = referee.validateRequest(req.body);
        if (!validation.isValid) {
            return res.status(400).json({
                error: 'Invalid request',
                issues: validation.issues
            });
        }

        // Perform analysis
        const result = await referee.analyze(req.body);
        
        console.log('Analysis completed successfully');
        res.json(result);
    } catch (error) {
        console.error('Analysis error:', error);
        res.status(500).json({
            error: 'Analysis failed',
            message: error.message
        });
    }
});

// API endpoint to get example problems
app.get('/api/examples', (req, res) => {
    try {
        const examples = referee.getExampleProblems();
        res.json(examples);
    } catch (error) {
        console.error('Error getting examples:', error);
        res.status(500).json({
            error: 'Failed to get examples',
            message: error.message
        });
    }
});

// API endpoint to get supported domains and constraints
app.get('/api/metadata', (req, res) => {
    try {
        res.json({
            domains: referee.getSupportedDomains(),
            constraints: referee.getSupportedConstraints()
        });
    } catch (error) {
        console.error('Error getting metadata:', error);
        res.status(500).json({
            error: 'Failed to get metadata',
            message: error.message
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Server error:', error);
    res.status(500).json({
        error: 'Internal server error',
        message: error.message
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Not found',
        message: `Route ${req.method} ${req.path} not found`
    });
});

// Start server
app.listen(port, () => {
    console.log(`🏛️  The Referee server running at http://localhost:${port}`);
    console.log(`📊 API endpoints:`);
    console.log(`   POST /api/analyze - Analyze a decision problem`);
    console.log(`   GET  /api/examples - Get example problems`);
    console.log(`   GET  /api/metadata - Get supported domains and constraints`);
    console.log(`   GET  /api/health - Health check`);
    console.log(`🌐 Open http://localhost:${port} in your browser to use the web interface`);
});

export default app;