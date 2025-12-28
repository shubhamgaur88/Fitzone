import React from 'react';
import { Plus } from 'lucide-react';
import InputField from '../ui/InputField';
import MealCard from '../ui/MealCard';

const Diet = ({ meals, mealForm, setMealForm, addMeal, deleteMeal }) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-xl">
      <h2 className="text-3xl font-bold mb-6">Track Your Meals</h2>
      
      <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-xl mb-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center">
          <Plus className="mr-2" /> Add New Meal
        </h3>
        
        <InputField 
          label="Meal Name" 
          placeholder="e.g., Breakfast, Chicken Salad"
          value={mealForm.name} 
          onChange={(e) => setMealForm({...mealForm, name: e.target.value})} 
        />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-4">
          <InputField 
            label="Calories" 
            type="number"
            placeholder="500"
            value={mealForm.calories} 
            onChange={(e) => setMealForm({...mealForm, calories: e.target.value})} 
          />
          <InputField 
            label="Protein (g)" 
            type="number"
            placeholder="30"
            value={mealForm.protein} 
            onChange={(e) => setMealForm({...mealForm, protein: e.target.value})} 
          />
          <InputField 
            label="Carbs (g)" 
            type="number"
            placeholder="50"
            value={mealForm.carbs} 
            onChange={(e) => setMealForm({...mealForm, carbs: e.target.value})} 
          />
          <InputField 
            label="Fats (g)" 
            type="number"
            placeholder="20"
            value={mealForm.fats} 
            onChange={(e) => setMealForm({...mealForm, fats: e.target.value})} 
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Meal Type</label>
          <select
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
            value={mealForm.mealType}
            onChange={(e) => setMealForm({...mealForm, mealType: e.target.value})}
          >
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="snack">Snack</option>
          </select>
        </div>

        <button 
          onClick={addMeal} 
          className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
        >
          Add Meal
        </button>
      </div>

      <h3 className="text-xl font-semibold mb-4">Today's Meals</h3>
      <div className="space-y-3">
        {meals.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No meals logged yet. Start tracking your nutrition!</p>
        ) : (
          meals.map(meal => (
            <MealCard key={meal._id} meal={meal} onDelete={deleteMeal} />
          ))
        )}
      </div>
    </div>
  );
};

export default Diet;