import { motion } from "framer-motion";

const float = (delay = 0, y = 8) => ({
  y: [0, -y, 0],
  transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const, delay },
});

const sway = (delay = 0) => ({
  rotate: [0, 3, -3, 0],
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const, delay },
});

export const HeroIllustration = () => (
  <motion.svg
    viewBox="0 0 600 520"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-xl"
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8 }}
  >
    {/* Background blob */}
    <motion.ellipse
      cx="300" cy="280" rx="240" ry="220"
      fill="hsl(12, 80%, 60%)" opacity="0.08"
      animate={{ scale: [1, 1.04, 1], rotate: [0, 2, -2, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Desk */}
    <rect x="80" y="380" width="440" height="12" rx="6" fill="hsl(220, 40%, 25%)" />
    <rect x="120" y="392" width="10" height="60" rx="3" fill="hsl(220, 35%, 30%)" />
    <rect x="470" y="392" width="10" height="60" rx="3" fill="hsl(220, 35%, 30%)" />

    {/* Monitor stand */}
    <rect x="270" y="340" width="60" height="14" rx="4" fill="hsl(220, 30%, 35%)" />
    <rect x="290" y="310" width="20" height="34" rx="3" fill="hsl(220, 30%, 40%)" />

    {/* Monitor */}
    <rect x="140" y="100" width="320" height="215" rx="14" fill="hsl(220, 50%, 18%)" stroke="hsl(220, 40%, 28%)" strokeWidth="3" />
    <rect x="155" y="115" width="290" height="180" rx="6" fill="hsl(220, 55%, 12%)" />

    {/* Code editor top bar */}
    <rect x="155" y="115" width="290" height="22" rx="6" fill="hsl(220, 45%, 20%)" />
    <rect x="165" y="121" width="45" height="10" rx="3" fill="hsl(220, 40%, 28%)" />
    <rect x="215" y="121" width="55" height="10" rx="3" fill="hsl(220, 55%, 12%)" />
    <rect x="275" y="121" width="40" height="10" rx="3" fill="hsl(220, 40%, 28%)" />
    <circle cx="420" cy="126" r="3.5" fill="hsl(0, 70%, 60%)" />
    <circle cx="432" cy="126" r="3.5" fill="hsl(45, 80%, 55%)" />

    {/* Line numbers */}
    {[1,2,3,4,5,6,7,8,9].map((n) => (
      <text key={n} x="165" y={145 + n * 11} fontSize="7" fill="hsl(220, 30%, 40%)" fontFamily="monospace">{n}</text>
    ))}
    {[10,11,12,13].map((n) => (
      <text key={n} x="162" y={145 + n * 11} fontSize="7" fill="hsl(220, 30%, 40%)" fontFamily="monospace">{n}</text>
    ))}

    {/* Animated code lines - typing effect */}
    <motion.g animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
      {/* Line 1 */}
      <rect x="182" y="146" width="38" height="7" rx="2" fill="hsl(280, 65%, 65%)" />
      <rect x="224" y="146" width="50" height="7" rx="2" fill="hsl(40, 80%, 65%)" />
      <rect x="278" y="146" width="28" height="7" rx="2" fill="hsl(280, 65%, 65%)" />
      <rect x="310" y="146" width="42" height="7" rx="2" fill="hsl(120, 50%, 55%)" />
    </motion.g>

    <motion.g animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}>
      {/* Line 2 */}
      <rect x="182" y="157" width="30" height="7" rx="2" fill="hsl(200, 70%, 65%)" />
      <rect x="216" y="157" width="55" height="7" rx="2" fill="hsl(50, 75%, 60%)" />
      <rect x="275" y="157" width="14" height="7" rx="2" fill="hsl(0, 0%, 65%)" />
      <rect x="293" y="157" width="20" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="317" y="157" width="38" height="7" rx="2" fill="hsl(120, 50%, 55%)" />
    </motion.g>

    <motion.g animate={{ opacity: [0.65, 1, 0.65] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}>
      {/* Line 3-5 */}
      <rect x="182" y="168" width="48" height="7" rx="2" fill="hsl(280, 65%, 65%)" />
      <rect x="234" y="168" width="60" height="7" rx="2" fill="hsl(50, 75%, 60%)" />
      <rect x="298" y="168" width="10" height="7" rx="2" fill="hsl(0, 0%, 65%)" />
      <rect x="195" y="179" width="38" height="7" rx="2" fill="hsl(280, 65%, 65%)" />
      <rect x="237" y="179" width="8" height="7" rx="2" fill="hsl(50, 75%, 60%)" />
      <rect x="208" y="190" width="10" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="222" y="190" width="22" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="248" y="190" width="55" height="7" rx="2" fill="hsl(120, 50%, 55%)" />
      <rect x="307" y="190" width="10" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
    </motion.g>

    <motion.g animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}>
      {/* Lines 6-9 */}
      <rect x="220" y="201" width="10" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="234" y="201" width="16" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="254" y="201" width="10" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="268" y="201" width="70" height="7" rx="2" fill="hsl(0, 0%, 75%)" />
      <rect x="342" y="201" width="18" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="220" y="212" width="10" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="234" y="212" width="10" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="248" y="212" width="45" height="7" rx="2" fill="hsl(200, 70%, 65%)" />
      <rect x="297" y="212" width="10" height="7" rx="2" fill="hsl(0, 0%, 65%)" />
      <rect x="311" y="212" width="90" height="7" rx="2" fill="hsl(0, 0%, 75%)" />
      <rect x="220" y="223" width="10" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="234" y="223" width="38" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="276" y="223" width="48" height="7" rx="2" fill="hsl(120, 50%, 55%)" />
      <rect x="232" y="234" width="80" height="7" rx="2" fill="hsl(0, 0%, 75%)" />
    </motion.g>

    <motion.g animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}>
      {/* Lines 10-13 */}
      <rect x="220" y="245" width="10" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="234" y="245" width="44" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="282" y="245" width="10" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="208" y="256" width="10" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="222" y="256" width="28" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="254" y="256" width="10" height="7" rx="2" fill="hsl(12, 80%, 60%)" />
      <rect x="195" y="267" width="8" height="7" rx="2" fill="hsl(50, 75%, 60%)" />
      <rect x="182" y="278" width="8" height="7" rx="2" fill="hsl(0, 0%, 65%)" />
    </motion.g>

    {/* Cursor blink */}
    <motion.rect
      x="194" y="278" width="2" height="8" fill="hsl(0, 0%, 85%)"
      animate={{ opacity: [1, 0, 1] }}
      transition={{ duration: 1, repeat: Infinity }}
    />

    {/* Monitor webcam */}
    <circle cx="300" cy="322" r="4" fill="hsl(220, 40%, 28%)" />

    {/* Keyboard */}
    <rect x="200" y="388" width="200" height="10" rx="4" fill="hsl(220, 35%, 30%)" />
    {[0,1,2,3].map((i) => (
      <rect key={`k${i}`} x={205 + i * 17} y="390" width="14" height="5" rx="1.5" fill="hsl(220, 30%, 38%)" />
    ))}
    <rect x="273" y="390" width="50" height="5" rx="1.5" fill="hsl(220, 30%, 38%)" />
    {[0,1,2,3].map((i) => (
      <rect key={`k2${i}`} x={326 + i * 17} y="390" width="14" height="5" rx="1.5" fill="hsl(220, 30%, 38%)" />
    ))}

    {/* Mouse */}
    <ellipse cx="440" cy="393" rx="14" ry="8" fill="hsl(220, 35%, 30%)" />

    {/* Coffee mug */}
    <g transform="translate(100, 362)">
      <rect x="0" y="6" width="22" height="24" rx="4" fill="hsl(12, 75%, 55%)" />
      <path d="M22 12 C30 12, 30 24, 22 24" stroke="hsl(12, 75%, 55%)" strokeWidth="3" fill="none" />
      <motion.path d="M7 4 C7 0, 11 0, 11 4" stroke="hsl(0, 0%, 80%)" strokeWidth="1.5" fill="none" opacity="0.5"
        animate={{ y: [0, -3, 0], opacity: [0.5, 0.2, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path d="M13 2 C13 -2, 17 -2, 17 2" stroke="hsl(0, 0%, 80%)" strokeWidth="1.5" fill="none" opacity="0.4"
        animate={{ y: [0, -4, 0], opacity: [0.4, 0.1, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
    </g>

    {/* Developer */}
    <g transform="translate(300, 220)">
      <rect x="70" y="90" width="60" height="100" rx="8" fill="hsl(220, 45%, 25%)" />
      <rect x="60" y="170" width="80" height="12" rx="4" fill="hsl(220, 45%, 25%)" />
      <rect x="95" y="182" width="10" height="40" rx="3" fill="hsl(220, 40%, 30%)" />
      <rect x="75" y="218" width="50" height="6" rx="3" fill="hsl(220, 40%, 30%)" />
      <circle cx="80" cy="226" r="4" fill="hsl(220, 35%, 35%)" />
      <circle cx="120" cy="226" r="4" fill="hsl(220, 35%, 35%)" />
      <path d="M82 120 L82 168 C82 170 84 172 86 172 L114 172 C116 172 118 170 118 168 L118 120 C118 115 110 108 100 108 C90 108 82 115 82 120Z" fill="hsl(220, 55%, 35%)" />
      <circle cx="100" cy="92" r="18" fill="hsl(25, 55%, 68%)" />
      <path d="M82 85 C82 70, 118 70, 118 85 C118 78, 112 74, 100 74 C88 74, 82 78, 82 85Z" fill="hsl(30, 25%, 20%)" />
      <rect x="87" y="87" width="11" height="9" rx="3" stroke="hsl(220, 40%, 35%)" strokeWidth="1.5" fill="none" />
      <rect x="102" y="87" width="11" height="9" rx="3" stroke="hsl(220, 40%, 35%)" strokeWidth="1.5" fill="none" />
      <line x1="98" y1="91" x2="102" y2="91" stroke="hsl(220, 40%, 35%)" strokeWidth="1.5" />
      <path d="M94 99 C96 102, 104 102, 106 99" stroke="hsl(25, 40%, 50%)" strokeWidth="1.5" fill="none" />
      <path d="M82 125 L50 155 L20 160" stroke="hsl(25, 55%, 68%)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M118 125 L140 150 L155 165" stroke="hsl(25, 55%, 68%)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="87" y="168" width="10" height="30" rx="4" fill="hsl(220, 50%, 25%)" />
      <rect x="103" y="168" width="10" height="30" rx="4" fill="hsl(220, 50%, 25%)" />
      <rect x="84" y="195" width="16" height="7" rx="3.5" fill="hsl(220, 45%, 20%)" />
      <rect x="100" y="195" width="16" height="7" rx="3.5" fill="hsl(220, 45%, 20%)" />
    </g>

    {/* Floating code bracket */}
    <motion.g transform="translate(70, 80)" animate={float(0, 10)}>
      <rect width="50" height="50" rx="10" fill="hsl(0, 0%, 100%)" filter="drop-shadow(0 3px 10px rgba(0,0,0,0.08))" />
      <text x="14" y="35" fontSize="22" fontFamily="monospace" fontWeight="bold" fill="hsl(12, 80%, 55%)">{"</>"}</text>
    </motion.g>

    {/* Floating gear */}
    <motion.g transform="translate(500, 130)" animate={{ ...float(1.5, 8), ...sway(1.5) }}>
      <circle cx="22" cy="22" r="22" fill="hsl(0, 0%, 100%)" filter="drop-shadow(0 3px 10px rgba(0,0,0,0.08))" />
      <motion.g animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} style={{ originX: "22px", originY: "22px" }}>
        <circle cx="22" cy="22" r="10" stroke="hsl(12, 75%, 55%)" strokeWidth="3" fill="none" />
        <circle cx="22" cy="22" r="4" fill="hsl(12, 75%, 55%)" />
        <rect x="19" y="6" width="6" height="6" rx="1" fill="hsl(12, 75%, 55%)" />
        <rect x="19" y="32" width="6" height="6" rx="1" fill="hsl(12, 75%, 55%)" />
        <rect x="6" y="19" width="6" height="6" rx="1" fill="hsl(12, 75%, 55%)" />
        <rect x="32" y="19" width="6" height="6" rx="1" fill="hsl(12, 75%, 55%)" />
      </motion.g>
    </motion.g>

    {/* Floating terminal */}
    <motion.g transform="translate(490, 340)" animate={float(2.5, 6)}>
      <rect width="55" height="42" rx="8" fill="hsl(0, 0%, 100%)" filter="drop-shadow(0 3px 10px rgba(0,0,0,0.08))" />
      <text x="10" y="28" fontSize="12" fontFamily="monospace" fontWeight="bold" fill="hsl(120, 50%, 45%)">{">"}_</text>
    </motion.g>

    {/* Animated decorative shapes */}
    <motion.circle cx="60" cy="300" r="5" fill="hsl(12, 80%, 60%)" opacity="0.3" animate={float(0.5, 5)} />
    <motion.circle cx="540" cy="260" r="4" fill="hsl(50, 75%, 60%)" opacity="0.4" animate={float(1, 6)} />
    <motion.circle cx="520" cy="90" r="6" fill="hsl(12, 80%, 60%)" opacity="0.15" animate={float(2, 4)} />
    <motion.rect x="50" y="200" width="12" height="12" rx="2" fill="hsl(50, 75%, 60%)" opacity="0.3"
      animate={{ rotate: [20, 40, 20], y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    />
  </motion.svg>
);
