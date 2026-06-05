"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-2xl text-center p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md"
      >
        <h2 className="text-4xl font-bold text-blue-400 mb-6">
          Contact Me
        </h2>

        <p className="text-gray-300 mb-6">
          Feel free to reach out for opportunities, collaborations, or project discussions.
        </p>

        <div className="space-y-4 text-gray-200">

          <p>
            📧{" "}
            <a
              href="mailto:abinandhanandhu@gmail.com"
              className="text-blue-400 hover:underline"
            >
              abinandhanandhu@gmail.com
            </a>
          </p>

          <p>
            📱 <span className="text-gray-300">+91 9072286285</span>
          </p>

          <p>
            💻{" "}
            <a
              href="https://github.com/Abinandha111"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              GitHub Profile
            </a>
          </p>

        </div>
      </motion.div>
    </section>
  );
}