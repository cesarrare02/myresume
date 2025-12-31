import React, { useState } from 'react';

interface HeroProperties {
  title: string;
  description: string;
  image: string;
  justify: 'left' | 'right' | 'center';
  items: string[];
  onBannerClick?: (title: string) => void;
  onExpand: () => void;
  isExpanded: boolean;
}

const HeroBannerDetails: React.FC<HeroProperties> = ({
  title,
  description,
  image,
  justify,
  items,
  onBannerClick,
  onExpand,
  isExpanded
}) => {

  const bgClasses = [
    "bg-blue-500",      // Azul vibrante
    "bg-indigo-500",    // Azul profundo
    "bg-purple-500",    // Morado elegante
    "bg-pink-500",      // Rosa intenso
    "bg-teal-500",      // Verde azulado
    "bg-emerald-500",   // Verde brillante
    "bg-orange-500",    // Naranja cálido
    "bg-slate-500"      // Gris neutro
  ];


  return (
    <div>
      <div
        onClick={onExpand}
        className={`hero-banner  h-[300px] md:h-[400px] lg:h-[500px] xl:h-[600px] relative cursor-pointer`}
      >
        <div
          className={`top-0 left-0 w-full h-full transition duration-500 cursor-pointer z-10' ${isExpanded ? 'filter blur-md' : 'blur-none'}`}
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
          className={`${isExpanded ? 'opacity-1' : 'opacity-0'} expanded-content absolute top-0 left-0 hero-content z-20 text-${justify ?? 'center'} w-full h-full transition duration-500 py-16 px-8 flex items-center`}
        >

          <ul className="flex flex-wrap justify-center items-start gap-x-3 gap-y-2 h-auto ">
            {items.map((skill, index) => (

              <li
                key={index}
                className={`${bgClasses[Math.floor(Math.random() * bgClasses.length)]} text-base px-4 py-2 rounded-md m-0 text-white shadow-md font-bold max-w-xs break-words text-center transform transition duration-300 ease-out hover:scale-105 hover:brightness-110`}
              >
                {skill}
              </li>

            ))}
          </ul>

        </div>

        <div
          className={`${isExpanded ? 'opacity-0' : 'opacity-1'} un-expanded-content absolute top-0 left-0 unexpanded-content hero-content z-20 text-${justify ?? 'center'} w-full h-[80%]`}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-400 drop-shadow-[2px_2px_2px_rgba(255,255,255,1.0] mt-[15%]">
            {title}
          </h1>
          <h2 className="text-xl md:text-2xl font-medium text-gray-500 mt-4">
            {description}
          </h2>
          <div className='absolute justify-center flex bottom-6 flex mx-auto flex w-full text-center flex-col'>
            <p className="text-white text-xs font-semibold mb-2 animate-pulse mx-auto">
              Click to view more
            </p>
            <svg
              className="w-6 h-6 text-white animate-bounce mx-auto"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>

        </div>

      </div>
    </div>
  );
};

export default HeroBannerDetails;
