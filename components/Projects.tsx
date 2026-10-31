"use client";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
  title: "NexTask - AI-Powered Project Management System",
  description:
    "An AI-powered project management platform that automatically breaks projects into manageable tasks, assigns tasks to team members, and tracks project progress through an interactive Kanban board.",
  tech: ["React", "Python FastAPI", "MongoDB", "REST API", "Gemini AI"],
},
{
  title: "SmartExp – AI-Powered Expense Tracker",
  description:
    "Developed an AI-powered expense tracker with categorized expense management, analytics dashboards, and chatbot support. Built secure FastAPI APIs and interactive React.js dashboards with Chart.js.",
  tech: ["React.js", "FastAPI", "PostgreSQL", "Chart.js", "JWT"],
},
  ];

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <div className="max-w-6xl w-full text-center">

        {/* title animation */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-blue-400 mb-12"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              className="p-6 rounded-2xl bg-white/5 backdrop-blur-md 
              border border-white/10 hover:scale-105 
              hover:shadow-blue-500/20 transition duration-300 text-left"
            >

              {/* title */}
              <h3 className="text-2xl font-bold text-white mb-3">
                {project.title}
              </h3>

              {/* description */}
              <p className="text-gray-300 mb-4 leading-7">
                {project.description}
              </p>

              {/* tech stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full 
                    bg-blue-500/10 text-blue-300 border border-blue-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}