const Workout = require('../models/Workout');
const Meal = require('../models/Meal');
const User = require('../models/User');

// @desc    Get user stats
// @route   GET /api/stats
// @access  Public
const getStats = async (req, res) => {
  try {
    // Get total workouts
    const totalWorkouts = await Workout.countDocuments();
    
    // Get total meals
    const totalMeals = await Meal.countDocuments();
    
    // Get total calories from meals
    const meals = await Meal.find();
    const totalCalories = meals.reduce((total, meal) => total + meal.calories, 0);
    
    // Calculate BMI if user data exists
    let bmi = null;
    const user = await User.findOne();
    
    if (user && user.weight && user.height) {
      // BMI = weight(kg) / (height(m) * height(m))
      bmi = (user.weight / ((user.height / 100) * (user.height / 100))).toFixed(1);
    }
    
    res.json({
      totalWorkouts,
      totalMeals,
      totalCalories,
      bmi
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getStats
};