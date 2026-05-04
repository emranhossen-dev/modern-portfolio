"use client";
import { motion } from "framer-motion";

export default function Skills() {
  const techSkills = [
    { name: "React / Next.js", level: 90, color: "#61DAFB" },
    { name: "Node.js / Express", level: 85, color: "#E8FF47" },
    { name: "MongoDB", level: 80, color: "#47FFB2" },
    { name: "TypeScript", level: 75, color: "#3178C6" },
    { name: "Tailwind CSS", level: 95, color: "#06B6D4" },
  ];

  const coreStack = ["Redux", "Prisma", "JWT", "Socket.io", "AWS", "Docker", "Git", "Framer Motion"];

  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-[#0A0A0F]">
      <div className="max-w-7xl mx-auto">
        <div className="text-[#E8FF47] font-mono text-xs mb-4 uppercase tracking-widest text-center">02. Skills</div>
        <h2 className="text-4xl md:text-6xl font-display font-extrabold mb-16 text-center">Technical Arsenal</h2>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left: Progress Bars */}
          <div className="space-y-8">
            <h3 className="text-xs font-mono uppercase text-zinc-500 tracking-[0.3em] mb-8">Main Proficiency</h3>
            {techSkills.map((skill, i) => (
              <div key={i} className="group">
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-sm uppercase tracking-wider">{skill.name}</span>
                  <span className="text-zinc-500 font-mono text-xs">{skill.level}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full rounded-full" 
                    style={{ backgroundColor: skill.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Right: Tags */}
          <div>
            <h3 className="text-xs font-mono uppercase text-zinc-500 tracking-[0.3em] mb-8">Core Stack & Tools</h3>
            <div className="flex flex-wrap gap-3">
              {coreStack.map((item, i) => (
                <span key={i} className="px-5 py-3 bg-[#111118] border border-white/10 rounded-full text-sm font-medium hover:border-[#E8FF47] hover:text-[#E8FF47] transition-all cursor-default">
                  {item}
                </span>
              ))}
            </div>
            
            <div className="mt-12 p-8 border border-white/5 bg-gradient-to-br from-[#111118] to-transparent rounded-2xl">
              <h4 className="font-bold mb-2">Soft Skills</h4>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Problem Solving • Team Collaboration • Communication • Adaptability • Clean Code Principles
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}