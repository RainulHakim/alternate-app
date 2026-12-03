export const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;600;700;800&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

    :root {
      --forest:    #1a3a28;
      --forest-m:  #245235;
      --forest-l:  #2f6b44;
      --sage:      #6b9e7a;
      --sage-l:    #9ec4a9;
      --sage-xl:   #d4e9da;
      --sage-2xl:  #ecf5ee;
      --cream:     #f7f4ef;
      --cream-d:   #ede9e0;
      --cream-dd:  #ddd8cc;
      --ink:       #1a1d1b;
      --ink-2:     #4a5248;
      --ink-3:     #8a9589;
      --white:     #ffffff;
      --red-s:     #c0392b;
      --red-l:     #fdf2f2;
      --amber:     #d4881a;
      --amber-l:   #fdf4e3;
      --font: 'Cabinet Grotesk', system-ui, sans-serif;
      --rad:   14px;
      --rad-l: 20px;
      --rad-p: 9999px;
      --sh-xs: 0 1px 3px rgba(26,58,40,.05);
      --sh-s:  0 2px 14px rgba(26,58,40,.07),0 1px 3px rgba(26,58,40,.04);
      --sh-m:  0 4px 28px rgba(26,58,40,.09),0 2px 6px rgba(26,58,40,.05);
      --sh-l:  0 12px 52px rgba(26,58,40,.13),0 4px 12px rgba(26,58,40,.06);
      --ease:  cubic-bezier(.16,1,.3,1);
    }

    html { scroll-behavior: smooth; }
    body {
      font-family: var(--font);
      background: var(--cream);
      color: var(--ink);
      font-size: 16px;
      line-height: 1.7;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }
    body::after {
      content:'';position:fixed;inset:0;pointer-events:none;z-index:9999;
      opacity:.02;
      background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      background-size:200px;
    }

    @keyframes fadeUp    { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:none} }
    @keyframes fadeIn    { from{opacity:0} to{opacity:1} }
    @keyframes pulse     { 0%,100%{opacity:.07} 50%{opacity:.17} }
    @keyframes drift     { 0%{transform:translate(0,0)} 100%{transform:translate(22px,11px)} }
    @keyframes spin      { to{transform:rotate(360deg)} }
    @keyframes expand    { from{max-height:0;opacity:0} to{max-height:10000px;opacity:1} }
    @keyframes shake     { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-5px)} 75%{transform:translateX(5px)} }
    @keyframes barGrow   { from{width:0} }
    @keyframes toastIn   { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:none} }
    @keyframes ribbonFlow{ 0%{transform:translateX(-2%) scaleX(1.02)} 50%{transform:translateX(2%) scaleX(.98)} 100%{transform:translateX(-2%) scaleX(1.02)} }
    @keyframes segPulse  { 0%,100%{opacity:.1} 50%{opacity:.2} }
    @keyframes skelPulse { 0%,100%{opacity:.4} 50%{opacity:.85} }
    @keyframes impactBar { from{transform:scaleX(0)} to{transform:scaleX(1)} }
    @keyframes checkPop  { 0%{transform:scale(0)} 70%{transform:scale(1.2)} 100%{transform:scale(1)} }

    .fc   { perspective:1000px;cursor:pointer }
    .fci  { position:relative;width:100%;height:100%;transition:transform .48s var(--ease);transform-style:preserve-3d }
    .fc.flipped .fci { transform:rotateY(180deg) }
    .fcf,.fcb { position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:var(--rad-l) }
    .fcb { transform:rotateY(180deg) }

    ::-webkit-scrollbar{width:5px}
    ::-webkit-scrollbar-track{background:var(--cream-d)}
    ::-webkit-scrollbar-thumb{background:var(--cream-dd);border-radius:3px}
    .skel{background:var(--cream-dd);border-radius:8px;animation:skelPulse 1.4s ease-in-out infinite}

    @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
  `}</style>
);
