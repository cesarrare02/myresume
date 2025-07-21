import React, { useState } from 'react';

interface HeroProperties {
  title: string;
  description: string;
  image: string;
  justify: 'left' | 'rigth' | 'center';
  items: string[];
}

const HeroBannerDetails: React.FC<HeroProperties> = ({
  title,
  description,
  image,
  justify,
  items,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <div
        onClick={() => setExpanded(!expanded)}
        className={`hero-banner h-[300px] md:h-[300px] lg:h-[400px] xl:h-[400px] relative`}
      >
        <div
          className={`top-0 left-0 w-full h-full transition duration-500 cursor-pointer z-10' ${expanded ? 'filter blur-md' : 'blur-none'}`}
          style={{
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            padding: '4rem 2rem',
            color: '#fff',
            textShadow: '0 2px 4px rgba(0,0,0,0.6)',
          }}
        ></div>
         <div
            className={`hero-content z-20 text-${justify ?? 'center'} mt-[15%]`}
          >
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{title}</h1>
            <p style={{ fontSize: '1.25rem' }}>{description}</p>
          </div>
        {!expanded && ( 
          <div
            className={`hero-content z-20 text-${justify ?? 'center'} mt-[15%]`}
          >
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{title}</h1>
            <p style={{ fontSize: '1.25rem' }}>{description}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroBannerDetails;
