import { motion } from "framer-motion";

interface Shape {
  type: "circle" | "ring" | "rounded-square" | "rounded-square-outline" | "half-circle" | "dots" | "arc";
  size: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  color: string;
  opacity?: number;
  rotate?: number;
  animDuration?: number;
  animDelay?: number;
}

const ShapeElement = ({ shape, index }: { shape: Shape; index: number }) => {
  const baseStyle: React.CSSProperties = {
    position: "absolute",
    pointerEvents: "none",
    width: shape.size,
    height: shape.size,
    top: shape.top,
    bottom: shape.bottom,
    left: shape.left,
    right: shape.right,
    opacity: shape.opacity ?? 0.15,
    transform: `rotate(${shape.rotate ?? 0}deg)`,
  };

  const dur = shape.animDuration ?? 8 + index * 2;
  const del = shape.animDelay ?? index * 0.8;

  const floatAnim = {
    y: [0, -6, 0],
    rotate: [shape.rotate ?? 0, (shape.rotate ?? 0) + 3, (shape.rotate ?? 0) - 3, shape.rotate ?? 0],
  };

  if (shape.type === "circle") {
    return (
      <motion.div
        style={{ ...baseStyle, borderRadius: "50%", backgroundColor: shape.color }}
        animate={floatAnim}
        transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: del }}
      />
    );
  }

  if (shape.type === "ring") {
    return (
      <motion.div
        style={{
          ...baseStyle,
          borderRadius: "50%",
          border: `${Math.max(2, shape.size * 0.06)}px solid ${shape.color}`,
          backgroundColor: "transparent",
        }}
        animate={floatAnim}
        transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: del }}
      />
    );
  }

  if (shape.type === "rounded-square") {
    return (
      <motion.div
        style={{ ...baseStyle, borderRadius: shape.size * 0.25, backgroundColor: shape.color }}
        animate={floatAnim}
        transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: del }}
      />
    );
  }

  if (shape.type === "rounded-square-outline") {
    return (
      <motion.div
        style={{
          ...baseStyle,
          borderRadius: shape.size * 0.25,
          border: `${Math.max(2, shape.size * 0.05)}px solid ${shape.color}`,
          backgroundColor: "transparent",
        }}
        animate={floatAnim}
        transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: del }}
      />
    );
  }

  if (shape.type === "half-circle") {
    return (
      <motion.div
        style={{
          ...baseStyle,
          height: shape.size / 2,
          borderRadius: `${shape.size}px ${shape.size}px 0 0`,
          backgroundColor: shape.color,
        }}
        animate={floatAnim}
        transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: del }}
      />
    );
  }

  if (shape.type === "arc") {
    return (
      <motion.div
        style={{
          ...baseStyle,
          borderRadius: "50%",
          border: `${Math.max(2, shape.size * 0.06)}px solid ${shape.color}`,
          borderBottomColor: "transparent",
          borderRightColor: "transparent",
          backgroundColor: "transparent",
        }}
        animate={floatAnim}
        transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: del }}
      />
    );
  }

  if (shape.type === "dots") {
    const dotSize = Math.max(4, shape.size * 0.12);
    const cols = 3;
    const gap = (shape.size - cols * dotSize) / (cols - 1);
    return (
      <motion.div
        style={{ ...baseStyle, display: "grid", gridTemplateColumns: `repeat(${cols}, ${dotSize}px)`, gap }}
        animate={floatAnim}
        transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: del }}
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: dotSize,
              height: dotSize,
              borderRadius: "50%",
              backgroundColor: shape.color,
            }}
          />
        ))}
      </motion.div>
    );
  }

  return null;
};

// ─── SERVICES shapes ───
export const ServicesShapes = () => {
  const shapes: Shape[] = [
    { type: "ring", size: 180, top: "8%", right: "5%", color: "hsl(12 80% 60%)", opacity: 0.12, rotate: 0 },
    { type: "rounded-square", size: 40, top: "15%", left: "4%", color: "hsl(220 60% 25%)", opacity: 0.1, rotate: 25 },
    { type: "circle", size: 90, bottom: "10%", left: "8%", color: "hsl(12 80% 60%)", opacity: 0.08 },
    { type: "dots", size: 60, bottom: "20%", right: "6%", color: "hsl(220 60% 25%)", opacity: 0.1, rotate: 0 },
    { type: "arc", size: 120, top: "40%", left: "2%", color: "hsl(12 80% 60%)", opacity: 0.1, rotate: -30 },
    { type: "rounded-square-outline", size: 55, top: "5%", left: "40%", color: "hsl(220 60% 25%)", opacity: 0.08, rotate: 45 },
  ];
  return <>{shapes.map((s, i) => <ShapeElement key={i} shape={s} index={i} />)}</>;
};

