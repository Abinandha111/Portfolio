"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6">

  <div className="absolute w-[500px] h-[500px] bg-blue-500/10 blur-3xl rounded-full animate-pulse"></div>

  <motion.div
  initial={{ opacity: 0, y: 60, scale: 0.95 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  className="z-10 text-center space-y-5"
>

    {/* PHOTO FIRST */}
    <div className="flex justify-center">
      <img
        src="/profile.jpeg"
        alt="profile"
        className="w-40 h-40 md:w-52 md:h-52 rounded-full object-cover border-4 border-blue-500 shadow-lg hover:scale-105 transition"
      />
    </div>

    {/* NAME */}
    <h1 className="text-5xl md:text-6xl font-bold">
      Hi, I'm <span className="text-blue-400">Abinandha</span>
    </h1>

    <h2 className="text-xl md:text-2xl text-gray-400">
      Full Stack Developer
    </h2>

    <p className="text-gray-300 max-w-xl mx-auto">
      I build modern scalable web applications using React, Next.js, Node.js and MongoDB.
    </p>

    {/* BUTTONS */}
    <div className="flex gap-4 justify-center mt-6">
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