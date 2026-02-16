
import React from 'react';
import { BmiCategory, BmiResultData } from '../types';

interface BmiDisplayProps {
  result: BmiResultData;
}

const BMIDisplay: React.FC<BmiDisplayProps> = ({ result }) => {
  const { bmiValue, category, age } = result;

  const messages: { [key in BmiCategory]?: string } = {
    [BmiCategory.Underweight]: 'You are underweight 😿',
    [BmiCategory.Healthy]: 'You are at a healthy weight 😺',
    [BmiCategory.Overweight]: 'You are overweight 😸',
    [BmiCategory.Obese]: 'You are obese 🙀',
  };

  const colors: { [key in BmiCategory]?: string } = {
    [BmiCategory.Underweight]: 'text-yellow-500 bg-yellow-100',
    [BmiCategory.Healthy]: 'text-green-500 bg-green-100',
    [BmiCategory.Overweight]: 'text-orange-500 bg-orange-100',
    [BmiCategory.Obese]: 'text-red-500 bg-red-100',
  };

  const message = messages[category] || 'Enter your details to see your BMI.';
  const colorClass = colors[category] || 'text-slate-500 bg-slate-100';

  return (
    <div className="mt-8 text-center p-4 rounded-lg transition-all duration-300">
      <p className="text-slate-600">
        {age ? `For age ${age}, your BMI is` : 'Your BMI is'}
      </p>
      <p className="text-5xl font-bold text-slate-800 my-2">
        {bmiValue.toFixed(1)}
      </p>
      <p className={`font-semibold px-4 py-2 rounded-full inline-block ${colorClass}`}>
        {message}
      </p>
    </div>
  );
};

export default BMIDisplay;