// ─── ABOUT shapes ───
export const AboutShapes = () => {
  const shapes: Shape[] = [
    { type: "circle", size: 200, top: "-5%", right: "0%", color: "hsl(12 80% 60%)", opacity: 0.07 },
    { type: "rounded-square-outline", size: 80, bottom: "15%", right: "8%", color: "hsl(12 80% 60%)", opacity: 0.12, rotate: 15 },
    { type: "half-circle", size: 100, top: "30%", left: "0%", color: "hsl(220 60% 25%)", opacity: 0.06, rotate: -90 },
    { type: "ring", size: 60, bottom: "8%", left: "15%", color: "hsl(220 60% 25%)", opacity: 0.1 },
    { type: "rounded-square", size: 30, top: "12%", left: "30%", color: "hsl(12 80% 60%)", opacity: 0.12, rotate: 60 },
    { type: "arc", size: 140, bottom: "5%", right: "30%", color: "hsl(220 60% 25%)", opacity: 0.06, rotate: 120 },
    { type: "dots", size: 50, top: "60%", right: "3%", color: "hsl(12 80% 60%)", opacity: 0.08 },
  ];
  return <>{shapes.map((s, i) => <ShapeElement key={i} shape={s} index={i} />)}</>;
};

// ─── PROJECTS shapes ───
export const ProjectsShapes = () => {
  const shapes: Shape[] = [
    { type: "rounded-square", size: 100, top: "5%", left: "3%", color: "hsl(12 80% 60%)", opacity: 0.08, rotate: 20 },
    { type: "ring", size: 220, bottom: "0%", right: "-3%", color: "hsl(220 60% 25%)", opacity: 0.06 },
    { type: "circle", size: 50, top: "20%", right: "12%", color: "hsl(12 80% 60%)", opacity: 0.1 },
    { type: "arc", size: 90, bottom: "25%", left: "5%", color: "hsl(12 80% 60%)", opacity: 0.1, rotate: 60 },
    { type: "rounded-square-outline", size: 70, top: "50%", right: "5%", color: "hsl(220 60% 25%)", opacity: 0.08, rotate: -20 },
    { type: "half-circle", size: 80, bottom: "10%", left: "40%", color: "hsl(220 60% 25%)", opacity: 0.05, rotate: 0 },
  ];
  return <>{shapes.map((s, i) => <ShapeElement key={i} shape={s} index={i} />)}</>;
};

// ─── CONTACT shapes ───
export const ContactShapes = () => {
  const shapes: Shape[] = [
    { type: "circle", size: 160, top: "-8%", left: "-4%", color: "hsl(12 80% 60%)", opacity: 0.07 },
    { type: "rounded-square-outline", size: 90, top: "10%", right: "3%", color: "hsl(220 60% 25%)", opacity: 0.08, rotate: 35 },
    { type: "ring", size: 100, bottom: "10%", left: "10%", color: "hsl(12 80% 60%)", opacity: 0.1 },
    { type: "dots", size: 55, top: "35%", left: "2%", color: "hsl(220 60% 25%)", opacity: 0.08 },
    { type: "rounded-square", size: 35, bottom: "20%", right: "15%", color: "hsl(12 80% 60%)", opacity: 0.12, rotate: 50 },
    { type: "arc", size: 180, bottom: "-5%", right: "-2%", color: "hsl(220 60% 25%)", opacity: 0.05, rotate: -45 },
  ];
  return <>{shapes.map((s, i) => <ShapeElement key={i} shape={s} index={i} />)}</>;
};

// ─── FOOTER shapes ───
export const FooterShapes = () => {
  const shapes: Shape[] = [
    { type: "ring", size: 150, top: "10%", right: "8%", color: "hsl(40 33% 98%)", opacity: 0.06 },
    { type: "rounded-square", size: 45, bottom: "25%", left: "5%", color: "hsl(12 80% 60%)", opacity: 0.08, rotate: 30 },
    { type: "arc", size: 100, top: "20%", left: "15%", color: "hsl(40 33% 98%)", opacity: 0.05, rotate: 90 },
    { type: "circle", size: 30, bottom: "40%", right: "20%", color: "hsl(12 80% 60%)", opacity: 0.1 },
    { type: "half-circle", size: 70, bottom: "5%", right: "5%", color: "hsl(40 33% 98%)", opacity: 0.04, rotate: 180 },
  ];
  return <>{shapes.map((s, i) => <ShapeElement key={i} shape={s} index={i} />)}</>;
};
