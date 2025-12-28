import React from 'react';
import StatCard from '../ui/StatCard';
import { calculateCalorieProgress } from '../../utils/helpers';

const Dashboard = ({ stats, user }) => {
  const calorieProgress = calculateCalorieProgress(stats.totalCalories, user?.calorieGoal);

  return (
    <div className="bg-white rounded-2xl p-8 shadow-xl">
      <h2 className="text-3xl font-bold mb-6">Your Fitness Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard value={stats.totalWorkouts} label="Total Workouts" />
        <StatCard value={stats.totalMeals} label="Meals Logged" />
        <StatCard value={stats.totalCalories} label="Today's Calories" />
        <StatCard value={stats.bmi || '-'} label="Your BMI" />
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-3">Daily Calorie Goal Progress</h3>
        <div className="bg-gray-200 rounded-full h-6 overflow-hidden">
          <div
            className="bg-gradient-to-r from-green-500 to-green-600 h-full flex items-center justify-center text-white text-sm font-bold transition-all"
            style={{ width: `${calorieProgress}%` }}
          >
            {Math.round(calorieProgress)}%
          </div>
        </div>
        <p className="text-center mt-2 text-gray-600">
          {stats.totalCalories} / {user?.calorieGoal || 2000} calories
        </p>
      </div>
    </div>
  );
};

export default Dashboard;