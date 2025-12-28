// BMI calculation functions
export const calculateBMI = (weight, height) => {
  if (!weight || !height) return null;
  const heightInMeters = height / 100;
  return (weight / (heightInMeters * heightInMeters)).toFixed(1);
};

export const getBMICategory = (bmi) => {
  if (!bmi) return '';
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

// Calculate calorie progress percentage
export const calculateCalorieProgress = (totalCalories, calorieGoal) => {
  return Math.min((totalCalories / (calorieGoal || 2000)) * 100, 100);
};

// Format date to local string
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};