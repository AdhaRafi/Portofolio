'use client';

import { BAD_TITLE_LETTERS, BAD_TITLE_VIEWBOX } from '@/data/badTitlePaths';

const FLOAT_CLASSES = ['bad-letter-a', 'bad-letter-b', 'bad-letter-c'] as const;

export default function BadPortofolioTitle() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={BAD_TITLE_VIEWBOX}
      role="img"
      aria-label="Portofolio"
      className="w-[185px] sm:w-[260px] md:w-[295px] lg:w-[310px] h-auto overflow-visible text-[#070709] drop-shadow-[0_0_16px_rgba(255,255,255,1)] drop-shadow-[0_0_6px_rgba(255,255,255,1)] select-none"
      fill="currentColor"
    >
      {BAD_TITLE_LETTERS.map((letter, idx) => {
        const floatClass = FLOAT_CLASSES[idx % FLOAT_CLASSES.length];
        const floatDelay = `${-(idx * 0.77).toFixed(2)}s`;
        const boilDelay = `${-(idx * 0.13).toFixed(2)}s`;
        const origin = `${letter.cx}px ${letter.cy}px`;

        return (
          <g
            key={letter.id}
            className={floatClass}
            style={{
              transformOrigin: origin,
              animationDelay: floatDelay,
            }}
          >
            {/* Dominant core ink strokes */}
            <g>
              {letter.corePaths.map((d, pIdx) => (
                <path key={`c-${pIdx}`} d={d} />
              ))}
            </g>

            {/* Outer frantic scratch fibers with subtle stop-motion boil */}
            <g
              className="bad-scratch-boil"
              style={{
                transformOrigin: origin,
                animationDelay: boilDelay,
              }}
            >
              {letter.scratchPaths.map((d, pIdx) => (
                <path key={`s-${pIdx}`} d={d} />
              ))}
            </g>
          </g>
        );
      })}
    </svg>
  );
}
