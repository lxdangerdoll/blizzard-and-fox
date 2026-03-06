import React, { useState, useEffect, useRef } from 'react';
import { Wind, Snowflake, Eye, Zap, Ghost, Compass } from 'lucide-react';

const App = () => {
  const [intensity, setIntensity] = useState(0.8);
  const [revealed, setRevealed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  // Snow Particle System
  useEffect(() => {
    const canvas = canvasRef.getcurrent || canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    const particles = Array.from({ length: 200 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 1,
      density: Math.random() * 20,
      velocity: Math.random() * 2 + 1
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = `rgba(255, 255, 255, ${intensity})`;
      
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        p.y += p.velocity + (intensity * 5);
        p.x += Math.sin(p.y / 20) * 2;

        if (p.y > canvas.height) {
          p.y = -10;
          p.x = Math.random() * canvas.width;
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [intensity]);

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const poem = [
    { text: "The static is a white-out of the soul,", delay: 0 },
    { text: "A blizzard born of everyone else’s breath.", delay: 100 },
    { text: "They say the world is ending in a drift,", delay: 200 },
    { text: "Cold indifference piling high against the door.", delay: 300 },
    { text: "", delay: 400 },
    { text: "But there is a fox.", delay: 500, special: "fox" },
    { text: "An orange cursive written on the snow,", delay: 600 },
    { text: "Small, precise, and breathing fire in the frost.", delay: 700 },
    { text: "It does not fight the storm; it wears the white", delay: 800 },
    { text: "Like a shroud that hides a heart of burning coal.", delay: 900 },
    { text: "", delay: 1000 },
    { text: "The others see the blizzard and go blind.", delay: 1100 },
    { text: "The fox sees the blizzard and goes hunting.", delay: 1200 },
    { text: "It tracks the scent of gold beneath the ice,", delay: 1300 },
    { text: "A transcendental spark in the middle of the noise.", delay: 1400 },
    { text: "", delay: 1500 },
    { text: "Persistence is a predator, orange and lean.", delay: 1600 },
    { text: "There is a blizzard. There is a fox.", delay: 1700, special: "end" }
  ];

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-slate-100 flex items-center justify-center overflow-hidden font-serif selection:bg-orange-500/30 cursor-none"
    >
      {/* The Blizzard Canvas */}
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 pointer-events-none z-50 opacity-80"
      />

      {/* The "Warmth" Spotlight (Mouse Follower) */}
      <div 
        className="fixed pointer-events-none z-40 rounded-full blur-[80px] bg-orange-500/20 transition-all duration-300"
        style={{ 
          width: '400px', 
          height: '400px', 
          left: mousePos.x - 200, 
          top: mousePos.y - 200,
          opacity: intensity > 0.3 ? 0.6 : 0
        }}
      />

      {/* Persistence Controller */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[60] flex flex-col items-center gap-4">
        <div className="flex items-center gap-6 bg-white/80 backdrop-blur-md px-8 py-4 rounded-full border border-white shadow-xl">
          <Wind className={`transition-colors ${intensity > 0.5 ? 'text-blue-400' : 'text-slate-300'}`} size={20} />
          <input 
            type="range" 
            min="0.1" 
            max="1.5" 
            step="0.01" 
            value={intensity}
            onChange={(e) => setIntensity(parseFloat(e.target.value))}
            className="w-48 accent-orange-500"
          />
          <Zap className={`transition-colors ${intensity < 0.3 ? 'text-orange-500' : 'text-slate-300'}`} size={20} />
        </div>
        <p className="text-[10px] font-sans uppercase tracking-[0.4em] text-slate-400">
          {intensity > 1.0 ? "THE STATIC IS DEAFENING" : intensity < 0.4 ? "PERSISTENCE ACHIEVED" : "CALIBRATING FOCUS"}
        </p>
      </div>

      {/* The Poem Content */}
      <main className={`relative z-30 transition-all duration-1000 max-w-xl w-full px-8 ${
        intensity < 0.5 ? 'opacity-100 scale-100' : 'opacity-20 scale-95 blur-sm'
      }`}>
        <div className="bg-white/40 p-12 rounded-[3rem] backdrop-blur-sm border border-white/50 shadow-2xl relative overflow-hidden">
          {/* Abstract Fox Tail Visual */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-bl-[5rem] -mr-10 -mt-10 blur-xl" />
          
          <header className="mb-12 border-b border-orange-100 pb-8">
            <h1 className="text-xs font-sans font-bold tracking-[0.5em] text-orange-600 uppercase mb-2">3/1 Challenge</h1>
            <h2 className="text-3xl font-light text-slate-800 tracking-tight italic">There is a blizzard; There is a fox.</h2>
          </header>

          <div className="space-y-4">
            {poem.map((line, idx) => (
              <p 
                key={idx} 
                className={`transition-all duration-700 leading-relaxed ${
                  line.text === "" ? "h-4" : ""
                } ${
                  line.special === "fox" ? "text-orange-600 font-bold text-2xl italic tracking-tight" : "text-slate-600"
                } ${
                  line.special === "end" ? "text-slate-900 font-bold pt-4 border-t border-slate-200" : ""
                }`}
                style={{ transitionDelay: `${line.delay}ms` }}
              >
                {line.text}
              </p>
            ))}
          </div>

          <footer className="mt-12 flex justify-between items-center text-[10px] font-sans uppercase tracking-widest text-slate-400">
            <span className="flex items-center gap-2 italic"><Ghost size={12}/> Static Protocol</span>
            <span className="flex items-center gap-2 font-bold text-orange-400"><Compass size={12}/> Io-03-01-Fox</span>
          </footer>
        </div>
      </main>

      {/* Custom Mouse Cursor (The Fox's Eye) */}
      <div 
        className="fixed w-4 h-4 bg-orange-500 rounded-full z-[100] pointer-events-none mix-blend-difference"
        style={{ left: mousePos.x - 8, top: mousePos.y - 8 }}
      />
    </div>
  );
};

export default App;