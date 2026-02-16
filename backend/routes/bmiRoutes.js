
import express from 'express';
const router = express.Router();

router.post('/', (req, res) => {
  const { height, weight, age } = req.body;

  if (!height || !weight || isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
    return res.status(400).json({ message: 'Please provide valid numeric height and weight.' });
  }

  // Optional validation for age
  if (age && (isNaN(age) || age <= 0)) {
    return res.status(400).json({ message: 'Please provide a valid positive number for age.' });
  }

  const bmiValue = weight / (height / 100) ** 2;

  let category;
  if (bmiValue < 18.5) {
    category = 'Underweight';
  } else if (bmiValue < 25) {
    category = 'Healthy';
  } else if (bmiValue < 30) {
    category = 'Overweight';
  } else {
    category = 'Obese';
  }

  const responsePayload = { bmiValue, category };
  if (age) {
    responsePayload.age = parseInt(age, 10);
  }

  res.status(200).json(responsePayload);
});

export default router;