const User = require('../models/User');

// @desc    Get user profile
// @route   GET /api/user
// @access  Public
const getUser = async (req, res) => {
  try {
    let user = await User.findOne();
    
    if (!user) {
      // Create default user if none exists
      user = await User.create({
        name: 'Default User',
        calorieGoal: 2000
      });
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Save user profile
// @route   POST /api/user
// @access  Public
const saveUser = async (req, res) => {
  try {
    const { name, age, weight, height, goal, calorieGoal } = req.body;
    
    let user = await User.findOne();
    
    if (user) {
      user.name = name;
      user.age = age;
      user.weight = weight;
      user.height = height;
      user.goal = goal;
      user.calorieGoal = calorieGoal;
      
      await user.save();
    } else {
      user = await User.create({
        name,
        age,
        weight,
        height,
        goal,
        calorieGoal
      });
    }
    
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getUser,
  saveUser
};