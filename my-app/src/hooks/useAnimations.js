import { useState, useEffect, useRef } from "react";

export const useVis = (thresh = 0.12) => {
  const ref = useRef(null),
    [v, setV] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setV(true);
      },
      { threshold: thresh },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [thresh]);
  return [ref, v];
};

export const useCounter = (target, dur, visible) => {
  const [v, setV] = useState(0),
    done = useRef(false);
  useEffect(() => {
    if (!visible || done.current || !target) return;
    done.current = true;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      setV(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [visible, target, dur]);
  return v;
};
