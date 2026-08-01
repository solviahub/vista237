export function MountainIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.4">
      <path d="M2 18l6-9 4 5 3-4 7 8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 18h20" strokeLinecap="round" />
    </svg>
  );
}

export function PillarIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.4">
      <path d="M6 4h12M5 20h14M8 6v12M12 6v12M16 6v12" strokeLinecap="round" />
    </svg>
  );
}

export function WavesIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.4">
      <path d="M2 9c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MaskIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.4">
      <path d="M12 3c-3.5 0-6 2.7-6 7 0 5 2.7 9 6 11 3.3-2 6-6 6-11 0-4.3-2.5-7-6-7z" strokeLinejoin="round" />
      <path d="M9 10.5c.3-.7.9-1 1.2-1M15 10.5c-.3-.7-.9-1-1.2-1M10 14c.7.6 1.3.6 2 0" strokeLinecap="round" />
    </svg>
  );
}

export const pillarIcons = [MountainIcon, PillarIcon, WavesIcon, MaskIcon];

export function WindingPath({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 24"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 12 Q 25 2, 50 12 T 100 12 T 150 12 T 200 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        strokeLinecap="round"
      />
    </svg>
  );
}
