
import React from 'react';
import { BmiCategory } from '../types';

interface AnimatedCatProps {
  category: BmiCategory;
}

// Defining styles for each category
interface CatStyles {
  bodyScaleX: number;
  bodyScaleY: number;
  face: React.ReactNode;
  blush: React.ReactNode;
  extras: React.ReactNode;
}

const stylesByCategory: Record<BmiCategory, CatStyles> = {
  [BmiCategory.Default]: {
    bodyScaleX: 1,
    bodyScaleY: 1,
    face: (
      <>
        {/* Eyes */}
        <circle cx="88" cy="70" r="3" fill="#34495e" />
        <circle cx="112" cy="70" r="3" fill="#34495e" />
        {/* Mouth */}
        <path d="M 95 82 Q 100 90 105 82" stroke="#34495e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    ),
    blush: null,
    extras: null,
  },
  [BmiCategory.Underweight]: {
    bodyScaleX: 0.7,
    bodyScaleY: 1.1,
    face: (
      <>
        {/* Eyes */}
        <line x1="88" y1="72" x2="94" y2="72" stroke="#34495e" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="106" y1="72" x2="112" y2="72" stroke="#34495e" strokeWidth="2.5" strokeLinecap="round" />
        {/* Mouth */}
        <path d="M 98 85 Q 100 80 102 85" stroke="#34495e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    ),
    blush: (
      <>
        <circle cx="80" cy="78" r="5" fill="#f2b3b3" opacity="0.7" />
        <circle cx="120" cy="78" r="5" fill="#f2b3b3" opacity="0.7" />
      </>
    ),
    extras: (
      <>
        <path d="M 125 60 C 128 55, 132 58, 130 62" fill="none" stroke="#89cff0" strokeWidth="2" className="animate-float" style={{ animationDelay: '0.1s' }} />
        <path d="M 75 62 C 72 57, 68 60, 70 64" fill="none" stroke="#89cff0" strokeWidth="2" className="animate-float" style={{ animationDelay: '0.6s' }} />
      </>
    ),
  },
  [BmiCategory.Healthy]: {
    bodyScaleX: 1,
    bodyScaleY: 1,
    face: (
      <>
        {/* Eyes */}
        <path d="M 88 68 C 92 74, 96 74, 96 68" stroke="#34495e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 112 68 C 108 74, 104 74, 104 68" stroke="#34495e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {/* Mouth */}
        <path d="M 95 82 Q 100 92 105 82" stroke="#34495e" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    ),
    blush: (
      <>
        <circle cx="80" cy="78" r="6" fill="#f2b3b3" opacity="0.6" />
        <circle cx="120" cy="78" r="6" fill="#f2b3b3" opacity="0.6" />
      </>
    ),
    extras: null,
  },
  [BmiCategory.Overweight]: {
    bodyScaleX: 1.4,
    bodyScaleY: 0.9,
    face: (
      <>
        {/* Eyes */}
        <path d="M 88 72 C 92 68, 96 68, 96 72" stroke="#34495e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 112 72 C 108 68, 104 68, 104 72" stroke="#34495e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {/* Mouth */}
        <path d="M 98 82 L 102 82" stroke="#34495e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    ),
    blush: (
      <>
        <circle cx="78" cy="80" r="7" fill="#f2b3b3" opacity="0.7" />
        <circle cx="122" cy="80" r="7" fill="#f2b3b3" opacity="0.7" />
      </>
    ),
    extras: null,
  },
  [BmiCategory.Obese]: {
    bodyScaleX: 1.8,
    bodyScaleY: 1,
    face: (
      <>
        {/* Eyes */}
        <path d="M 88 72 C 92 68, 96 68, 98 72" stroke="#34495e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 112 72 C 108 68, 104 68, 102 72" stroke="#34495e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {/* Mouth */}
        <path d="M 98 85 Q 100 88 102 85" stroke="#34495e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    ),
    blush: (
      <>
        <circle cx="75" cy="82" r="8" fill="#f2b3b3" opacity="0.8" />
        <circle cx="125" cy="82" r="8" fill="#f2b3b3" opacity="0.8" />
      </>
    ),
    extras: (
      <>
        <path
          d="M 130 65 Q 132 70 128 72"
          fill="rgba(52, 152, 219, 0.8)"
          className="opacity-0 animate-drip"
          style={{ animationDelay: '0.2s' }}
        />
        <path
          d="M 135 55 Q 137 60 133 62"
          fill="rgba(52, 152, 219, 0.8)"
          className="opacity-0 animate-drip"
          style={{ animationDelay: '0.9s' }}
        />
      </>
    ),
  },
};

const AnimatedCat: React.FC<AnimatedCatProps> = ({ category }) => {
  const styles = stylesByCategory[category];

  return (
    <>
      <style>{`
        @keyframes breathe {
          0%, 100% { transform: scale(1, 1); }
          50% { transform: scale(1.01, 1.03); }
        }
        @keyframes tail-sway {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-15deg); }
        }
        @keyframes drip {
          0% { opacity: 0; transform: translateY(0); }
          50% { opacity: 1; }
          100% { opacity: 0; transform: translateY(15px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); opacity: 0.8; }
          50% { transform: translateY(-8px); opacity: 1; }
        }
        .animate-drip { animation: drip 1.8s ease-out infinite; }
        .animate-float { animation: float 2.5s ease-in-out infinite; }
      `}</style>
      <svg
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <g stroke="#34495e" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Main Body Group */}
          <g>
            {/* Tail */}
            <g style={{ transformOrigin: '90px 165px', animation: 'tail-sway 4s ease-in-out infinite' }}>
                <path d="M 110 165 C 130 175, 150 150, 140 120" strokeWidth="6" />
            </g>

            {/* Body */}
            <g 
              style={{ 
                transform: `scale(${styles.bodyScaleX}, ${styles.bodyScaleY})`, 
                transformOrigin: '100px 150px', 
                transition: 'transform 0.7s cubic-bezier(0.68, -0.55, 0.27, 1.55)'
              }}
            >
              <path 
                d="M 100,100 C 70,100 60,170 100,170 C 140,170 130,100 100,100 Z" 
                fill="#ecf0f1" 
                stroke="#bdc3c7" 
                strokeWidth="4" 
                style={{ animation: 'breathe 5s ease-in-out infinite' }}
              />
            </g>

            {/* Head */}
            <g>
              <circle cx="100" cy="75" r="35" fill="#ecf0f1" stroke="#bdc3c7" strokeWidth="4" />
              {/* Ears */}
              <path d="M 75 50 C 70 30, 90 40, 90 50" fill="#ecf0f1" stroke="#bdc3c7" strokeWidth="4" />
              <path d="M 125 50 C 130 30, 110 40, 110 50" fill="#ecf0f1" stroke="#bdc3c7" strokeWidth="4" />
              {/* Inner Ears */}
              <path d="M 80 48 C 80 40, 88 43, 88 48" fill="#a9d6e5" stroke="none" />
              <path d="M 120 48 C 120 40, 112 43, 112 48" fill="#a9d6e5" stroke="none" />
              
              <g style={{ transition: 'opacity 0.4s ease-in-out' }}>
                 {styles.blush}
                 {styles.face}
              </g>
              {styles.extras}
            </g>

            {/* Limbs */}
            <g strokeWidth="8">
                {/* Arms */}
                <path d="M 80 120 C 70 130, 60 140, 55 135" />
                <path d="M 120 120 C 130 130, 140 140, 145 135" />
                {/* Legs */}
                <path d="M 85 168 C 80 180, 70 185, 65 180" />
                <path d="M 115 168 C 120 180, 130 185, 135 180" />
            </g>
          </g>
        </g>
      </svg>
    </>
  );
};
export default AnimatedCat;