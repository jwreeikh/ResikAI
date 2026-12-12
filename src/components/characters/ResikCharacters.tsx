"use client";

import React from "react";

interface CharProps {
  className?: string;
}

/**
 * Cute puffy yellow star with warm orange outline (from Image 1)
 */
export function StickerStar({ className = "w-7 h-7" }: CharProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 6L38.8 21.2L55.2 22.8L42.8 33.8L46.4 50L32 41.6L17.6 50L21.2 33.8L8.8 22.8L25.2 21.2L32 6Z"
        fill="#FFD85C"
        stroke="#FF9924"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * MAIN MASCOT CHARACTER ("Resi")
 * Inspired by the cheerful green-haired character with pink hairclips & big joyful smile (Image 1 bottom-left).
 * Used as the main ResikAI character & Chatbot Logo.
 */
export function ResikMainMascot({ className = "w-14 h-14" }: CharProps) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Karakter Utama ResikAI"
    >
      {/* White Die-Cut Sticker Outline */}
      <g stroke="#FFFFFF" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 86C14 54 32 22 68 20C102 18 124 44 120 76C116 106 94 122 66 122C38 122 26 108 22 86Z" fill="#FFFFFF" />
        <circle cx="24" cy="84" r="14" fill="#FFFFFF" />
      </g>

      {/* Back Green Hair */}
      <path
        d="M24 94C14 60 30 22 68 20C104 18 126 44 120 78L108 98L28 112L24 94Z"
        fill="#3F9A6E"
      />

      {/* Left Ear */}
      <circle cx="26" cy="86" r="13" fill="#FFBE9D" />
      <path
        d="M23 82C19 84 19 90 25 91"
        stroke="#8C3F2B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Face */}
      <ellipse
        cx="72"
        cy="76"
        rx="44"
        ry="40"
        transform="rotate(-8 72 76)"
        fill="#FFBE9D"
      />

      {/* Green Bangs / Fringe */}
      <path
        d="M28 66C34 32 62 18 92 26C110 31 120 46 120 62C108 50 94 46 78 48L62 60L60 48C46 50 36 58 28 66Z"
        fill="#3F9A6E"
      />

      {/* Two Pink Hairclips on Left */}
      <rect
        x="24"
        y="62"
        width="16"
        height="6"
        rx="3"
        transform="rotate(-24 24 62)"
        fill="#FF9AD5"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <rect
        x="28"
        y="71"
        width="16"
        height="6"
        rx="3"
        transform="rotate(-14 28 71)"
        fill="#FF9AD5"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />

      {/* Signature Big Oval Cartoon Eyes */}
      <g transform="rotate(-8 72 76)">
        {/* Left Eye */}
        <ellipse cx="56" cy="68" rx="9" ry="15" fill="#FFFFFF" />
        <ellipse cx="58" cy="67" rx="5.5" ry="12" fill="#1A1530" />
        {/* Right Eye */}
        <ellipse cx="86" cy="65" rx="9" ry="15" fill="#FFFFFF" />
        <ellipse cx="88" cy="64" rx="5.5" ry="12" fill="#1A1530" />

        {/* Cute Curved Nose */}
        <path
          d="M71 76C75 76 76 82 71 84"
          stroke="#8C3F2B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Rosy Cheeks */}
        <ellipse cx="44" cy="84" rx="7.5" ry="4.5" fill="#C93838" />
        <ellipse cx="100" cy="80" rx="7.5" ry="4.5" fill="#C93838" />

        {/* Big Happy Open Smile */}
        <path
          d="M55 88C61 106 89 104 94 84C84 90 66 91 55 88Z"
          fill="#9E2B2B"
        />
        {/* Upper White Teeth */}
        <path
          d="M58 89C68 92 82 91 91 86C88 94 64 96 58 89Z"
          fill="#FFFFFF"
        />
        {/* Pink Tongue */}
        <ellipse cx="75" cy="99" rx="9" ry="4.5" fill="#FF7EA5" />
      </g>
    </svg>
  );
}

/**
 * CHARACTER 2: Boy with Orange/Yellow/Cyan Cap & Playful Tongue-Out (Image 1 middle-left)
 */
