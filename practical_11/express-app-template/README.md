# Express.js App Template

A basic Express.js application template designed for team onboarding and as a foundation for future web applications.

## Features

- ✅ Basic Express.js server setup
- ✅ `/home` route serving as a dashboard page
- ✅ Static file serving
- ✅ Error handling middleware
- ✅ API status endpoint
- ✅ Modular structure ready for expansion

## Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. **Clone or copy this template**

   ```bash
   cd express-app-template
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   Or for production:

   ```bash
   npm start
   ```

4. **Open your browser**
   - Main page: http://localhost:3000
   - Dashboard: http://localhost:3000/home
   - API Status: http://localhost:3000/api/status

## Project Structure

```
express-app-template/
├── server.js              # Main application file
├── package.json           # Dependencies and scripts
├── README.md             # This file
├── public/               # Static files (CSS, images, JS)
│   └── styles.css        # Global styles
├── routes/               # Route modules (for future expansion)
├── views/                # Template files (EJS setup included)
└── node_modules/         # Dependencies
```

## Available Routes

- `GET /` - Welcome page with navigation
- `GET /home` - Dashboard home page (main feature)
- `GET /api/status` - API health check endpoint

## Customization Guide

### Adding New Routes

1. Create route files in the `routes/` directory:

   ```javascript
   // routes/users.js
   const express = require("express");
   const router = express.Router();

   router.get("/", (req, res) => {
     res.json({ message: "Users route" });
   });

   module.exports = router;
   ```

2. Import and use in `server.js`:
   ```javascript
   const userRoutes = require("./routes/users");
   app.use("/users", userRoutes);
   ```

### Adding Templates

This template is configured for EJS. Create `.ejs` files in the `views/` directory:

```html
<!-- views/dashboard.ejs -->
<!DOCTYPE html>
<html>
  <head>
    <title>Dashboard</title>
    <link rel="stylesheet" href="/styles.css" />
  </head>
  <body>
    <h1>Welcome, <%= user.name %>!</h1>
  </body>
</html>
```

### Environment Variables

Create a `.env` file for environment-specific configuration:

```
PORT=3000
NODE_ENV=development
DATABASE_URL=your_database_url
```

## Next Steps

This template provides a solid foundation. Consider adding:

- **Database Integration** (MongoDB, PostgreSQL, MySQL)
- **Authentication** (Passport.js, JWT)
- **Template Engine** (EJS, Handlebars, Pug)
- **Validation** (express-validator, Joi)
- **Logging** (Morgan, Winston)
- **Testing** (Jest, Mocha)
- **Security** (Helmet, CORS)

## Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (placeholder)

## License

MIT

---

**Happy coding! 🚀**
