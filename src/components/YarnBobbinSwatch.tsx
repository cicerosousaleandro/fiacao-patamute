import React from 'react';
import { YarnColor } from '../data/patamuteData';

interface YarnBobbinSwatchProps {
  color: YarnColor;
  className?: string;
  showShadow?: boolean;
}

const DARK_COLOR_IDS = new Set([
  'preto',
  'azul-marinho',
  'grafite',
  'chocolate',
  'vinho',
  'azul-petroleo',
  'verde-lodo',
  'vermelho-bordo',
]);

/**
 * Renders the authentic Fiação Patamuté cylindrical yarn bobbin sample
 * tinted dynamically into any of the 40 official colors while preserving
 * the real concentric recycled-cotton fiber texture and natural kraft
 * cardboard core tube (tubete de papelão).
 */
export const YarnBobbinSwatch: React.FC<YarnBobbinSwatchProps> = ({
  color,
  className = 'w-full h-full',
  showShadow = true,
}) => {
  const isDark = DARK_COLOR_IDS.has(color.id);

  return (
    <div
      className={`relative select-none aspect-square ${className}`}
      style={{
        isolation: 'isolate',
        filter: showShadow ? 'drop-shadow(0 6px 10px rgba(20, 23, 61, 0.16))' : undefined,
      }}
      aria-hidden="true"
    >
      {/* Layer 1: Exact yarn color strictly masked to the real bobbin yarn ring */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: color.hex,
          WebkitMaskImage: "url('./images/bobina-fio-textura.png')",
          maskImage: "url('./images/bobina-fio-textura.png')",
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      />

      {/* Layer 2: Real concentric cotton yarn fiber windings (multiply) */}
      <img
        src="./images/bobina-fio-textura.png"
        alt=""
        draggable={false}
        className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        style={{
          mixBlendMode: 'multiply',
          opacity: color.isLight ? 0.88 : 0.96,
        }}
      />

      {/* Layer 3: Subtle cotton fiber highlight sheen (especially crisp on dark tones like Preto) */}
      <img
        src="./images/bobina-fio-textura.png"
        alt=""
        draggable={false}
        className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        style={{
          mixBlendMode: 'screen',
          opacity: isDark ? 0.24 : 0.08,
        }}
      />

      {/* Layer 4: Authentic untouched brown kraft cardboard inner core (tubete) */}
      <img
        src="./images/bobina-tubete-core.png"
        alt=""
        draggable={false}
        className="absolute inset-0 w-full h-full object-contain pointer-events-none"
      />
    </div>
  );
};
