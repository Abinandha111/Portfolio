"use client";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "Career Hub (Job Portal)",
      description:
        "A full-stack job portal where recruiters can post jobs, manage applicants, and users can apply for jobs.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
    },
    {
      title: "To-Do App",
      description:
        "A simple task management app to add, update, and delete daily tasks efficiently.",
      tech: ["React", "JavaScript", "CSS"],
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