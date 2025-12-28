import React from 'react';
import { Trash2 } from 'lucide-react';

const WorkoutCard = ({ workout, onDelete }) => (
  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-purple-500 flex justify-between items-center hover:bg-gray-100 transition">
    <div>
      <h4 className="font-semibold text-lg text-purple-600">{workout.name}</h4>
      <p className="text-gray-600 text-sm">
        Duration: {workout.duration} min | Calories: {workout.calories} | Date: {workout.date}
      </p>
      {workout.notes && <p className="text-gray-500 text-sm italic mt-1">{workout.notes}</p>}
    </div>
    <button onClick={() => onDelete(workout._id)} className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition">
      <Trash2 size={18} />
    </button>
  </div>
);

export default WorkoutCard;