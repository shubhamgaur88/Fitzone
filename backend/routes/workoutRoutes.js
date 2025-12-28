const express = require('express');
const router = express.Router();
const { getWorkouts, addWorkout, deleteWorkout } = require('../controllers/workoutController');

router.route('/').get(getWorkouts).post(addWorkout);
router.route('/:id').delete(deleteWorkout);

module.exports = router;