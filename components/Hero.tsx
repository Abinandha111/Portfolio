"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen pt-24 flex items-center justify-center text-center relative overflow-hidden">

      <div className="absolute w-[500px] h-[500px] bg-blue-500/20 blur-3xl rounded-full animate-pulse"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 px-4"
      >

        <h1 className="text-5xl md:text-6xl font-bold">
          Hi, I'm <span className="text-blue-400">Abinandha</span>
        </h1>

        <h2 className="text-xl md:text-2xl text-gray-400 mt-4">
          Full Stack Developer
        </h2>

        <p className="text-gray-300 max-w-xl mx-auto mt-6">
          I build modern scalable web applications using React, Next.js, Node.js and MongoDB.
        </p>

        <div className="mt-8 flex gap-4 justify-center">

          <a href="#projects">
            <button className="px-6 py-3 bg-blue-500 rounded-xl hover:scale-105 transition">
              View Projects
            </button>
          </a>

          <a href="#contact">
            <button className="px-6 py-3 border border-white/20 rounded-xl hover:scale-105 transition">
              Contact Me
            </button>
          </a>

        </div>

      </motion.div>
    </section>
  );
}