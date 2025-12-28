import React from 'react';
import { Trash2 } from 'lucide-react';

const MealCard = ({ meal, onDelete }) => (
  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-green-500 flex justify-between items-center hover:bg-gray-100 transition">
    <div>
      <h4 className="font-semibold text-lg text-green-600">{meal.name} ({meal.mealType})</h4>
      <p className="text-gray-600 text-sm">
        Calories: {meal.calories} | Protein: {meal.protein}g | Carbs: {meal.carbs}g | Fats: {meal.fats}g
      </p>
      <p className="text-gray-500 text-xs mt-1">Date: {meal.date}</p>
    </div>
    <button onClick={() => onDelete(meal._id)} className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition">
      <Trash2 size={18} />
    </button>
  </div>
);

export default MealCard;