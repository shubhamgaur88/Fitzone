import React from 'react';

const InputField = ({ label, ...props }) => (
  <div className="mb-4">
    <label className="block font-semibold mb-2">{label}</label>
    <input
      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
      {...props}
    />
  </div>
);

export default InputField;