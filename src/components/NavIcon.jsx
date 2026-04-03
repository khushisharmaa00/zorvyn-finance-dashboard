export default function NavIcon({ type }) {
  const icons = {
    dashboard: (
      <svg viewBox="0 0 16 16" fill="currentColor">
        <rect x="1" y="1" width="6" height="6" rx="1.5" />
        <rect x="9" y="1" width="6" height="6" rx="1.5" />
        <rect x="1" y="9" width="6" height="6" rx="1.5" />
        <rect x="9" y="9" width="6" height="6" rx="1.5" />
      </svg>
    ),
    txn: (
      <svg viewBox="0 0 16 16" fill="currentColor">
        <path d="M2 4h12v1.5H2zm0 3h8v1.5H2zm0 3h10v1.5H2z" />
      </svg>
    ),
    insights: (
      <svg viewBox="0 0 16 16" fill="currentColor">
        <path
          d="M1 13L5 7l3 4 3-6 3 5"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  };
  return <span className="nav-icon">{icons[type]}</span>;
}
