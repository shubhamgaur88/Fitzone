const express = require('express');
const router = express.Router();
const { getMeals, addMeal, deleteMeal } = require('../controllers/mealController');

router.route('/').get(getMeals).post(addMeal);
router.route('/:id').delete(deleteMeal);

module.exports = router;