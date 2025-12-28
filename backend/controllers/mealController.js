const Meal = require('../models/Meal');

// @desc    Get all meals
// @route   GET /api/meals
// @access  Public
const getMeals = async (req, res) => {
  try {
    const meals = await Meal.find().sort({ date: -1 });
    res.json(meals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a meal
// @route   POST /api/meals
// @access  Public
const addMeal = async (req, res) => {
  try {
    const { name, calories, protein, carbs, fats, mealType } = req.body;
    
    const meal = await Meal.create({
      name,
      calories,
      protein,
      carbs,
      fats,
      mealType
    });
    
    res.json({ success: true, meal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a meal
// @route   DELETE /api/meals/:id
// @access  Public
const deleteMeal = async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id);
    
    if (!meal) {
      return res.status(404).json({ message: 'Meal not found' });
    }
    
    await meal.remove();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMeals,
  addMeal,
  deleteMeal
};