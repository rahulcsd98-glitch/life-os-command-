import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function GlowCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("button, a, input, [role='button'], .interactive");
      setHovering(!!interactive);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", checkHover);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", checkHover);
    };
  }, [visible, x, y]);

  if (!visible) return null;

  return (
    <>
      {/* Outer glow */}
      <motion.div
        className="fixed pointer-events-none z-[9999] rounded-full"
        style={{
          x, y,
          width: hovering ? 48 : 32,
          height: hovering ? 48 : 32,
          translateX: "-50%",
          translateY: "-50%",
          background: `radial-gradient(circle, hsl(187 100% 50% / ${hovering ? 0.15 : 0.08}) 0%, transparent 70%)`,
          transition: "width 0.2s, height 0.2s",
        }}
      />
      {/* Core dot */}
      <motion.div
        className="fixed pointer-events-none z-[9999] rounded-full"
        style={{
          x, y,
          width: hovering ? 6 : 4,
          height: hovering ? 6 : 4,
          translateX: "-50%",
          translateY: "-50%",
          background: "hsl(187 100% 50%)",
          boxShadow: "0 0 8px hsl(187 100% 50% / 0.6)",
          transition: "width 0.15s, height 0.15s",
        }}
      />
    </>
  );
}
