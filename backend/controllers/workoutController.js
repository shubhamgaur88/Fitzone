const Workout = require('../models/Workout');

// @desc    Get all workouts
// @route   GET /api/workouts
// @access  Public
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find().sort({ date: -1 });
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a workout
// @route   POST /api/workouts
// @access  Public
const addWorkout = async (req, res) => {
  try {
    const { name, duration, calories, notes } = req.body;
    
    const workout = await Workout.create({
      name,
      duration,
      calories,
      notes
    });
    
    res.json({ success: true, workout });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a workout
// @route   DELETE /api/workouts/:id
// @access  Public
const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);
    
    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }
    
    await workout.remove();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getWorkouts,
  addWorkout,
  deleteWorkout
};