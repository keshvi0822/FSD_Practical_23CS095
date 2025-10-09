const express = require('express');
const router = express.Router();

// Home routes
router.get('/', (req, res) => {
  res.render('dashboard', { 
    title: 'Dashboard Home',
    user: { name: 'Team Member' } // This would come from authentication later
  });
});

// Dashboard API routes
router.get('/api/dashboard-stats', (req, res) => {
  res.json({
    stats: {
      totalUsers: 150,
      activeProjects: 12,
      pendingTasks: 25,
      completedToday: 8
    },
    message: 'Dashboard statistics loaded successfully'
  });
});

module.exports = router;