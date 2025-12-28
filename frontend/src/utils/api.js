const API_URL = 'http://localhost:5000/api';

// User related API calls
export const fetchUser = async () => {
  try {
    const res = await fetch(`${API_URL}/user`);
    return await res.json();
  } catch (error) {
    console.error('Error loading user:', error);
    throw error;
  }
};

export const saveUser = async (userData) => {
  try {
    const res = await fetch(`${API_URL}/user`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return await res.json();
  } catch (error) {
    console.error('Error saving user:', error);
    throw error;
  }
};

// Workout related API calls
export const fetchWorkouts = async () => {
  try {
    const res = await fetch(`${API_URL}/workouts`);
    return await res.json();
  } catch (error) {
    console.error('Error loading workouts:', error);
    throw error;
  }
};

export const addWorkout = async (workoutData) => {
  try {
    const res = await fetch(`${API_URL}/workouts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...workoutData,
        date: new Date().toLocaleDateString()
      })
    });
    return await res.json();
  } catch (error) {
    console.error('Error adding workout:', error);
    throw error;
  }
};

export const deleteWorkout = async (id) => {
  try {
    const res = await fetch(`${API_URL}/workouts/${id}`, { method: 'DELETE' });
    return await res.json();
  } catch (error) {
    console.error('Error deleting workout:', error);
    throw error;
  }
};

// Meal related API calls
export const fetchMeals = async () => {
  try {
    const res = await fetch(`${API_URL}/meals`);
    return await res.json();
  } catch (error) {
    console.error('Error loading meals:', error);
    throw error;
  }
};

export const addMeal = async (mealData) => {
  try {
    const res = await fetch(`${API_URL}/meals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...mealData,
        date: new Date().toLocaleDateString()
      })
    });
    return await res.json();
  } catch (error) {
    console.error('Error adding meal:', error);
    throw error;
  }
};

export const deleteMeal = async (id) => {
  try {
    const res = await fetch(`${API_URL}/meals/${id}`, { method: 'DELETE' });
    return await res.json();
  } catch (error) {
    console.error('Error deleting meal:', error);
    throw error;
  }
};

// Stats related API calls
export const fetchStats = async () => {
  try {
    const res = await fetch(`${API_URL}/stats`);
    return await res.json();
  } catch (error) {
    console.error('Error loading stats:', error);
    throw error;
  }
};