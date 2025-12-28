const express = require('express');
const router = express.Router();
const { getUser, saveUser } = require('../controllers/userController');

router.route('/').get(getUser).post(saveUser);

module.exports = router;