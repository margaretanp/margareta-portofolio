'use client';

interface WaitingCatProps {
  isFocused?: boolean;
}

/**
 * Cute sitting grey-and-white tabby cat perched on the top edge of the
 * contact message box, gently wagging its tail and blinking periodically.
 */
export function WaitingCat({ isFocused = false }: WaitingCatProps) {
  return (
    <div
      aria-hidden="true"
      data-testid="waiting-cat"
      className="pointer-events-none select-none transition-transform duration-300"
      style={{
        transform: isFocused ? 'translateY(-1px) scale(1.03)' : 'translateY(0px) scale(1)',
      }}
    >
      <svg
        width="56"
        height="46"
        viewBox="0 0 56 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_2px_4px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
      >
        {/* Gentle wagging curved tail */}
        <g
          className="animate-waiting-tail"
          style={{ transformOrigin: '36px 36px' }}
        >
          <path
            d="M36 36.5C43 36.5 48.5 31.5 47 25.5C46 21.8 42.5 22.8 43 26.2C43.4 29.2 40.5 32.5 35.5 33"
            fill="#8B93A1"
            stroke="#1F242D"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M44.5 24.5C45.8 25.2 46.5 26.5 46.2 28"
            stroke="#5E6675"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>

        {/* Sitting chubby body */}
        <ellipse
          cx="26"
          cy="32"
          rx="12.5"
          ry="10.5"
          fill="#8B93A1"
          stroke="#1F242D"
          strokeWidth="1.5"
        />
        {/* White chest bib */}
        <path
          d="M19.5 28.5C21.5 25.5 30.5 25.5 32.5 28.5C33.5 32.5 31 39.5 26 39.5C21 39.5 18.5 32.5 19.5 28.5Z"
          fill="#FFFFFF"
        />
        {/* Back tabby stripes */}
        <path
          d="M15.5 29.5L18.5 30.5M14.8 33.2L18 33.8"
          stroke="#5E6675"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Little front paws resting neatly on the top border of the textarea */}
        <ellipse
          cx="21.5"
          cy="41.5"
          rx="3.8"
          ry="2.6"
          fill="#FFFFFF"
          stroke="#1F242D"
          strokeWidth="1.4"
        />
        <ellipse
          cx="30.5"
          cy="41.5"
          rx="3.8"
          ry="2.6"
          fill="#FFFFFF"
          stroke="#1F242D"
          strokeWidth="1.4"
        />

        {/* Ears */}
        <path
          d="M15.5 15.5L14 7L22 12Z"
          fill="#8B93A1"
          stroke="#1F242D"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M30 12L38 7L36.5 15.5Z"
          fill="#8B93A1"
          stroke="#1F242D"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M16.3 14L15.6 9.6L19.8 12.4Z" fill="#F48FB1" />
        <path d="M32.2 12.4L36.4 9.6L35.7 14Z" fill="#F48FB1" />

        {/* Rounded head */}
        <ellipse
          cx="26"
          cy="19"
          rx="11.5"
          ry="9.2"
          fill="#8B93A1"
          stroke="#1F242D"
          strokeWidth="1.5"
        />
        {/* Forehead stripes */}
        <path
          d="M24.4 10.6V13.2M27.6 10.6V13.2"
          stroke="#5E6675"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* White muzzle */}
        <path
          d="M18.2 21.5C19.6 18.4 23 17.4 26 19C29 17.4 32.4 18.4 33.8 21.5C33.8 25.2 30.2 27.6 26 27.6C21.8 27.6 18.2 25.2 18.2 21.5Z"
          fill="#FFFFFF"
        />

        {/* Blinking eyes */}
        <g
          className="animate-waiting-blink"
          style={{ transformOrigin: '26px 18.2px' }}
        >
          <circle cx="21.4" cy="18.2" r="1.75" fill="#1F242D" />
          <circle cx="30.6" cy="18.2" r="1.75" fill="#1F242D" />
          <circle cx="22" cy="17.6" r="0.6" fill="#FFFFFF" />
          <circle cx="31.2" cy="17.6" r="0.6" fill="#FFFFFF" />
        </g>

        {/* Pink nose, serene smile & whiskers */}
        <ellipse cx="26" cy="20.8" rx="1.25" ry="0.9" fill="#F48FB1" />
        <path
          d="M24.2 22.3C24.9 23.1 25.8 23.1 26 22.1C26.2 23.1 27.1 23.1 27.8 22.3"
          stroke="#1F242D"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <ellipse cx="18.8" cy="21" rx="1.5" ry="0.85" fill="#F48FB1" opacity="0.6" />
        <ellipse cx="33.2" cy="21" rx="1.5" ry="0.85" fill="#F48FB1" opacity="0.6" />
        <path
          d="M15.8 19.8L12 19.2M15.8 21.6L12 22.2M36.2 19.8L40 19.2M36.2 21.6L40 22.2"
          stroke="#1F242D"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
