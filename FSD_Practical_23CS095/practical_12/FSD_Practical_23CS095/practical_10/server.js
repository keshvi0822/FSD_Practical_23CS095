const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Serve the main HTML page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint to get list of available log files
app.get('/api/logs', (req, res) => {
    const logsDirectory = path.join(__dirname, 'logs');
    
    try {
        // Check if logs directory exists
        if (!fs.existsSync(logsDirectory)) {
            return res.status(404).json({ 
                error: 'Logs directory not found',
                message: 'The logs directory does not exist on the server.' 
            });
        }

        // Read directory contents
        const files = fs.readdirSync(logsDirectory);
        const logFiles = files.filter(file => file.endsWith('.txt'));

        if (logFiles.length === 0) {
            return res.status(404).json({ 
                error: 'No log files found',
                message: 'No .txt log files were found in the logs directory.' 
            });
        }

        res.json({ files: logFiles });
    } catch (error) {
        console.error('Error reading logs directory:', error);
        res.status(500).json({ 
            error: 'Server error',
            message: 'Unable to read logs directory due to server error.' 
        });
    }
});

// API endpoint to read a specific log file
app.get('/api/logs/:filename', (req, res) => {
    const { filename } = req.params;
    
    // Security check: prevent directory traversal attacks
    if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
        return res.status(400).json({ 
            error: 'Invalid filename',
            message: 'Filename contains invalid characters.' 
        });
    }

    // Ensure the file has .txt extension
    if (!filename.endsWith('.txt')) {
        return res.status(400).json({ 
            error: 'Invalid file type',
            message: 'Only .txt files are allowed.' 
        });
    }

    const filePath = path.join(__dirname, 'logs', filename);

    try {
        // Check if file exists
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ 
                error: 'File not found',
                message: `The log file '${filename}' was not found.` 
            });
        }

        // Check if it's actually a file (not a directory)
        const stats = fs.statSync(filePath);
        if (!stats.isFile()) {
            return res.status(400).json({ 
                error: 'Invalid file',
                message: 'The specified path is not a file.' 
            });
        }

        // Read file content
        const content = fs.readFileSync(filePath, 'utf8');
        
        // Get file information
        const fileInfo = {
            name: filename,
            size: stats.size,
            lastModified: stats.mtime,
            content: content,
            lineCount: content.split('\n').length
        };

        res.json(fileInfo);
    } catch (error) {
        console.error('Error reading file:', error);
        
        // Handle specific error types
        if (error.code === 'ENOENT') {
            res.status(404).json({ 
                error: 'File not found',
                message: `The log file '${filename}' was not found.` 
            });
        } else if (error.code === 'EACCES') {
            res.status(403).json({ 
                error: 'Access denied',
                message: `Permission denied when trying to read '${filename}'.` 
            });
        } else if (error.code === 'EISDIR') {
            res.status(400).json({ 
                error: 'Invalid file',
                message: 'The specified path is a directory, not a file.' 
            });
        } else {
            res.status(500).json({ 
                error: 'Server error',
                message: 'Unable to read the file due to a server error.' 
            });
        }
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ 
        error: 'Internal server error',
        message: 'An unexpected error occurred.' 
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Not found',
        message: 'The requested endpoint was not found.' 
    });
});

app.listen(PORT, () => {
    console.log(`Log Viewer Server running on http://localhost:${PORT}`);
    console.log(`Logs directory: ${path.join(__dirname, 'logs')}`);
});

module.exports = app;