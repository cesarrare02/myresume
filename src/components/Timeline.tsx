// src/components/Timeline.tsx
import React, { useEffect, useRef, useState } from "react";
import type { Experience, ExperienceDetail } from "../types/experience";
import { formatDate } from "../utils/dateFormatter";


export interface TimelineStep {
  id: string;
  label: string;
}

interface TimelineProps {
  steps: Experience[];
}

const Timeline: React.FC<TimelineProps> = ({ steps }) => {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const listRef = useRef<(HTMLLIElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            setActiveIndex(index);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sectionsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      sectionsRef.current.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, [steps]);


  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = listRef.current.findIndex((el) => el === entry.target);
          if (entry.isIntersecting && index !== -1) {
            entry.target.classList.remove('opacity-0', 'translate-y-5')
            entry.target.classList.add('opacity-100', 'translate-y-0')
          }
        });
      },
      { threshold: 0.1 }
    );

    listRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      listRef.current.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);


  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  const scrollToSection = (index: number) => {
    const section = sectionsRef.current[index]
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      {scrollY > 200 && (<div className="fixed top-1/4 left-8 transform -translate-y-1/2 flex flex-col items-center z-50 mt-20 animate-fade-in">
        <div className="w-1 h-[40vh] bg-white relative">
          {steps.map((step, i) => {
            return (
              <>
                <div
                  style={{ top: `${(i / (steps.length - 1)) * 100}%` }}
                  key={step.peId}
                  onClick={() => scrollToSection(i)}
                  className={`z-10 w-4 h-4 rounded-full absolute left-1/2 -translate-x-1/2 transition-all duration-300 hover:scale-110 hover:ring-2 hover:ring-blue-300 cursor-pointer ${activeIndex >= i ? "bg-blue-500" : "bg-gray-300"}`} >
                </div>
              </>)
          }
          )}
          <div className={`line w-1 bg-blue-500 absolute z-20 transition-all duration-300 absolute`}
            style={{
              height: `${(activeIndex / (steps.length - 1)) * 100}%`
            }}
          />
        </div>
      </div >)}

      {/* Secciones */}
      < div className="space-y-32" >
        {
          steps.map((step, i) => (
            <section
              key={step.peId}
              id={String(step.peId)}
              data-index={i}
              ref={(el) => (sectionsRef.current[i] = el)}
              className="h-1/2 flex-cols items-center border-b ml-20 mt-[15%]"
            >
              <h2 className="text-4xl font-bold text-gray-600">{step.company.name}<span className="text-[15px] text-gray-400">{` (${step.startDate && formatDate(step.startDate)} - ${step.endDate && formatDate(step.endDate)})`}</span></h2>
              <h2 className="text-2xl text-gray-500  font-bold">{step.role}</h2>

              <p className="text-md text-gray-500 mt-5">{step.summary}</p>


              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">

                {step.details.map((detail, index) => (
                  <li
                    ref={(el) => listRef.current[listRef.current.length] = el}
                    key={index}
                    className={`p-4 flex items-start gap-2 animate-fade-in translate-y-5 opacity-0`}
                    style={{
                      animationDelay: `${index * 0.5}s`,
                      animationFillMode: 'forwards',
                      backgroundImage: 'radial-gradient(circle at top left, rgba(59, 130, 246, 0.2), transparent 80%)'
                    }}
                  >

                    {/* Text */}
                    <p className="font-semibold text-gray-500">{detail.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))
        }
      </div >
    </>
  );
};

export default Timeline;