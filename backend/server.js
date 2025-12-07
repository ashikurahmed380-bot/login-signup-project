const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// Home page
app.get('/', (req, res) => {
    res.send(`
        <div style="font-family: Arial, sans-serif; padding: 40px;">
            <h1>Authentication System Backend</h1>
            <p><strong>Status:</strong> Running</p>
            <p><strong>Port:</strong> ${PORT}</p>
            
            <h2>Available Endpoints:</h2>
            <ul>
                <li><a href="/api/auth/test">GET /api/auth/test</a> - Test endpoint</li>
                <li><a href="/api/auth/health">GET /api/auth/health</a> - Health check</li>
                <li>POST /api/auth/signup - Create new account</li>
                <li>POST /api/auth/login - Login to account</li>
            </ul>
            
            <h2>Test Credentials:</h2>
            <p>For login, use password: <code>123456</code></p>
        </div>
    `);
});

// Error handling for undefined routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.originalUrl
    });
});

app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
    console.log(`API Base: http://localhost:${PORT}/api`);
    console.log(`Ready to receive requests!`);
    console.log(`\nTest endpoints:`);
    console.log(`   http://localhost:${PORT}/api/auth/test`);
    console.log(`   http://localhost:${PORT}/api/auth/health`);
});