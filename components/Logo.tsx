import React from 'react';

interface LogoProps {
  className?: string;
  color?: string; // Prop is kept for compatibility but not used on the image
}

const Logo: React.FC<LogoProps> = ({ className = "h-[60px] w-auto" }) => {
  return (
    <img 
      src="https://i.postimg.cc/rsZ99vkW/IMG_0270.jpg" 
      alt="World Wheels Logo" 
      className={`${className} object-contain mix-blend-lighten contrast-125`}
      style={{ mixBlendMode: 'lighten' }}
    />
  );
};

export default Logo;