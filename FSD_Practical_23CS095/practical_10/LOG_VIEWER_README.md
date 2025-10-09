# Server Log Viewer

A web-based tool for developers to view server error logs through a browser interface. This Express.js application provides a secure and user-friendly way to access and analyze log files without requiring direct server access.

## Features

- **Web-based Log Viewing**: View log files directly in your browser
- **File Management**: List and select from available log files
- **Security**: Protected against directory traversal attacks
- **Modern UI**: Clean, responsive interface with syntax highlighting
- **Real-time**: Refresh file list and reload logs as needed
- **File Information**: Display file size, modification date, and line count
- **Error Handling**: Comprehensive error handling for missing or inaccessible files

## Installation

1. Clone or download the project files
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

1. **Start the server**:
   ```bash
   npm run server
   ```
2. **Open your browser** and navigate to:

   ```
   http://localhost:3001
   ```

3. **View logs**:
   - Select a log file from the dropdown menu
   - Click "Load Log" to view the file contents
   - Use "Refresh List" to update the available files

## Project Structure

```
practical_10/
├── server.js              # Express.js server with API endpoints
├── package.json           # Project dependencies and scripts
├── public/
│   └── index.html         # Frontend web interface
├── logs/                  # Directory containing log files
│   ├── application.txt    # Sample application logs
│   ├── server.txt         # Sample server logs
│   └── security.txt       # Sample security logs
└── README.md              # This file
```

## API Endpoints

### GET `/api/logs`

Returns a list of available log files (.txt files only).

**Response**:

```json
{
  "files": ["application.txt", "server.txt", "security.txt"]
}
```

### GET `/api/logs/:filename`

Returns the content and metadata of a specific log file.

**Parameters**:

- `filename`: Name of the log file (must end with .txt)

**Response**:

```json
{
  "name": "application.txt",
  "size": 2048,
  "lastModified": "2024-01-15T18:30:00.000Z",
  "content": "log file content...",
  "lineCount": 42
}
```

## Security Features

1. **File Type Restriction**: Only `.txt` files are accessible
2. **Directory Traversal Protection**: Prevents access to files outside the logs directory
3. **Input Validation**: Validates filenames to prevent malicious requests
4. **Error Information Limiting**: Provides helpful error messages without exposing system details

## Error Handling

The application handles various error scenarios:

- **Missing Files**: Clear error message when requested file doesn't exist
- **Access Permissions**: Handles permission denied errors gracefully
- **Empty Directory**: Informative message when no log files are found
- **Server Errors**: Generic error handling for unexpected issues
- **Invalid Requests**: Validation for malformed requests

## Sample Log Files

The application comes with three sample log files:

1. **application.txt**: Application-level errors, database issues, payment failures
2. **server.txt**: Server startup, system events, maintenance logs
3. **security.txt**: Security incidents, attack attempts, access violations

## Configuration

### Port Configuration

The server runs on port 3001 by default. You can change this by setting the `PORT` environment variable:

```bash
PORT=8080 npm run server
```

### Log Directory

Logs are read from the `logs/` directory in the project root. You can modify the path in `server.js` if needed:

```javascript
const logsDirectory = path.join(__dirname, "logs");
```

## Development

To run the server in development mode with auto-restart:

```bash
npm install -g nodemon
nodemon server.js
```

## Browser Compatibility

The application works with all modern browsers that support:

- ES6 JavaScript features
- CSS Grid and Flexbox
- Fetch API

## Troubleshooting

### Common Issues

1. **Port Already in Use**: If port 3001 is busy, change the port or stop other services
2. **No Log Files Found**: Ensure `.txt` files exist in the `logs/` directory
3. **Permission Errors**: Check file system permissions for the logs directory

### Log File Requirements

- Files must have `.txt` extension
- Files must be readable by the Node.js process
- Files should be placed in the `logs/` directory

## Contributing

Feel free to enhance the application with additional features:

- File filtering and search functionality
- Real-time log streaming
- Log level filtering (ERROR, WARN, INFO)
- Download functionality
- Authentication and authorization

## License

This project is open source and available under the ISC License.
