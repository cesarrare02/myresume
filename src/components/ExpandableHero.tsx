import React, { useState } from 'react';
import HeroBanner from './HeroBanner';

interface ExpandableBannerProps {
  title: string;
  description: string;
  image: string;
  skills: string[];
}

const ExpandableBanner: React.FC<ExpandableBannerProps> = ({
  title,
  description,
  image,
  skills,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border-1 border-blue-600 overflow-hidden shadow-md my-4 transition-all duration-300">
      <HeroBanner
        title="Java"
        description="Experience working with Java for more than 10+ implementing blablablablabla odifjadlsfkjaldfkjsldkfjjlkasdlkfjdslfkjlklkjlfkjalsdkfjsdlkj"
        image={image}
        justify="right"
      ></HeroBanner>
      {expanded && (
        <div className="bg-gray-50 p-4 animate-fade-in">
          <p className="text-gray-700 mb-3">{description}</p>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <li
                key={index}
                className="bg-gray-200 text-sm px-3 py-1 rounded-full text-gray-800"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ExpandableBanner;
