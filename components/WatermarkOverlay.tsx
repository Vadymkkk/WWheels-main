
import React from 'react';

const WatermarkOverlay: React.FC = () => {
  return (
    <div 
      className="absolute inset-0 pointer-events-none z-10 w-full h-full" 
      style={{ mixBlendMode: 'overlay', opacity: 0.12 }}
    >
      <svg className="w-full h-full">
        <defs>
          <pattern 
            id="ww-pattern" 
            x="0" 
            y="0" 
            width="60" 
            height="60" 
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-45)"
          >
            <text 
              x="30" 
              y="30" 
              textAnchor="middle" 
              dominantBaseline="middle" 
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 900,
                fontSize: '9px',
                fill: 'white',
                textTransform: 'uppercase'
              }}
            >
              WORLD WHEELS
            </text>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ww-pattern)" />
      </svg>
    </div>
  );
};

export default WatermarkOverlay;
