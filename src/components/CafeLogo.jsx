import React from 'react';

/**
 * CoffeeBeansIcon renders the two iconic cafe coffee beans from Tati Anne's logo:
 * - One golden caramel/amber bean on the left
 * - One deep roasted espresso brown bean on the right
 */
export const CoffeeBeansIcon = ({ className = 'w-6 h-6', size = 24 }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: size, height: size }}
    >
      {/* Left Bean: Caramel Mocha */}
      <g transform="rotate(-18 24 34)">
        <path
          d="M24 10C33 10 39 19 39 31C39 43 33 52 24 52C15 52 9 43 9 31C9 19 15 10 24 10Z"
          fill="#B88349"
        />
        {/* Curved Center Crease */}
        <path
          d="M24 13C27 21 21 31 25 40C27 44 26 49 24 49"
          stroke="#FAF5EA"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>

      {/* Right Bean: Deep Roasted Espresso */}
      <g transform="rotate(15 42 34)">
        <path
          d="M42 12C51 12 57 21 57 33C57 45 51 54 42 54C33 54 27 45 27 33C27 21 33 12 42 12Z"
          fill="#382013"
        />
        {/* Curved Center Crease */}
        <path
          d="M42 15C45 23 39 33 43 42C45 46 44 51 42 51"
          stroke="#FAF5EA"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};

export const CafeLogo = ({
  variant = 'compact', // 'compact' | 'full' | 'hero' | 'minimal'
  className = '',
  light = false,
}) => {
  if (variant === 'minimal') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <CoffeeBeansIcon className="w-6 h-6 flex-shrink-0" size={24} />
        <span
          className={`font-cafe-title text-base font-bold tracking-tight ${
            light ? 'text-white' : 'text-[#382013]'
          }`}
        >
          Tati Anne&apos;s Cafe
        </span>
      </div>
    );
  }

  if (variant === 'hero') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <div className="flex items-center justify-center gap-3 mb-2">
          <h1
            className="font-cafe-title text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#382013] leading-none"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Tati Anne&apos;s Cafe
          </h1>
          <CoffeeBeansIcon className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0" size={54} />
        </div>
        <p
          className="font-cafe-title italic text-lg sm:text-xl text-[#7A4E2D] font-normal tracking-wide mb-1"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Tu Tia Favorita
        </p>
        <p className="text-xs sm:text-sm text-[#7E6554] font-medium tracking-wide">
          1164 J. Felipe Blvd. Sta. Cruz, Cavite City
        </p>
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="w-10 h-10 rounded-xl bg-[#FAF5EA] border border-[#E8D9C5] flex items-center justify-center shadow-xs flex-shrink-0">
          <CoffeeBeansIcon className="w-7 h-7" size={28} />
        </div>
        <div className="text-left leading-tight">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-cafe-title text-lg font-bold tracking-tight ${
                light ? 'text-white' : 'text-[#382013]'
              }`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Tati Anne&apos;s Cafe
            </span>
          </div>
          <p className="text-[11px] text-[#7A4E2D] font-semibold italic">
            Tu Tia Favorita • Cavite City
          </p>
        </div>
      </div>
    );
  }

  // Default 'compact'
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="w-8 h-8 rounded-lg bg-[#FAF5EA] border border-[#E8D9C5] flex items-center justify-center shadow-xs flex-shrink-0">
        <CoffeeBeansIcon className="w-5 h-5" size={20} />
      </div>
      <div className="text-left leading-tight">
        <div
          className={`font-cafe-title text-sm font-bold tracking-tight ${
            light ? 'text-white' : 'text-[#382013]'
          }`}
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Tati Anne&apos;s Cafe
        </div>
        <div className="text-[10px] text-[#7A4E2D] font-medium">Tu Tia Favorita</div>
      </div>
    </div>
  );
};
