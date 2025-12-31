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
      className="hero-banner h-[300px] md:h-[400px] lg:h-[500px] xl:h-[500px]"

      style={{
        backgroundImage: "url('src/assets/images/main_banner.png')",
        backgroundColor: '#004080', // color base por si la imagen no carga
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        padding: '4rem 2rem',
        color: '#FFF',
        textShadow: '0 2px 4px rgba(0,0,0,0.6)',
      }}

    >
      <div className={`hero-content text-${justify ?? 'center'} mt-[10%]`}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{title}</h1>
        <p style={{ fontSize: '1.25rem' }}>{description}</p>
      </div>
    </section>
  );
};

export default HeroBanner;
