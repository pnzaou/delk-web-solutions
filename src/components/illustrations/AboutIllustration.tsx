export const AboutIllustration = () => (
  <svg
    viewBox="45 65 410 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-xl mx-auto"
  >
    {/* Central figure - team collaboration */}
    <rect x="100" y="80" width="300" height="200" rx="16" fill="hsl(220, 20%, 96%)" />
    
    {/* Screen 1 */}
    <rect x="120" y="110" width="120" height="80" rx="8" fill="hsl(0, 0%, 100%)" stroke="hsl(220, 15%, 90%)" strokeWidth="2" />
    <rect x="135" y="125" width="60" height="6" rx="3" fill="hsl(12, 80%, 60%)" opacity="0.7" />
    <rect x="135" y="138" width="90" height="5" rx="2.5" fill="hsl(220, 15%, 85%)" />
    <rect x="135" y="150" width="75" height="5" rx="2.5" fill="hsl(220, 15%, 85%)" />
    <rect x="135" y="165" width="50" height="14" rx="7" fill="hsl(12, 80%, 60%)" opacity="0.8" />

    {/* Screen 2 */}
    <rect x="260" y="110" width="120" height="80" rx="8" fill="hsl(0, 0%, 100%)" stroke="hsl(220, 15%, 90%)" strokeWidth="2" />
    {/* Chart bars */}
    <rect x="280" y="155" width="14" height="25" rx="3" fill="hsl(220, 60%, 25%)" opacity="0.6" />
    <rect x="300" y="140" width="14" height="40" rx="3" fill="hsl(12, 80%, 60%)" opacity="0.7" />
    <rect x="320" y="148" width="14" height="32" rx="3" fill="hsl(220, 60%, 25%)" opacity="0.6" />
    <rect x="340" y="130" width="14" height="50" rx="3" fill="hsl(12, 80%, 60%)" opacity="0.7" />

    {/* Connecting lines */}
    <line x1="240" y1="150" x2="260" y2="150" stroke="hsl(12, 80%, 60%)" strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />

    {/* People avatars */}
    <circle cx="160" cy="240" r="18" fill="hsl(220, 60%, 25%)" opacity="0.7" />
    <circle cx="250" cy="240" r="18" fill="hsl(12, 80%, 60%)" opacity="0.7" />
    <circle cx="340" cy="240" r="18" fill="hsl(220, 60%, 25%)" opacity="0.7" />
    
    {/* People bodies */}
    <rect x="148" y="262" width="24" height="8" rx="4" fill="hsl(220, 60%, 25%)" opacity="0.5" />
    <rect x="238" y="262" width="24" height="8" rx="4" fill="hsl(12, 80%, 60%)" opacity="0.5" />
    <rect x="328" y="262" width="24" height="8" rx="4" fill="hsl(220, 60%, 25%)" opacity="0.5" />

    {/* Decorative */}
    <circle cx="80" cy="140" r="12" fill="hsl(12, 80%, 60%)" opacity="0.1" />
    <circle cx="420" cy="100" r="16" fill="hsl(220, 60%, 25%)" opacity="0.1" />
    <rect x="60" y="250" width="20" height="20" rx="4" fill="hsl(12, 80%, 60%)" opacity="0.1" />

    {/* Stars / sparkles */}
    <polygon points="430,260 435,270 445,270 437,277 440,287 430,280 420,287 423,277 415,270 425,270" fill="hsl(12, 80%, 60%)" opacity="0.15" />
  </svg>
);
