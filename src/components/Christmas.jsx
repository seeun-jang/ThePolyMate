import { createContext, useEffect, useState } from "react";

export const ChristmasContext = createContext(false);

// Coordinates match the original 512 × 512 corgi; the source PNG stays untouched.
export function SantaAccessories() {
  return (
    <g aria-hidden="true">
      <path
        d="M113 150 Q143 25 278 14 Q366 3 403 97 L354 111 Q327 64 289 83 L366 153Z"
        fill="#990b13"
      />
      <path
        d="M143 132 Q175 41 277 32"
        fill="none"
        stroke="#c1393e"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M116 136 Q246 112 363 138 Q379 141 374 162 L369 178 Q240 151 115 177 Q99 164 105 148Z"
        fill="#fffaf0"
        stroke="#e5d6bf"
        strokeWidth="4"
      />
      <circle
        cx="403"
        cy="106"
        r="28"
        fill="#fffaf0"
        stroke="#e5d6bf"
        strokeWidth="4"
      />
      <path
        d="M130 401 Q146 425 181 414 Q210 433 256 419 Q300 433 331 414 Q367 426 383 401 Q392 449 354 460 Q353 487 318 483 Q297 514 256 501 Q217 514 194 483 Q158 488 158 460 Q122 448 130 401Z"
        fill="#fffaf0"
        stroke="#e5d6bf"
        strokeWidth="4"
      />
      <path
        d="M256 394 Q227 381 204 395 Q184 409 166 402 Q179 433 216 426 Q241 423 256 410 Q271 423 296 426 Q333 433 346 402 Q328 409 308 395 Q285 381 256 394Z"
        fill="#fffdf7"
        stroke="#e5d6bf"
        strokeWidth="3"
      />
    </g>
  );
}

export function ChristmasWelcome() {
  return (
    <aside className="christmas-welcome" aria-label="크리스마스 환영 인사">
      <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <path d="M30 36 Q6 39 9 12 Q31 9 30 36Z" fill="#173f29" />
        <path d="M31 36 Q35 9 58 18 Q55 42 31 36Z" fill="#2b563b" />
        <path
          d="M15 19 L31 39 L50 23"
          fill="none"
          stroke="#c5ad70"
          strokeWidth="2"
        />
        <g fill="#990b13">
          <circle cx="26" cy="39" r="7" />
          <circle cx="39" cy="39" r="7" />
          <circle cx="32" cy="49" r="7" />
        </g>
      </svg>
      <div>
        <p className="christmas-title">Merry Christmas</p>
        <p>Poly와 함께, 마음까지 포근한 크리스마스 보내요.</p>
      </div>
      <span className="christmas-welcome-star" aria-hidden="true">
        ✧
      </span>
    </aside>
  );
}

export function ChristmasSnow() {
  const [hidden, setHidden] = useState(() => document.hidden);
  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);
  return (
    <div className="christmas-snow" aria-hidden="true" data-paused={hidden}>
      {Array.from({ length: 18 }, (_, i) => (
        <i
          key={i}
          className={i % 3 === 0 ? "snow-crystal" : undefined}
          style={{
            "--snow-x": `${(i * 17 + 6) % 100}%`,
            "--snow-delay": `${-i * 2.7}s`,
            "--snow-duration": `${14 + (i % 4) * 3}s`,
            "--snow-size": `${i % 3 === 0 ? 9 + (i % 4) : 4 + (i % 3)}px`,
            "--snow-drift": `${i % 2 === 0 ? 20 : -20}px`,
          }}
        >
          {i % 3 === 0 && (
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path
                d="M8 1v14M2 4l12 8M2 12 14 4"
                fill="none"
                stroke="#fffdf5"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          )}
        </i>
      ))}
    </div>
  );
}
