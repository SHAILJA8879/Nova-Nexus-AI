import React, { useMemo } from 'react';

const FloatingParticles: React.FC = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: Math.random() * 40 + 20,
      delay: Math.random() * -40,
      opacity: Math.random() * 0.5 + 0.2,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#0f172a]">
      {/* Intense Antigravity Nebula Glow Layers */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-indigo-500/20 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: '12s' }} />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-500/15 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: '18s' }} />
      <div className="absolute top-[30%] right-[10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '22s' }} />
      <div className="absolute bottom-[20%] left-[20%] w-[35%] h-[35%] bg-indigo-600/10 rounded-full blur-[110px] animate-pulse" style={{ animationDuration: '28s' }} />

      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute bg-white rounded-full transition-opacity duration-1000"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            top: `${p.top}%`,
            left: `${p.left}%`,
            opacity: p.opacity,
            animation: `float-antigravity ${p.duration}s infinite ease-in-out`,
            animationDelay: `${p.delay}s`,
            boxShadow: `0 0 ${p.size * 3}px #fff, 0 0 ${p.size * 6}px rgba(255, 255, 255, 0.6), 0 0 ${p.size * 10}px rgba(99, 102, 241, 0.3)`,
          }}
        />
      ))}
      <style>{`
        @keyframes float-antigravity {
          0% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(60px, -80px) scale(1.3);
          }
          66% {
            transform: translate(-40px, 50px) scale(0.8);
          }
          100% {
            transform: translate(0, 0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default FloatingParticles;
