import { useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export default function TiltCard({ children, className = "", glowColor = "187 100% 50%" }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -8, y: x * 8 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => { setHovering(false); setTilt({ x: 0, y: 0 }); }}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        scale: hovering ? 1.02 : 1,
        y: hovering ? -4 : 0,
      }}
      transition={{ type: "spring", damping: 20, stiffness: 300 }}
      className={`relative overflow-hidden ${className}`}
      style={{
        perspective: "800px",
        transformStyle: "preserve-3d",
        boxShadow: hovering
          ? `0 0 30px hsl(${glowColor} / 0.12), 0 20px 40px hsl(0 0% 0% / 0.3)`
          : "0 4px 20px hsl(0 0% 0% / 0.2)",
        transition: "box-shadow 0.3s",
      }}
    >
      {/* Animated gradient border */}
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        style={{
          border: `1px solid hsl(${glowColor} / ${hovering ? 0.3 : 0.1})`,
          transition: "border-color 0.3s",
        }}
      />
      {/* Hover shine effect */}
      {hovering && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            background: `radial-gradient(circle at ${(tilt.y / 8 + 0.5) * 100}% ${(tilt.x / -8 + 0.5) * 100}%, hsl(${glowColor} / 0.06) 0%, transparent 60%)`,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}
