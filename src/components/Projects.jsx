import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FiGithub, FiExternalLink, FiX } from 'react-icons/fi';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState(null);
  const [flippedCard, setFlippedCard] = useState(null);

  const projects = [
    {
      title: 'Job Portal Web Application',
      shortDesc: 'Full-stack job portal platform',
      description: 'A comprehensive job portal with role-based authentication and real-time tracking',
      features: ['Role-based authentication', 'Dynamic job listings', 'Real-time application tracking', 'Resume upload & parsing', 'Email notifications'],
      tech: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT', 'Socket.io'],
      gradient: 'from-blue-500 to-cyan-500',
      github: '#',
      demo: '#'
    },
    {
      title: 'Food Delivery Web App',
      shortDesc: 'MERN stack delivery platform',
      description: 'Full-stack MERN application with payment integration',
      features: ['User authentication', 'Cart & order management', 'Stripe payment integration', 'Real-time order tracking', 'Admin dashboard'],
      tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Stripe', 'Redux'],
      gradient: 'from-orange-500 to-red-500',
      github: '#',
      demo: '#'
    },
    {
      title: 'Library Management System',
      shortDesc: 'Java desktop application',
      description: 'Desktop application for managing library operations',
      features: ['Java GUI application', 'MySQL database', 'Inventory & transaction management', 'Member management', 'Fine calculation'],
      tech: ['Java', 'Swing', 'MySQL', 'JDBC', 'MVC Pattern'],
      gradient: 'from-purple-500 to-pink-500',
      github: '#',
      demo: '#'
    }
  ];

  return (
    <section id="projects" ref={ref} className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center text-gray-600 dark:text-gray-400 mb-12"
        >
          Showcasing my best work and technical capabilities
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="perspective-1000"
            >
              <motion.div
                animate={{ rotateY: flippedCard === idx ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                className="relative preserve-3d cursor-pointer"
                style={{ transformStyle: 'preserve-3d' }}
                onHoverStart={() => setFlippedCard(idx)}
                onHoverEnd={() => setFlippedCard(null)}
              >
                {/* Front */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="backface-hidden bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all"
                >
                  <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden group`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
                    <h3 className="text-2xl font-bold text-white text-center px-4 relative z-10">{project.title}</h3>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{project.shortDesc}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.slice(0, 3).map((tech, i) => (
                        <motion.span
                          key={i}
                          whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' }}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedProject(project)}
                      className="w-full px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-medium"
                    >
                      View Details
                    </motion.button>
                  </div>
                </motion.div>

                {/* Back */}
                <div
                  className="absolute inset-0 backface-hidden bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 text-white"
                  style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
                >
                  <h4 className="font-bold text-xl mb-4">Quick Info</h4>
                  <ul className="space-y-2 mb-4 text-sm">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-3 mt-auto">
                    <motion.a
                      whileHover={{ scale: 1.1, x: -5 }}
                      href={project.github}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <FiGithub /> Code
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1, x: 5 }}
                      href={project.demo}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary hover:bg-primary/80 rounded-lg transition-colors"
                    >
                      <FiExternalLink /> Demo
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
            >
              <div className={`h-40 bg-gradient-to-br ${selectedProject.gradient} rounded-t-3xl flex items-center justify-center relative`}>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full"
                >
                  <FiX size={24} className="text-white" />
                </motion.button>
                <h3 className="text-3xl font-bold text-white text-center px-4">{selectedProject.title}</h3>
              </div>

              <div className="p-8">
                <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">{selectedProject.description}</p>

                <h4 className="font-bold text-xl mb-3 gradient-text">Key Features</h4>
                <ul className="grid md:grid-cols-2 gap-3 mb-6">
                  {selectedProject.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                    >
                      <span className="text-primary font-bold">✓</span>
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <h4 className="font-bold text-xl mb-3 gradient-text">Tech Stack</h4>
                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedProject.tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)' }}
                      className="px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 text-primary dark:text-secondary rounded-full font-medium border border-primary/20"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.a
                    whileHover={{ scale: 1.05, x: -5 }}
                    whileTap={{ scale: 0.95 }}
                    href={selectedProject.github}
                    className="flex-1 px-6 py-4 bg-gray-900 dark:bg-gray-700 text-white rounded-xl font-medium flex items-center justify-center gap-2 shadow-lg"
                  >
                    <FiGithub size={20} /> View Code
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    href={selectedProject.demo}
                    className="flex-1 px-6 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-medium flex items-center justify-center gap-2 shadow-lg"
                  >
                    <FiExternalLink size={20} /> Live Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
