import React from 'react';

const StatCard = ({ value, label }) => (
  <div className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white p-6 rounded-xl text-center shadow-lg">
    <h3 className="text-4xl font-bold mb-2">{value}</h3>
    <p className="text-sm opacity-90">{label}</p>
  </div>
);

export default StatCard;