export function CharCapBoy({ className = "w-14 h-14" }: CharProps) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Karakter Topi Ceria"
    >
      {/* White Sticker Backing */}
      <g stroke="#FFFFFF" strokeWidth="14" strokeLinejoin="round">
        <circle cx="72" cy="76" r="46" fill="#FFFFFF" />
        <circle cx="24" cy="88" r="14" fill="#FFFFFF" />
      </g>

      {/* Cap Back Yellow */}
      <path
        d="M26 66C24 38 46 20 76 22C102 24 118 40 118 62H26V66Z"
        fill="#FFD85C"
      />
      {/* Cap Orange Brim */}
      <path
        d="M36 58C44 28 74 16 102 24C112 28 118 38 118 52C94 42 60 44 36 58Z"
        fill="#FF8C1A"
      />
      {/* Cyan Inner Band */}
      <path
        d="M42 62C58 46 92 44 114 58C96 62 62 64 42 62Z"
        fill="#6AE2FF"
      />

      {/* Left Ear */}
      <circle cx="26" cy="88" r="13" fill="#FFBE9D" />
      <path
        d="M23 84C19 86 19 92 25 93"
        stroke="#8C3F2B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Face */}
      <ellipse cx="74" cy="82" rx="44" ry="38" fill="#FFBE9D" />

      {/* Eyes */}
      <ellipse cx="58" cy="74" rx="8.5" ry="14" fill="#FFFFFF" />
      <ellipse cx="55" cy="74" rx="5" ry="11.5" fill="#1A1530" />
      <ellipse cx="88" cy="72" rx="8.5" ry="14" fill="#FFFFFF" />
      <ellipse cx="85" cy="72" rx="5" ry="11.5" fill="#1A1530" />

      {/* Nose */}
      <path
        d="M72 82C77 82 78 88 72 90"
        stroke="#8C3F2B"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Smile + Tongue Out */}
      <path
        d="M48 94C64 102 88 100 102 90"
        stroke="#8C3F2B"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M66 98C66 112 72 117 79 116C86 115 89 108 87 96"
        fill="#D9536F"
        stroke="#8C3F2B"
        strokeWidth="2.2"
      />
    </svg>
  );
}

/**
 * CHARACTER 3: Sweet Girl with Pink Hijab (Image 1 center)
 */
export function CharHijabGirl({ className = "w-14 h-14" }: CharProps) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Karakter Hijab Ramah"
    >
      {/* White Sticker Backing */}
      <path
        d="M22 92C24 44 48 18 74 18C104 18 122 48 120 92C116 116 94 124 70 124C44 124 20 114 22 92Z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="14"
        strokeLinejoin="round"
      />

      {/* Soft Pink Hijab */}
      <path
        d="M24 92C26 46 48 20 74 20C102 20 120 48 118 92C114 114 94 122 70 122C46 122 22 112 24 92Z"
        fill="#FFA8CC"
      />

      {/* Warm Brown Face */}
      <ellipse cx="74" cy="76" rx="34" ry="36" fill="#A64B2A" />

      {/* Eyes */}
      <ellipse cx="60" cy="70" rx="8" ry="13.5" fill="#FFFFFF" />
      <ellipse cx="62" cy="70" rx="4.8" ry="11" fill="#1A1530" />
      <ellipse cx="88" cy="68" rx="8" ry="13.5" fill="#FFFFFF" />
      <ellipse cx="90" cy="68" rx="4.8" ry="11" fill="#1A1530" />

      {/* Eyebrows */}
      <path
        d="M54 52C58 49 63 49 66 52"
        stroke="#3D1A0E"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M82 50C86 47 91 47 94 50"
        stroke="#3D1A0E"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Rosy Pink Blush */}
      <ellipse cx="52" cy="86" rx="6.5" ry="4" fill="#FF85B3" />
      <ellipse cx="96" cy="84" rx="6.5" ry="4" fill="#FF85B3" />

      {/* Nose & Sweet Lips */}
      <path
        d="M73 77C77 77 78 82 73 84"
        stroke="#5E2311"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <ellipse cx="76" cy="94" rx="10" ry="6" fill="#FF85B3" />
      <path
        d="M70 94C74 97 79 97 82 94"
        stroke="#7D2643"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * CHARACTER 4: Curly-Haired Smart Kid with Round Glasses (Image 1 middle-right)
 */
