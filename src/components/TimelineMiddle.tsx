
import React, { useEffect, useRef, useState } from "react";
import type { Experience } from "../types/experience";
import { formatDate } from "../utils/dateFormatter";

interface TimelineProps {
  steps: Experience[];
}

const TimelineMiddle: React.FC<TimelineProps> = ({ steps }) => {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [scrollY, setScrollY] = useState<number>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) setActiveIndex(index);
        });
      },
      { threshold: 0.5 }
    );

    sectionsRef.current.forEach((el) => el && observer.observe(el));
    return () => sectionsRef.current.forEach((el) => el && observer.unobserve(el));
  }, [steps]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Timeline fijo en el centro, visible solo si scroll > 200 */}

      {scrollY > 200 && (
        <div className="fixed top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 animate-fade-in">
          <div className="relative w-1 bg-gray-300 h-[40vh]"> {/* Línea más corta */}
            {/* Barra de progreso */}
            <div
              className="absolute top-0 left-0 w-1 bg-blue-500 transition-all duration-300"
              style={{
                height: `calc(${(activeIndex / (steps.length - 1)) * 100}% - 4px)` // Ajuste para no exceder
              }}
            />
            {/* Puntos */}
            {steps.map((step, i) => (
              <div
                key={step.peId}
                style={{ top: `${(i / (steps.length - 1)) * 100}%` }}
                className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 z-10"
              />
            ))}
          </div>
        </div>
      )}


      {/* Secciones */}
      <div className="space-y-32 w-full max-w-5xl mx-auto">
        {steps.map((step, i) => {
          const isLeft = i % 2 === 0;
          return (
            <section
              key={step.peId}
              data-index={i}
              ref={(el) => (sectionsRef.current[i] = el)}
              className={`relative flex flex-col md:flex-row items-center ${isLeft ? "md:justify-start" : "md:justify-end"
                }`}
            >
              <div
                className={`bg-white shadow-lg p-6 rounded-lg w-full md:w-1/2 ${isLeft ? "md:mr-auto" : "md:ml-auto"
                  }`}
              >
                <h2 className="text-3xl font-bold text-gray-700">
                  {step.company.name}
                  <span className="text-sm text-gray-400 block">
                    ({formatDate(step.startDate)} - {formatDate(step.endDate)})
                  </span>
                </h2>
                <h3 className="text-xl text-gray-500 font-semibold mt-2">{step.role}</h3>
                <p className="text-gray-600 mt-4">{step.summary}</p>
                <ul className="mt-6 space-y-4">
                  {step.details.map((detail, index) => (
                    <li
                      key={index}
                      className="p-4 bg-blue-50 rounded-md text-gray-700 font-medium"
                    >
                      {detail.description}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
};

export default TimelineMiddle;
