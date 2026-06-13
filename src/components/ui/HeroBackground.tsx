"use client";

import { useEffect, useRef, useCallback, useMemo } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Particle {
  id: number;
  type: "hexagon" | "triangle" | "circle" | "diamond";
  x: number;
  y: number;
  size: number;
  rotation: number;
  opacity: number;
  duration: number;
  delay: number;
  floatDistanceX: number;
  floatDistanceY: number;
}

// ---------------------------------------------------------------------------
// Particle Generation (Golden Ratio Distribution)
// ---------------------------------------------------------------------------

const PARTICLE_COUNT = 30;
const GOLDEN_RATIO = (1 + Math.sqrt(5)) / 2;

function generateParticles(count: number): Particle[] {
  const particles: Particle[] = [];
  const types: Particle["type"][] = [
    "hexagon",
    "triangle",
    "circle",
    "diamond",
  ];

  for (let i = 0; i < count; i++) {
    const theta = 2 * Math.PI * i * GOLDEN_RATIO;
    const radius = Math.sqrt(i / count) * 42;
    const angleOffset = (Math.random() - 0.5) * 0.3;

    particles.push({
      id: i,
      type: types[i % types.length]!,
      x: 50 + radius * Math.cos(theta + angleOffset),
      y: 50 + radius * Math.sin(theta + angleOffset),
      size: 5 + Math.random() * 14,
      rotation: Math.random() * 360,
      opacity: 0.025 + Math.random() * 0.055,
      duration: 18 + Math.random() * 28,
      delay: Math.random() * 12,
      floatDistanceX: 6 + Math.random() * 18,
      floatDistanceY: 6 + Math.random() * 18,
    });
  }

  return particles;
}

// ---------------------------------------------------------------------------
// Particle Shape Components
// ---------------------------------------------------------------------------

function HexagonShape({ size, opacity }: { size: number; opacity: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ opacity }}
      aria-hidden="true"
    >
      <path
        d="M12 2L21.5 7.5V17.5L12 23L2.5 17.5V7.5L12 2Z"
        stroke="currentColor"
        strokeWidth="0.5"
        className="text-purple-400/60"
      />
    </svg>
  );
}

function TriangleShape({ size, opacity }: { size: number; opacity: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ opacity }}
      aria-hidden="true"
    >
      <path
        d="M12 2L22 20H2L12 2Z"
        stroke="currentColor"
        strokeWidth="0.5"
        className="text-blue-400/60"
      />
    </svg>
  );
}

function CircleShape({ size, opacity }: { size: number; opacity: number }) {
  return (
    <div
      className="rounded-full border border-purple-400/20"
      style={{ width: size, height: size, opacity }}
      aria-hidden="true"
    />
  );
}

function DiamondShape({ size, opacity }: { size: number; opacity: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ opacity }}
      aria-hidden="true"
    >
      <path
        d="M12 2L18 12L12 22L6 12L12 2Z"
        stroke="currentColor"
        strokeWidth="0.5"
        className="text-purple-300/50"
      />
    </svg>
  );
}

function ParticleShape({ particle }: { particle: Particle }) {
  switch (particle.type) {
    case "hexagon":
      return <HexagonShape size={particle.size} opacity={particle.opacity} />;
    case "triangle":
      return <TriangleShape size={particle.size} opacity={particle.opacity} />;
    case "circle":
      return <CircleShape size={particle.size} opacity={particle.opacity} />;
    case "diamond":
      return <DiamondShape size={particle.size} opacity={particle.opacity} />;
    default:
      return null;
  }
}

// ---------------------------------------------------------------------------
// Main HeroBackground Component
// ---------------------------------------------------------------------------

