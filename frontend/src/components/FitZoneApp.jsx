import React, { useState, useEffect } from 'react';
import { Activity, User, Dumbbell, Utensils } from 'lucide-react';
import '../App.css';

// Import tab components
import Dashboard from './tabs/Dashboard';
import Profile from './tabs/Profile';
import Workout from './tabs/Workout';
import Diet from './tabs/Diet';

// Import API utilities
import * as api from '../utils/api';

export default function FitZoneApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [workouts, setWorkouts] = useState([]);
  const [meals, setMeals] = useState([]);
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalMeals: 0,
    totalCalories: 0,
    bmi: null
  });
  
  const [userForm, setUserForm] = useState({
    name: '',
    age: '',
    weight: '',
    height: '',
    goal: '',
    calorieGoal: 2000
  });
  
  const [workoutForm, setWorkoutForm] = useState({
    name: '',
    duration: '',
    calories: '',
    notes: ''
  });
  
  const [mealForm, setMealForm] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: '',
    mealType: 'breakfast'
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await loadUser();
    await loadWorkouts();
    await loadMeals();
    await loadStats();
  };

  const loadUser = async () => {
    try {
      const data = await api.fetchUser();
      setUser(data);
      setUserForm({
        name: data.name || '',
        age: data.age || '',
        weight: data.weight || '',
        height: data.height || '',
        goal: data.goal || '',
        calorieGoal: data.calorieGoal || 2000
      });
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const loadWorkouts = async () => {
    try {
      const data = await api.fetchWorkouts();
      setWorkouts(data);
    } catch (error) {
      console.error('Error loading workouts:', error);
    }
  };

  const loadMeals = async () => {
    try {
      const data = await api.fetchMeals();
      setMeals(data);
    } catch (error) {
      console.error('Error loading meals:', error);
    }
  };

  const loadStats = async () => {
    try {
      const data = await api.fetchStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const saveProfile = async () => {
    try {
      const data = await api.saveUser(userForm);
      if (data.success) {
        alert('Profile saved successfully!');
        await loadData();
      }
    } catch (error) {
      alert('Error saving profile');
    }
  };

  const addWorkout = async () => {
    if (!workoutForm.name || !workoutForm.duration || !workoutForm.calories) {
      alert('Please fill in all required fields');
      return;
    }
    
    try {
      const data = await api.addWorkout(workoutForm);
      if (data.success) {
        alert('Workout added successfully!');
        setWorkoutForm({ name: '', duration: '', calories: '', notes: '' });
        await loadData();
      }
    } catch (error) {
      alert('Error adding workout');
    }
  };

  const deleteWorkout = async (id) => {
    if (!confirm('Delete this workout?')) return;
    
    try {
      await api.deleteWorkout(id);
      await loadData();
    } catch (error) {
      alert('Error deleting workout');
    }
  };

  const addMeal = async () => {
    if (!mealForm.name || !mealForm.calories) {
      alert('Please fill in meal name and calories');
      return;
    }
    
    try {
      const data = await api.addMeal(mealForm);
      if (data.success) {
        alert('Meal added successfully!');
        setMealForm({ name: '', calories: '', protein: '', carbs: '', fats: '', mealType: 'breakfast' });
        await loadData();
      }
    } catch (error) {
      alert('Error adding meal');
    }
  };

  const deleteMeal = async (id) => {
    if (!confirm('Delete this meal?')) return;
    
    try {
      await api.deleteMeal(id);
      await loadData();
    } catch (error) {
      alert('Error deleting meal');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center text-white mb-8">
          <h1 className="text-5xl font-bold mb-2 drop-shadow-lg">💪 FitZone</h1>
          <p className="text-xl opacity-90">Your Personalized Workout & Diet Tracker</p>
        </header>

        {/* Tabs */}
        <div className="flex gap-3 mb-6 flex-wrap">
          {[
            { id: 'dashboard', icon: Activity, label: 'Dashboard' },
            { id: 'profile', icon: User, label: 'Profile' },
            { id: 'workout', icon: Dumbbell, label: 'Workouts' },
            { id: 'diet', icon: Utensils, label: 'Diet' }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[150px] px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-green-500 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="inline mr-2" size={20} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'dashboard' && (
          <Dashboard stats={stats} user={user} />
        )}

        {activeTab === 'profile' && (
          <Profile 
            userForm={userForm} 
            setUserForm={setUserForm} 
            saveProfile={saveProfile} 
          />
        )}

        {activeTab === 'workout' && (
          <Workout 
            workouts={workouts} 
            workoutForm={workoutForm} 
            setWorkoutForm={setWorkoutForm} 
            addWorkout={addWorkout} 
            deleteWorkout={deleteWorkout} 
          />
        )}

        {activeTab === 'diet' && (
          <Diet 
            meals={meals} 
            mealForm={mealForm} 
            setMealForm={setMealForm} 
            addMeal={addMeal} 
            deleteMeal={deleteMeal} 
          />
        )}
      </div>
    </div>
  );
}