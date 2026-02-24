import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiX, FiInstagram } from 'react-icons/fi';

const Hero = () => {
  const [showImageModal, setShowImageModal] = useState(false);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-blue-900/20 pt-16">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div variants={item} className="mb-6 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-2xl opacity-50 animate-pulse"></div>
          <motion.img 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowImageModal(true)}
            src="./image/WhatsApp Image 2026-02-24 at 13.26.45.jpeg" 
            alt="Govind Kumar" 
            className="relative w-40 h-40 md:w-48 md:h-48 rounded-full object-contain mx-auto border-4 border-primary shadow-2xl cursor-pointer bg-white dark:bg-gray-800 p-2"
          />
        </motion.div>

        <motion.div variants={item} className="mb-4">
          <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
            Welcome to my portfolio
          </span>
        </motion.div>

        <motion.h1 variants={item} className="text-5xl md:text-7xl font-bold mb-4">
          Hi, I'm <span className="gradient-text">Govind Kumar</span>
        </motion.h1>

        <motion.h2 variants={item} className="text-2xl md:text-4xl text-gray-700 dark:text-gray-300 mb-6">
          Full Stack Developer
        </motion.h2>

        <motion.p variants={item} className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
          Computer Science Student passionate about building modern web applications.
          Experienced in MERN stack, Java, and database technologies.
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap justify-center gap-4 mb-8">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-medium shadow-lg"
          >
            Get In Touch
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="./resume/Govind_Full.pdf"
            download="Govind_Kumar_CV.pdf"
            className="px-8 py-3 border-2 border-primary text-primary rounded-full font-medium flex items-center gap-2"
          >
            <FiDownload /> Download CV
          </motion.a>
        </motion.div>

        <motion.div variants={item} className="flex justify-center gap-6">
          {[
            { icon: FiGithub, href: 'https://github.com/GovindKumar000' },
            { icon: FiLinkedin, href: 'https://www.linkedin.com/in/govind-kumar-641617290/' },
            { icon: FiInstagram, href: 'https://www.instagram.com/govindknjha?igsh=MWhycDA4aWo1MG9zaQ==' },
            { icon: FiMail, href: '#contact' }
          ].map((social, idx) => (
            <motion.a
              key={idx}
              whileHover={{ scale: 1.2, rotate: 5 }}
              href={social.href}
              className="relative p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-2xl transition-shadow group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-md opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
              <social.icon size={24} className="relative text-gray-700 dark:text-gray-300 group-hover:text-primary transition-colors" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {showImageModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowImageModal(false)}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-4 right-4 p-3 bg-white dark:bg-gray-800 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 z-10"
            >
              <FiX size={28} className="text-gray-900 dark:text-white" />
            </button>
            <motion.img
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              src="./image/WhatsApp Image 2026-02-24 at 13.26.45.jpeg"
              alt="Govind Kumar Full"
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
