import React from 'react';

interface HeroProperties {
  title: string;
  description: string;
  image: string;
  justify: 'left' | 'right' | 'center';
}

const HeroBanner: React.FC<HeroProperties> = ({
  title,
  description,
  image,
  justify,
}) => {
  return (
    <section
      className="hero-banner h-[300px] md:h-[300px] lg:h-[400px] xl:h-[400px]"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        padding: '4rem 2rem',
        color: '#fff',
        textShadow: '0 2px 4px rgba(0,0,0,0.6)',
      }}
    >
      <div className={`hero-content text-${justify ?? 'center'} mt-[15%]`}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{title}</h1>
        <p style={{ fontSize: '1.25rem' }}>{description}</p>
      </div>
    </section>
  );
};

export default HeroBanner;
