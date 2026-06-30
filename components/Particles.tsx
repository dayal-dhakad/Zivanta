"use client";

const particles = [
  { left: "8%", top: "20%", size: 3, delay: "0s", duration: "12s" },
  { left: "18%", top: "68%", size: 2, delay: "1.8s", duration: "14s" },
  { left: "34%", top: "16%", size: 2, delay: "0.6s", duration: "10s" },
  { left: "53%", top: "73%", size: 3, delay: "2.4s", duration: "15s" },
  { left: "72%", top: "22%", size: 2, delay: "1.1s", duration: "13s" },
  { left: "86%", top: "62%", size: 3, delay: "3s", duration: "16s" },
  { left: "92%", top: "38%", size: 2, delay: "0.2s", duration: "11s" },
  { left: "42%", top: "44%", size: 2, delay: "2.8s", duration: "17s" }
];

export function Particles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <span
          key={`${particle.left}-${particle.top}`}
          className="absolute rounded-full bg-gold/60 shadow-[0_0_18px_rgba(212,175,55,0.35)] motion-safe:animate-drift"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
            animationDuration: particle.duration
          }}
        />
      ))}
    </div>
  );
}
