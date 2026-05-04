"use client";
import { useState, useEffect } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-16 flex items-center justify-between px-6 md:px-12 ${isScrolled ? "bg-[#0A0A0F]/80 backdrop-blur-lg border-b border-white/10" : "bg-transparent"}`}>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#E8FF47] rounded-lg flex items-center justify-center font-mono font-bold text-black text-xs">
          &lt;/&gt;
        </div>
        <span className="font-display font-bold text-lg uppercase tracking-tight">
          Emran<span className="text-[#E8FF47]">Dev</span>
        </span>
      </div>
      
      <div className="hidden md:flex gap-2">
        {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="px-4 py-2 text-sm font-medium text-white/60 hover:text-[#E8FF47] transition-colors">
            {item}
          </a>
        ))}
      </div>

      <ThemeToggle />
    </nav>
  );
}