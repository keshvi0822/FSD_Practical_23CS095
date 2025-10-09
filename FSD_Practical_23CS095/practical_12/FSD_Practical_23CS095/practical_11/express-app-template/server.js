const express = require('express');
const path = require('path');

// Create Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Set view engine (if you want to use templates later)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
  res.send(`
    <h1>Welcome to Express App Template</h1>
    <p>This is a basic Express.js application template for team onboarding.</p>
    <p><a href="/home">Go to Dashboard Home</a></p>
  `);
});

// Home route - Dashboard page
app.get('/home', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Dashboard - Home</title>
        <style>
            body { 
                font-family: Arial, sans-serif; 
                max-width: 800px; 
                margin: 0 auto; 
                padding: 20px;
                background-color: #f5f5f5;
            }
            .dashboard {
                background: white;
                padding: 30px;
                border-radius: 8px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            h1 { color: #333; }
            .greeting { 
                font-size: 18px; 
                color: #666; 
                margin-bottom: 20px;
            }
            .nav { margin-top: 20px; }
            .nav a { 
                text-decoration: none; 
                color: #007bff; 
                margin-right: 15px;
            }
        </style>
    </head>
    <body>
        <div class="dashboard">
            <h1>Dashboard Home</h1>
            <div class="greeting">
                Welcome to your dashboard! This is the starting point for your application.
            </div>
            <p>This route serves as the foundation for your future web application dashboard.</p>
            <p>You can extend this template by adding:</p>
            <ul>
                <li>User authentication</li>
                <li>Database integration</li>
                <li>API endpoints</li>
                <li>Template engines (EJS, Handlebars, etc.)</li>
                <li>Static file serving</li>
            </ul>
            <div class="nav">
                <a href="/">← Back to Home</a>
                <a href="/api/status">API Status</a>
            </div>
        </div>
    </body>
    </html>
  `);
});

// API route for status check
app.get('/api/status', (req, res) => {
  res.json({
    status: 'success',
    message: 'Express app is running!',
    timestamp: new Date().toISOString(),
    routes: [
      '/ - Welcome page',
      '/home - Dashboard home',
      '/api/status - API status check'
    ]
  });
});

// Handle 404 errors
app.use((req, res) => {
  res.status(404).send(`
    <h1>404 - Page Not Found</h1>
    <p>The requested page could not be found.</p>
    <a href="/">Go back to home</a>
  `);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Dashboard available at http://localhost:${PORT}/home`);
});

module.exports = app;