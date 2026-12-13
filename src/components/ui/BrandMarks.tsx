import React, { useState } from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';

/**
 * Circular outlined monogram SVG with script initial and delicate top-right botanical sprig.
 */
interface MonogramLogoProps {
  size?: number;
  className?: string;
}

export const MonogramLogo: React.FC<MonogramLogoProps> = ({
  size = 44,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer hairline circle */}
      <circle
        cx="31"
        cy="33"
        r="25"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.88"
      />
      {/* Subtle inner echo arc */}
      <circle
        cx="31"
        cy="33"
        r="21.5"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeOpacity="0.24"
      />
      {/* Delicate botanical sprig accent at top-right */}
      <g
        stroke="#CFC6B8"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M44 10.5C49 12.5 53.5 16.5 55.8 22" />
        <path d="M47.8 12.2C48.5 9.2 51.2 7.5 53.6 8.2C52.6 10.8 50.4 12.2 47.8 12.2Z" />
        <path d="M52.3 16.4C54.9 14.8 58 15 59.5 16.7C57.2 18.2 54.6 18.2 52.3 16.4Z" />
        <path d="M54.3 20.1C56.8 19.6 59.1 20.6 60 22.4C57.6 23 55.5 22.1 54.3 20.1Z" />
      </g>
      {/* Flowing script monogram initial */}
      <text
        x="29.5"
        y="43"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: '"Great Vibes", cursive',
          fontSize: '33px',
          fontWeight: 400,
        }}
      >
        {SITE_CONFIG.brand.monogramLetter}
      </text>
    </svg>
  );
};

/**
 * Recurring signature ornament: a small thin-outlined heart centered between two fading hairlines.
 */
interface OrnamentDividerProps {
  align?: 'center' | 'left';
  className?: string;
}

export const OrnamentDivider: React.FC<OrnamentDividerProps> = ({
  align = 'center',
  className = '',
}) => {
  return (
    <div
      className={`flex items-center gap-3.5 ${
        align === 'center' ? 'justify-center' : 'justify-start'
      } ${className}`}
      aria-hidden="true"
    >
      <span
        className={`h-px bg-gradient-to-r from-transparent to-white/35 ${
          align === 'center' ? 'w-14 sm:w-20' : 'w-10 sm:w-14'
        }`}
      />
      <svg
        width="14"
        height="13"
        viewBox="0 0 16 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-[#CFC6B8]"
      >
        <path
          d="M8 13.6C8 13.6 1.5 9.4 1.5 4.85C1.5 2.75 3.15 1.25 5.1 1.25C6.35 1.25 7.45 1.9 8 2.95C8.55 1.9 9.65 1.25 10.9 1.25C12.85 1.25 14.5 2.75 14.5 4.85C14.5 9.4 8 13.6 8 13.6Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`h-px bg-gradient-to-l from-transparent to-white/35 ${
          align === 'center' ? 'w-14 sm:w-20' : 'w-20 sm:w-28'
        }`}
      />
    </div>
  );
};

/**
 * Resilient luxury image frame with dark shimmer skeleton and tasteful editorial fallback.
 */
interface ArtImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  width?: number;
  height?: number;
  fallbackTitle?: string;
}

export const ArtImage: React.FC<ArtImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  width,
  height,
  fallbackTitle,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#101011] ${className}`}>
      {!loaded && !failed && (
        <div
          className="absolute inset-0 skeleton-dark"
          aria-hidden="true"
        />
      )}

      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#141416] via-[#0B0B0C] to-[#050505] p-6 text-center">
          <MonogramLogo size={42} className="mb-3 text-[#CFC6B8]/70" />
          <span className="font-serif text-base tracking-wide text-white/75">
            {fallbackTitle || SITE_CONFIG.brand.name}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
};
