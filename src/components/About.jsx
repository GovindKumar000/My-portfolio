import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiBookOpen, FiBriefcase } from 'react-icons/fi';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const education = [
    { degree: 'B.Tech in Computer Science Engineering', score: 'CGPA 7.8', icon: FiBookOpen },
    { degree: 'Diploma in Mechanical Engineering', score: '81%', icon: FiBookOpen }
  ];

  const internship = {
    title: 'Web Development Intern',
    duration: 'April 2024 – August 2024',
    description: 'Worked on multiple web applications'
  };

  return (
    <section id="about" ref={ref} className="py-20 bg-gradient-to-br from-white via-purple-50 to-blue-50 dark:from-gray-900 dark:via-purple-900/10 dark:to-blue-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-center mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            My educational background and professional experience
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border-2 border-primary/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-r from-primary to-secondary rounded-full">
                  <FiBookOpen className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold gradient-text">Education</h3>
              </div>
              {education.map((edu, idx) => (
                <div key={idx} className="mb-6 last:mb-0 p-4 bg-white/50 dark:bg-gray-900/50 rounded-xl">
                  <h4 className="font-bold text-lg text-gray-800 dark:text-gray-200">{edu.degree}</h4>
                  <p className="text-primary font-semibold text-lg">{edu.score}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-800 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border-2 border-secondary/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-r from-secondary to-pink-500 rounded-full">
                  <FiBriefcase className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold gradient-text">Internship</h3>
              </div>
              <div className="p-4 bg-white/50 dark:bg-gray-900/50 rounded-xl">
                <h4 className="font-bold text-lg text-gray-800 dark:text-gray-200">{internship.title}</h4>
                <p className="text-secondary font-semibold mb-2">{internship.duration}</p>
                <p className="text-gray-600 dark:text-gray-400">{internship.description}</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
