"use client";
import { Caveat } from "next/font/google";

const hand = Caveat({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

/*
  Position relative au hero. Le bloc se place en haut a droite du badge.
  HINT_X : plus grand = plus a droite.   HINT_Y : plus grand = plus bas.
  Visible seulement sur grand ecran (lg+).
*/
const HINT_X = "78.5%";
const HINT_Y = "14%";

export default function ClickHint() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute z-10 hidden select-none text-mint lg:block"
      style={{ left: HINT_X, top: HINT_Y }}
    >
      <span
        className={`${hand.className} block -rotate-6 whitespace-nowrap text-[2.2rem] font-bold leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]`}
      >
        click on me!!
      </span>

      {/* soulignement dessine a la main */}
      <svg viewBox="0 0 170 12" className="-mt-0.5 ml-1 h-[10px] w-[150px] -rotate-6" fill="none" aria-hidden="true">
        <path
          d="M3 7 C 30 2, 55 11, 85 6 S 140 3, 167 7"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>

      {/* fleche courbee : descend vers le bord haut du badge, sans le toucher */}
      <svg
        viewBox="0 0 100 110"
        className="ml-2 mt-1 h-[110px] w-[100px] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 6 C 70 10, 80 60, 40 100"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M57 95 L40 100 L45 83"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}