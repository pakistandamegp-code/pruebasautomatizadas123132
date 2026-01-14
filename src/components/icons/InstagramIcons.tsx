// Custom Instagram-style icons

// Instagram Share icon (paper plane style)
export const InstagramShareIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

// Live Views icon - Instagram Live style (broadcast with signal waves)
export const LiveViewersIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Signal waves */}
    <path d="M4.5 8.5c2-2 5-3 7.5-3s5.5 1 7.5 3" />
    <path d="M7 11c1.5-1.5 3-2 5-2s3.5.5 5 2" />
    
    {/* Camera/broadcast circle */}
    <circle cx="12" cy="16" r="4" fill="currentColor" />
    
    {/* Inner recording dot */}
    <circle cx="12" cy="16" r="1.5" stroke="none" fill="currentColor" className="text-background" />
  </svg>
);
