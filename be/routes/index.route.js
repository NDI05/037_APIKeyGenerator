const Router = require('express').Router();
const userRoutes = require('./user.route');
const adminRoutes = require('./admin.route');

// Mount admin routes at /admins
Router.use('/admins', adminRoutes);

// Mount user routes at /users
Router.use('/users', userRoutes);

module.exports = Router;