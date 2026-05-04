"use client";
import { motion } from "framer-motion";

export default function About() {
  const stats = [
    { label: "Years Experience", value: "2+", icon: "📅" },
    { label: "Projects Built", value: "20+", icon: "⚡" },
    { label: "Cups of Coffee", value: "∞", icon: "☕" },
    { label: "Location", value: "Dhaka, BD", icon: "📍" },
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-[#0A0A0F] relative overflow-hidden">
      <motion.div 
        // This is where 'motion' is used!
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center"
      >
        
        {/* Left: Code Badge Visual */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#E8FF47] to-[#47FFB2] rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-[#111118] border border-white/10 p-8 rounded-2xl font-mono text-sm leading-relaxed shadow-2xl">
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
            </div>
            <div className="text-zinc-500">const developer = {"{"}</div>
            <div className="pl-6">
              <span className="text-zinc-500">name:</span> <span className="text-[#E8FF47]">&quot;Emran Hossen&quot;</span>,
            </div>
            <div className="pl-6">
              <span className="text-zinc-500">role:</span> <span className="text-[#E8FF47]">&quot;MERN Stack Engineer&quot;</span>,
            </div>
            <div className="text-zinc-500">{"}"}</div>
          </div>
        </div>

        {/* Right: Text Content */}
        <div>
          <div className="text-[#E8FF47] font-mono text-xs mb-4 uppercase tracking-widest">01. About Me</div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6 leading-tight">
            Turning Complex Problems into <span className="text-zinc-500 italic">Elegant Solutions.</span>
          </h2>
          <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
            Hi! I&apos;m Emran, a MERN stack developer with <strong>2+ years of experience</strong>. 
            I believe that great engineering isn&apos;t just about making things work, but about making them efficient and maintainable. 
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                className="p-4 bg-white/5 border border-white/10 rounded-xl hover:border-[#E8FF47]/30 transition-colors"
              >
                <div className="text-xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-bold font-display">{stat.value}</div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}