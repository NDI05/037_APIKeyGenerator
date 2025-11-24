const router = require('express').Router();
const userController = require('../controllers/user.controller');
// Define user-related routes here
router.post('/api-keys', userController.createApiKey);
router.post('/', userController.saveUser);


module.exports = router;