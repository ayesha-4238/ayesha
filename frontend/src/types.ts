
export enum BmiCategory {
  Default = 'Default',
  Underweight = 'Underweight',
  Healthy = 'Healthy',
  Overweight = 'Overweight',
  Obese = 'Obese',
}

export interface BmiResultData {
  bmiValue: number;
  category: BmiCategory;
  age?: number;
}