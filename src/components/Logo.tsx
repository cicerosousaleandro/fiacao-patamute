import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', compact = false }) => {
  const isLight = variant === 'light';
  const src = isLight
    ? './images/logo-patamute-branca.png'
    : './images/logo-patamute-azul.png';

  return (
    <div className="inline-flex items-center select-none shrink-0">
      <img
        src={src}
        alt="Fiação Patamuté — Produzindo Qualidade"
        className={`w-auto object-contain ${
          compact
            ? 'h-9'
            : isLight
              ? 'h-12 sm:h-14'
              : 'h-10 sm:h-12'
        }`}
      />
    </div>
  );
};