export default function HeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Raw mouse position (0 to 1)
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  // Smooth spring physics – zero lag, natural feel
  const smoothMouseX = useSpring(mouseX, {
    stiffness: 45,
    damping: 28,
    mass: 0.4,
  });
  const smoothMouseY = useSpring(mouseY, {
    stiffness: 45,
    damping: 28,
    mass: 0.4,
  });

  // Parallax transforms for the gradient orbs
  const orb1X = useTransform(smoothMouseX, [0, 1], [-20, 20]);
  const orb1Y = useTransform(smoothMouseY, [0, 1], [-20, 20]);
  const orb2X = useTransform(smoothMouseX, [0, 1], [20, -20]);
  const orb2Y = useTransform(smoothMouseY, [0, 1], [-14, 14]);
  const orb3X = useTransform(smoothMouseX, [0, 1], [-14, 14]);
  const orb3Y = useTransform(smoothMouseY, [0, 1], [20, -20]);

  // Grid parallax
  const gridX = useTransform(smoothMouseX, [0, 1], [-4, 4]);
  const gridY = useTransform(smoothMouseY, [0, 1], [-4, 4]);

  // Particles – generated once via useMemo
  const particles = useMemo(() => generateParticles(PARTICLE_COUNT), []);

  // Mouse move handler (passive for performance)
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      mouseX.set(x);
      mouseY.set(y);
    },
    [mouseX, mouseY]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
    };
  }, [handleMouseMove]);

  // ---------------------------------------------------------------------------
  // Render: 8 Layers of Background Effects
  // ---------------------------------------------------------------------------

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Layer 1 — Solid dark base */}
      <div className="absolute inset-0 bg-[#0F172A]" />

      {/* Layer 2 — Animated grid overlay with parallax */}
      <motion.div
        className="absolute inset-0"
        style={{ x: gridX, y: gridY }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(139, 92, 246, 0.25) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139, 92, 246, 0.25) 1px, transparent 1px)
            `,
            backgroundSize: "64px 64px",
            backgroundPosition: "center center",
            opacity: 0.035,
          }}
        />
      </motion.div>

      {/* Layer 3 — Subtle dot pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(139, 92, 246, 0.4) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          opacity: 0.025,
        }}
      />

      {/* Layer 4 — Gradient orbs with parallax & slow scale animation */}

      {/* Top-Left Purple Orb */}
      <motion.div
        className="absolute -top-1/4 -left-1/4 w-[650px] h-[650px] rounded-full"
        style={{
          x: orb1X,
          y: orb1Y,
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.09) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Center-Right Blue Orb */}
      <motion.div
        className="absolute top-1/3 -right-1/4 w-[550px] h-[550px] rounded-full"
        style={{
          x: orb2X,
          y: orb2Y,
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{ scale: [1.06, 1, 1.06] }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Bottom-Center Purple Orb */}
      <motion.div
        className="absolute -bottom-1/4 left-1/3 w-[600px] h-[600px] rounded-full"
        style={{
          x: orb3X,
          y: orb3Y,
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.07) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      />

      {/* Center Subtle Glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.04) 0%, rgba(59, 130, 246, 0.02) 35%, transparent 70%)",
          filter: "blur(70px)",
        }}
        animate={{ scale: [1, 1.04, 1] }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Layer 5 — Floating geometric particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            rotate: particle.rotation,
          }}
          animate={{
            y: [
              -particle.floatDistanceY,
              particle.floatDistanceY,
              -particle.floatDistanceY,
            ],
            x: [
              -particle.floatDistanceX,
              particle.floatDistanceX,
              -particle.floatDistanceX,
            ],
            rotate: [
              particle.rotation,
              particle.rotation + 180,
              particle.rotation + 360,
            ],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "linear",
          }}
        >
          <ParticleShape particle={particle} />
        </motion.div>
      ))}

      {/* Layer 6 — Noise texture overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
          opacity: 0.018,
        }}
      />

      {/* Layer 7 — Edge vignette for depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, rgba(15, 23, 42, 0.45) 100%)",
        }}
      />

      {/* Layer 8 — Top gradient fade (blends with navbar) */}
      <div
        className="absolute top-0 left-0 right-0 h-40"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15, 23, 42, 0.7) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}