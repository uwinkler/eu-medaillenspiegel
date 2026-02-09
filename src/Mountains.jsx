
export default function Mountains() {
  return (
    <div className="mountains">
      <svg viewBox="0 0 1440 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mountainGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8aa8c8" />
            <stop offset="100%" stopColor="#b0c8e0" />
          </linearGradient>
          <linearGradient id="snowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#c0d8f0" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Far mountains */}
        <path
          d="M0,300 L0,200 L120,100 L200,150 L300,60 L400,130 L500,40 L600,120 L720,30 L840,110 L960,50 L1080,100 L1200,35 L1300,90 L1440,60 L1440,300 Z"
          fill="url(#mountainGrad)"
          opacity="0.6"
        />
        {/* Snow caps */}
        <path
          d="M280,80 L300,60 L320,80 Z M480,60 L500,40 L520,60 Z M700,50 L720,30 L740,50 Z M940,70 L960,50 L980,70 Z M1180,55 L1200,35 L1220,55 Z"
          fill="url(#snowGrad)"
          opacity="0.8"
        />
        {/* Near mountains */}
        <path
          d="M0,300 L0,220 L180,140 L360,200 L540,120 L720,180 L900,110 L1080,170 L1260,130 L1440,190 L1440,300 Z"
          fill="url(#mountainGrad)"
          opacity="0.9"
        />
      </svg>
    </div>
  );
}
