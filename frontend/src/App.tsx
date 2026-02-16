
import React, { useState } from 'react';
import axios from 'axios';
import BmiForm from './components/BmiForm';
import AnimatedCat from './components/StickFigure';
import BMIDisplay from './components/BmiResult';
import { BmiCategory, BmiResultData } from './types';

function App() {
  const [height, setHeight] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [result, setResult] = useState<BmiResultData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const calculateBmi = async () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    const a = parseInt(age, 10);

    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
      setError('Please enter a valid height and weight.');
      setResult(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000') + '/api/bmi';
      
      const payload: { height: number; weight: number; age?: number } = {
        height: h,
        weight: w,
      };
      if (!isNaN(a) && a > 0) {
        payload.age = a;
      }

      const response = await axios.post<BmiResultData>(apiUrl, payload);
      setResult(response.data);
    } catch (err) {
      setError('Failed to calculate BMI. The server might be busy. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Body Mass Index (BMI) Checker
          </h1>
          <p className="text-slate-500 mt-2">
            Our animated cat shows your result in a fun way!
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 order-2 lg:order-1">
            <BmiForm
              height={height}
              setHeight={setHeight}
              weight={weight}
              setWeight={setWeight}
              age={age}
              setAge={setAge}
              onCalculate={calculateBmi}
              isLoading={isLoading}
            />
            {error && <p className="text-red-500 text-center mt-4 font-medium">{error}</p>}
            {result && !error && <BMIDisplay result={result} />}
          </div>

          <div className="flex justify-center items-center order-1 lg:order-2 h-80 lg:h-96">
            <AnimatedCat category={result?.category ?? BmiCategory.Default} />
          </div>
        </main>
      </div>
      <footer className="text-center mt-10 text-sm text-slate-400">
        <p>Full-stack app built with React, Node.js, and Express.</p>
      </footer>
    </div>
  );
}

export default App;