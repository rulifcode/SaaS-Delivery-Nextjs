"use client";

import { useState } from "react";

const solutions = [
  {
    id: "food",
    label: "Food",
    description:
      "Leverage agile frameworks to provide a robust synopsis for high level overviews.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="28" width="40" height="6" rx="3" stroke="#5752DA" strokeWidth="2" fill="none"/>
        <path d="M8 28V20C8 15 13 11 18 11" stroke="#5752DA" strokeWidth="2" strokeLinecap="round"/>
        <path d="M40 28V20C40 15 35 11 30 11" stroke="#5752DA" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="24" cy="11" r="3" stroke="#3ECFCF" strokeWidth="2" fill="none"/>
        <path d="M12 34L10 42M36 34L38 42M24 34V42" stroke="#5752DA" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="36" cy="8" r="3" fill="#3ECFCF" fillOpacity="0.3" stroke="#3ECFCF" strokeWidth="1.5"/>
        <circle cx="12" cy="8" r="2" fill="#5752DA" fillOpacity="0.2" stroke="#5752DA" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    id: "grocery",
    label: "Grocery",
    description:
      "Bring to the table win-win survival strategies to ensure proactive domination.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 10H10L14 30H34L38 16H14" stroke="#5752DA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <circle cx="18" cy="36" r="3" stroke="#3ECFCF" strokeWidth="2" fill="none"/>
        <circle cx="30" cy="36" r="3" stroke="#3ECFCF" strokeWidth="2" fill="none"/>
        <path d="M20 22H28M24 18V26" stroke="#5752DA" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="38" cy="10" r="4" fill="#3ECFCF" fillOpacity="0.25" stroke="#3ECFCF" strokeWidth="1.5"/>
        <path d="M36.5 10H39.5M38 8.5V11.5" stroke="#3ECFCF" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "courier",
    label: "Courier",
    description:
      "Organically grow the holistic world view of disruptive innovation via workplace.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="20" r="7" stroke="#5752DA" strokeWidth="2" fill="none"/>
        <circle cx="24" cy="20" r="3" fill="#3ECFCF" fillOpacity="0.4" stroke="#3ECFCF" strokeWidth="1.5"/>
        <path d="M24 27C17 27 11 33 11 40H37C37 33 31 27 24 27Z" stroke="#5752DA" strokeWidth="2" fill="none"/>
        <path d="M34 10L38 6M34 6L38 10" stroke="#3ECFCF" strokeWidth="2" strokeLinecap="round"/>
        <path d="M10 14L13 11M10 11L13 14" stroke="#5752DA" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "logistics",
    label: "Logistics",
    description:
      "Nanotechnology immersion along the information highway will close the loop.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="18" width="24" height="16" rx="2" stroke="#5752DA" strokeWidth="2" fill="none"/>
        <path d="M30 24H38L42 30V34H30V24Z" stroke="#5752DA" strokeWidth="2" strokeLinejoin="round" fill="none"/>
        <circle cx="13" cy="36" r="3" stroke="#3ECFCF" strokeWidth="2" fill="none"/>
        <circle cx="35" cy="36" r="3" stroke="#3ECFCF" strokeWidth="2" fill="none"/>
        <path d="M8 18V14C8 12 10 10 12 10H20" stroke="#5752DA" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="22" cy="10" r="3" fill="#3ECFCF" fillOpacity="0.3" stroke="#3ECFCF" strokeWidth="1.5"/>
        <path d="M40 16L43 13M40 13L43 16" stroke="#3ECFCF" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function Solutions() {
  const [activeCard, setActiveCard] = useState("grocery");

  return (
    <section className="relative w-full bg-white py-20 overflow-hidden">
      {/* Subtle background blob */}
      <div className="pointer-events-none absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#f0f4ff] blur-3xl opacity-60 -translate-y-1/2 translate-x-1/4" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">
          Solutions for every delivery
        </h2>

        {/* Underline accent */}
        <div className="w-10 h-[3px] bg-[#5752DA] rounded-full mb-12" />

        {/* Cards grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 w-full">
          {solutions.map((solution) => {
            const isActive = activeCard === solution.id;
            return (
              <button
                key={solution.id}
                onClick={() => setActiveCard(solution.id)}
                className={`relative flex flex-col items-center text-center p-6 rounded-2xl border transition-all duration-200 cursor-pointer group
                  ${
                    isActive
                      ? "border-[#5752DA] shadow-lg shadow-[#5752DA]/10 bg-white"
                      : "border-gray-100 bg-white hover:border-[#5752DA]/30 hover:shadow-md"
                  }`}
              >
                {/* Icon */}
                <div className="mb-4">{solution.icon}</div>

                {/* Label */}
                <h3 className="text-sm font-semibold text-gray-800 mb-2">
                  {solution.label}
                </h3>

                {/* Description */}
                <p className="text-xs text-gray-400 leading-relaxed">
                  {solution.description}
                </p>

                {/* Active bottom bar */}
                {isActive && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-[3px] bg-[#5752DA] rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}