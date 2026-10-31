"use client";
import { motion } from "framer-motion";
export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6"
    >

         <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl text-center p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10"
      >
      
        <h2 className="text-4xl font-bold text-blue-400 mb-6">
          About Me
        </h2>

        <p className="text-gray-300 leading-8">
         I am Abinandha, a Computer Science graduate passionate about
          building AI-powered full-stack applications like NexTask and
          SmartExp using React, FastAPI, and modern technologies.
          <br /><br />
          I enjoy creating clean UI, solving problems, and continuously
          learning new technologies to improve my skills.
        </p>

         </motion.div>

      
    </section>
  );
}