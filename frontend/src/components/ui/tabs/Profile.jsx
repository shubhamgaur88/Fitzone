import React from 'react';
import InputField from '../ui/InputField';
import { calculateBMI, getBMICategory } from '../../utils/helpers';

const Profile = ({ userForm, setUserForm, saveProfile }) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-xl">
      <h2 className="text-3xl font-bold mb-6">Your Profile</h2>
      
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
        <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <InputField 
            label="Name" 
            value={userForm.name} 
            onChange={(e) => setUserForm({...userForm, name: e.target.value})} 
          />
          <InputField 
            label="Age" 
            type="number" 
            value={userForm.age} 
            onChange={(e) => setUserForm({...userForm, age: e.target.value})} 
          />
          <InputField 
            label="Weight (kg)" 
            type="number" 
            value={userForm.weight} 
            onChange={(e) => setUserForm({...userForm, weight: e.target.value})} 
          />
          <InputField 
            label="Height (cm)" 
            type="number" 
            value={userForm.height} 
            onChange={(e) => setUserForm({...userForm, height: e.target.value})} 
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Fitness Goal</label>
          <select
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
            value={userForm.goal}
            onChange={(e) => setUserForm({...userForm, goal: e.target.value})}
          >
            <option value="">Select your goal</option>
            <option value="lose">Lose Weight</option>
            <option value="maintain">Maintain Weight</option>
            <option value="gain">Gain Muscle</option>
          </select>
        </div>

        <InputField 
          label="Daily Calorie Goal" 
          type="number" 
          value={userForm.calorieGoal} 
          onChange={(e) => setUserForm({...userForm, calorieGoal: e.target.value})} 
        />

        <button 
          onClick={saveProfile} 
          className="mt-4 bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
        >
          Save Profile
        </button>

        {userForm.weight && userForm.height && (
          <div className="mt-4 bg-green-500 text-white p-4 rounded-lg text-center">
            Your BMI: {calculateBMI(userForm.weight, userForm.height)} 
            ({getBMICategory(calculateBMI(userForm.weight, userForm.height))})
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;