export function CharGlassesKid({ className = "w-14 h-14" }: CharProps) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Karakter Kacamata Pintar"
    >
      {/* White Sticker Backing */}
      <circle
        cx="70"
        cy="74"
        r="48"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="14"
      />

      {/* Curly Dark Hair Tufts */}
      <g fill="#2E160C">
        <circle cx="48" cy="40" r="16" />
        <circle cx="72" cy="30" r="18" />
        <circle cx="96" cy="40" r="16" />
        <circle cx="34" cy="60" r="14" />
        <circle cx="108" cy="60" r="14" />
        <circle cx="36" cy="96" r="12" />
        <circle cx="106" cy="96" r="12" />
      </g>

      {/* Face */}
      <ellipse cx="71" cy="78" rx="38" ry="36" fill="#A64B2A" />

      {/* Eyes */}
      <ellipse cx="56" cy="74" rx="8" ry="13" fill="#FFFFFF" />
      <ellipse cx="58" cy="74" rx="4.6" ry="10.5" fill="#1A1530" />
      <ellipse cx="86" cy="74" rx="8" ry="13" fill="#FFFFFF" />
      <ellipse cx="88" cy="74" rx="4.6" ry="10.5" fill="#1A1530" />

      {/* Round Glasses */}
      <circle cx="56" cy="80" r="15" stroke="#2E160C" strokeWidth="2.6" fill="none" />
      <circle cx="86" cy="80" r="15" stroke="#2E160C" strokeWidth="2.6" fill="none" />
      <line x1="71" y1="80" x2="71" y2="80" stroke="#2E160C" strokeWidth="3" />

      {/* Smile */}
      <path
        d="M62 96C68 102 78 102 84 95"
        stroke="#3D1A0E"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * CHARACTER 5: Cheerful Girl with Yellow Bow Headband & Big Grin (Image 1 top-center)
 */
export function CharRibbonGirl({ className = "w-14 h-14" }: CharProps) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Karakter Pita Kuning"
    >
      {/* White Sticker Backing */}
      <path
        d="M24 96L34 40C42 22 98 22 106 40L116 96C94 114 46 114 24 96Z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="16"
        strokeLinejoin="round"
      />

      {/* Dark Bob Hair */}
      <path
        d="M22 98L34 40C44 22 96 22 106 40L118 98H22Z"
        fill="#2A1810"
      />

      {/* Yellow Ribbon Headband + Bow */}
      <path
        d="M34 56C44 26 96 26 106 56"
        stroke="#FFD85C"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path d="M70 28L52 16L58 34Z" fill="#FFD85C" />
      <path d="M70 28L88 16L82 34Z" fill="#FFD85C" />
      <circle cx="70" cy="28" r="5" fill="#FFBE2E" />

      {/* Rosy Pink Face */}
      <ellipse cx="70" cy="78" rx="36" ry="32" fill="#FF8DB5" />

      {/* Eyes */}
      <ellipse cx="56" cy="70" rx="8" ry="13" fill="#FFFFFF" />
      <ellipse cx="54" cy="70" rx="4.8" ry="10.5" fill="#1A1530" />
      <ellipse cx="84" cy="68" rx="8" ry="13" fill="#FFFFFF" />
      <ellipse cx="82" cy="68" rx="4.8" ry="10.5" fill="#1A1530" />

      {/* Cheeks */}
      <ellipse cx="44" cy="86" rx="6.5" ry="4" fill="#C93838" />
      <ellipse cx="96" cy="82" rx="6.5" ry="4" fill="#C93838" />

      {/* Big Grin with Teeth */}
      <path
        d="M54 88C60 105 84 104 90 86C80 92 64 93 54 88Z"
        fill="#FFFFFF"
        stroke="#2A1810"
        strokeWidth="2.2"
      />
      <line x1="64" y1="91" x2="64" y2="101" stroke="#2A1810" strokeWidth="1.6" />
      <line x1="72" y1="91" x2="72" y2="102" stroke="#2A1810" strokeWidth="1.6" />
      <line x1="80" y1="90" x2="80" y2="100" stroke="#2A1810" strokeWidth="1.6" />
    </svg>
  );
}
