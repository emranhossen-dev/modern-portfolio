"use client"
import { motion } from "framer-motion"
import { Github, Linkedin, Twitter } from "lucide-react"

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-blue-500 font-medium mb-4">Hi, my name is</h2>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Emran Hossen<span className="text-blue-500">.</span>
        </h1>
        <h3 className="text-3xl md:text-5xl font-semibold text-zinc-700 dark:text-zinc-300 mb-6">
          Full Stack MERN Developer
        </h3>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
          I specialize in building scalable web applications using the **MERN stack** (MongoDB, Express, React, Node.js) and **Next.js**.
        </p>
        
        <div className="flex flex-wrap gap-4 items-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition-all">
            View Projects
          </button>
          <button className="border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 px-8 py-3 rounded-full font-medium transition-all">
            Resume
          </button>
          
          <div className="flex gap-4 ml-4">
            <Github className="w-6 h-6 cursor-pointer hover:text-blue-500 transition-colors" />
            <Linkedin className="w-6 h-6 cursor-pointer hover:text-blue-500 transition-colors" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}