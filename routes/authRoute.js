const express = require('express');
const {registerController} = require('../controllers/authController.js');

//route object
const router = express.Router();

//Register || POST
router.post('/register', registerController);

module.exports = router;

