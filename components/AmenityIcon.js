const paths = {
  home: (
    <>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 10v9a1 1 0 0 0 1 1h3v-5h4v5h3a1 1 0 0 0 1-1v-9" />
    </>
  ),
  foosball: (
    <>
      <rect x="3.5" y="7" width="17" height="10" rx="1.5" />
      <line x1="7" y1="7" x2="7" y2="17" />
      <line x1="12" y1="7" x2="12" y2="17" strokeDasharray="1.5 2" />
      <line x1="17" y1="7" x2="17" y2="17" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  lawn: (
    <>
      <path d="M4 18c1-3 1-5 0-7M8 18c1-4 1-7-.5-10M12 18c1-4.5 1-8 0-12M16 18c1-4 .5-7-.5-10M20 18c-1-3-1-5 0-7" />
      <path d="M3 18h18" />
    </>
  ),
  mountain: (
    <>
      <path d="M3 18 9 8l3.5 5.5L15 10l6 8Z" />
      <circle cx="8.3" cy="6.2" r="1.3" />
    </>
  ),
  bath: (
    <>
      <path d="M5 11V6.5a2 2 0 0 1 3.5-1.3" />
      <path d="M4 11h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3Z" />
      <line x1="4" y1="20" x2="4" y2="21.5" />
      <line x1="20" y1="20" x2="20" y2="21.5" />
    </>
  ),
  tv: (
    <>
      <rect x="3.5" y="5.5" width="17" height="12" rx="1.5" />
      <line x1="9" y1="21" x2="15" y2="21" />
      <line x1="12" y1="17.5" x2="12" y2="21" />
    </>
  ),
  bbq: (
    <>
      <path d="M6 11h12l-1.2 6.5a3.6 3.6 0 0 1-3.55 3H10.75a3.6 3.6 0 0 1-3.55-3L6 11Z" />
      <path d="M9 11c-.6-2 .4-3 1-4M12 11c-.6-2.4.4-3.6 1-4.8M15 11c-.6-2-.2-3.4.6-4.5" />
      <path d="M4 11h16" />
    </>
  ),
  paddle: (
    <>
      <circle cx="9" cy="8" r="4.5" />
      <path d="M12.2 11.2 18 17" />
      <path d="M16.5 15.5 19 18" />
    </>
  ),
  dice: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
      <circle cx="8.3" cy="8.3" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.7" cy="8.3" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="8.3" cy="15.7" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.7" cy="15.7" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  car: (
    <>
      <path d="M4 16v-3.2L5.8 8.6A2 2 0 0 1 7.7 7.3h8.6a2 2 0 0 1 1.9 1.3L20 12.8V16" />
      <path d="M4 16h16v2a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-1H7.5v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2Z" />
      <circle cx="7.5" cy="16" r="1.3" />
      <circle cx="16.5" cy="16" r="1.3" />
    </>
  ),
  wifi: (
    <>
      <path d="M4.5 9.8a11 11 0 0 1 15 0" />
      <path d="M7.3 13a7 7 0 0 1 9.4 0" />
      <path d="M10.1 16.1a3 3 0 0 1 3.8 0" />
      <circle cx="12" cy="18.5" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  bolt: (
    <>
      <path d="M13 3 5 13.5h5.5L11 21l8-11h-5.5L13 3Z" />
    </>
  ),
};

export default function AmenityIcon({ name, className = "w-6 h-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name] ?? null}
    </svg>
  );
}
