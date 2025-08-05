import React, { useState } from 'react';

interface HeroProperties {
  title: string;
  description: string;
  image: string;
  justify: 'left' | 'right' | 'center';
  items: string[];
  onBannerClick?: (title: string) => void;
}

const HeroBannerDetails: React.FC<HeroProperties> = ({
  title,
  description,
  image,
  justify,
  items,
  onBannerClick
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <div

        onClick={() => {
          setExpanded(!expanded);
          onBannerClick?.(title);
        }}

        className={`hero-banner h-[300px] md:h-[300px] lg:h-[400px] xl:h-[400px] relative cursor-pointer`}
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
        {expanded && (
          <div
            className={`expanded-content absolute top-0 left-0 hero-content z-20 text-${justify ?? 'center'} mt-20 w-full px-7 transition duration-500`}
          >
            <ul className="flex flex-wrap justify-center gap-4">
              {items.map((skill, index) => (
                <li
                  key={index}
                  className="bg-blue-200 text-base px-4 py-2 rounded-full text-white shadow-md font-bold"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        )}
        {!expanded && (
          <div
            className={`un-expanded-content absolute top-0 left-0 unexpanded-content hero-content z-20 text-${justify ?? 'center'} w-full h-full`}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-100 drop-shadow-[2px_2px_2px_rgba(255,255,255,1.0] mt-[15%]">
              {title}
            </h1>
            <h2 className="text-xl md:text-2xl font-medium text-gray-100 mt-4">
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
        )}
      </div>
    </div>
  );
};

export default HeroBannerDetails;
