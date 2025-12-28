import React from 'react';
import { Plus } from 'lucide-react';
import InputField from '../ui/InputField';
import WorkoutCard from '../ui/WorkoutCard';

const Workout = ({ workouts, workoutForm, setWorkoutForm, addWorkout, deleteWorkout }) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-xl">
      <h2 className="text-3xl font-bold mb-6">Track Your Workouts</h2>
      
      <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-xl mb-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center">
          <Plus className="mr-2" /> Add New Workout
        </h3>
        
        <InputField 
          label="Exercise Name" 
          placeholder="e.g., Push-ups, Running"
          value={workoutForm.name} 
          onChange={(e) => setWorkoutForm({...workoutForm, name: e.target.value})} 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <InputField 
            label="Duration (minutes)" 
            type="number"
            placeholder="30"
            value={workoutForm.duration} 
            onChange={(e) => setWorkoutForm({...workoutForm, duration: e.target.value})} 
          />
          <InputField 
            label="Calories Burned" 
            type="number"
            placeholder="200"
            value={workoutForm.calories} 
            onChange={(e) => setWorkoutForm({...workoutForm, calories: e.target.value})} 
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Notes</label>
          <textarea
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
            rows="3"
            placeholder="How did it go?"
            value={workoutForm.notes}
            onChange={(e) => setWorkoutForm({...workoutForm, notes: e.target.value})}
          />
        </div>

        <button 
          onClick={addWorkout} 
          className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
        >
          Add Workout
        </button>
      </div>

      <h3 className="text-xl font-semibold mb-4">Your Workout History</h3>
      <div className="space-y-3">
        {workouts.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No workouts logged yet. Start your fitness journey!</p>
        ) : (
          workouts.map(workout => (
            <WorkoutCard key={workout._id} workout={workout} onDelete={deleteWorkout} />
          ))
        )}
      </div>
    </div>
  );
};

export default Workout;