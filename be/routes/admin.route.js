const router = require('express').Router();
const adminController = require('../controllers/admin.controller');

router.post('/', adminController.createUser);
router.get('/', adminController.getAllUsers);

module.exports = router;