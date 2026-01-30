const express = require('express');
const routes = express.Router();

const authRoutes = require('./auth.routes')
// const userRoutes = require('./user.routes')
// const locationRoutes = require('./location.routes')
// const taskRoutes = require('./task.routes')
// const activityRoutes = require('./activity.routes')
// const leaveRoutes = require('./leave.routes');
// const RoleRoutes = require('./role.routes');


//auth routes
routes.use('/auth', authRoutes)

//user routes
// routes.use('/user', userRoutes)

//activity module routes
// routes.use('/activity', activityRoutes)

// routes.use('/role', RoleRoutes)

module.exports = routes