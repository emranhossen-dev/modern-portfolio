export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Background elements */}
      <div className="hero-grid absolute inset-0 pointer-events-none opacity-50" />
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-[#E8FF47]/10 rounded-full blur-[100px] animate-orb-1" />
      <div className="absolute bottom-1/4 -left-20 w-64 h-64 bg-[#47FFB2]/10 rounded-full blur-[100px] animate-orb-2" />

      <div className="relative z-10 text-center max-w-5xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E8FF47]/30 bg-[#E8FF47]/10 text-[#E8FF47] font-mono text-xs mb-8">
          <span className="w-2 h-2 bg-[#E8FF47] rounded-full animate-pulse" />
          MERN STACK EXPERT
        </div>

        <h1 className="font-display font-extrabold text-6xl md:text-9xl leading-[0.9] tracking-tighter mb-6">
          <span className="text-white">EMRAN</span><br />
          <span className="bg-gradient-to-r from-[#E8FF47] via-[#47FFB2] to-[#E8FF47] bg-clip-text text-transparent">HOSSEN</span>
        </h1>

        <div className="flex items-center justify-center gap-4 mb-8 text-white/40">
          <div className="h-px w-10 bg-white/10" />
          <p className="font-mono text-xs tracking-[0.4em] uppercase">Full Stack Developer</p>
          <div className="h-px w-10 bg-white/10" />
        </div>

        <p className="text-white/60 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed font-body">
          Building scalable web applications with <span className="text-white">MongoDB</span>, 
          <span className="text-white font-bold"> Express</span>, <span className="text-white">React</span>, 
          and <span className="text-white">Node.js</span>.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a href="#projects" className="px-8 py-4 bg-[#E8FF47] text-black font-bold rounded-xl hover:scale-105 transition-transform shadow-[0_10px_30px_rgba(232,255,71,0.2)]">
            View My Work →
          </a>
          <a href="#" className="px-8 py-4 border border-white/10 rounded-xl font-bold hover:bg-white/5 transition-all">
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}