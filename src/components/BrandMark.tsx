import React from "react";

export function BrandMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="32" cy="32" r="29" stroke="#C89B4B" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="24.5" stroke="#C89B4B" strokeOpacity="0.4" strokeWidth="1" />
      <path
        d="M32 14C34.8 20.5 39 24.5 39 30C39 33.866 35.866 37 32 37C28.134 37 25 33.866 25 30C25 24.5 29.2 20.5 32 14Z"
        stroke="#C89B4B"
        strokeWidth="1.8"
        fill="#5E1322"
      />
      <path
        d="M32 22C33.4 25.5 35.5 27.8 35.5 30.2C35.5 32.133 33.933 33.7 32 33.7C30.067 33.7 28.5 32.133 28.5 30.2C28.5 27.8 30.6 25.5 32 22Z"
        fill="#E0BB73"
      />
      <path
        d="M17 40C21.5 42.8 26.6 44.2 32 44.2C37.4 44.2 42.5 42.8 47 40"
        stroke="#C89B4B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M23 47.5H41"
        stroke="#C89B4B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
