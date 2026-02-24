import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { SiJavascript, SiMysql, SiHtml5, SiCss3, SiMongodb, SiFirebase, SiGit, SiVisualstudiocode, SiPostman, SiFigma } from 'react-icons/si';
import { FaJava, FaDatabase, FaCode, FaAndroid } from 'react-icons/fa';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState('All');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skillCategories = [
    {
      title: 'Programming',
      category: 'Programming',
      skills: [
        { name: 'Java', level: 85, icon: FaJava, color: '#f89820', desc: 'OOP, Spring Boot' },
        { name: 'JavaScript', level: 82, icon: SiJavascript, color: '#f7df1e', desc: 'ES6+, React, Node.js' },
        { name: 'SQL', level: 80, icon: SiMysql, color: '#4479a1', desc: 'Complex Queries, Optimization' }
      ]
    },
    {
      title: 'Web Technologies',
      category: 'Frontend',
      skills: [
        { name: 'HTML5', level: 85, icon: SiHtml5, color: '#e34f26', desc: 'Semantic HTML, Accessibility' },
        { name: 'CSS3', level: 83, icon: SiCss3, color: '#1572b6', desc: 'Flexbox, Grid, Animations' },
        { name: 'ES6+', level: 81, icon: SiJavascript, color: '#f7df1e', desc: 'Modern JavaScript' }
      ]
    },
    {
      title: 'Databases',
      category: 'Backend',
      skills: [
        { name: 'MySQL', level: 82, icon: SiMysql, color: '#4479a1', desc: 'Relational Database' },
        { name: 'MongoDB', level: 80, icon: SiMongodb, color: '#47a248', desc: 'NoSQL, Aggregation' },
        { name: 'Firebase', level: 78, icon: SiFirebase, color: '#ffca28', desc: 'Realtime Database' },
        { name: 'SQLite', level: 75, icon: FaDatabase, color: '#003b57', desc: 'Embedded Database' }
      ]
    },
    {
      title: 'Tools',
      category: 'Tools',
      skills: [
        { name: 'Git & GitHub', level: 84, icon: SiGit, color: '#f05032', desc: 'Version Control' },
        { name: 'VS Code', level: 85, icon: SiVisualstudiocode, color: '#007acc', desc: 'Code Editor' },
        { name: 'Postman', level: 80, icon: SiPostman, color: '#ff6c37', desc: 'API Testing' },
        { name: 'Figma', level: 76, icon: SiFigma, color: '#f24e1e', desc: 'UI/UX Design' },
        { name: 'Android Studio', level: 75, icon: FaAndroid, color: '#3ddc84', desc: 'Mobile Development' }
      ]
    }
  ];

  const filters = ['All', 'Programming', 'Frontend', 'Backend', 'Tools'];

  const filteredCategories = filter === 'All' 
    ? skillCategories 
    : skillCategories.filter(cat => cat.category === filter);

  return (
    <section id="skills" ref={ref} className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          Technical <span className="gradient-text">Skills</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center text-gray-600 dark:text-gray-400 mb-8"
        >
          My technical expertise and proficiency levels
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((f) => (
            <motion.button
              key={f}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === f
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md'
              }`}
            >
              {f}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {filteredCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -5, rotateX: 5, rotateY: 5 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-gray-100 dark:border-gray-800"
            >
              <h3 className="text-2xl font-bold mb-6 gradient-text">{category.title}</h3>
              {category.skills.map((skill, skillIdx) => (
                <div
                  key={skill.name}
                  className="mb-6 last:mb-0 relative"
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <skill.icon size={20} style={{ color: skill.color }} />
                      <span className="font-semibold text-gray-800 dark:text-gray-200">{skill.name}</span>
                    </div>
                    <span className="text-primary font-bold">{skill.level}%</span>
                  </div>
                  
                  {hoveredSkill === skill.name && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -top-12 left-0 bg-gray-900 dark:bg-gray-700 text-white px-3 py-2 rounded-lg text-sm shadow-lg z-10"
                    >
                      {skill.desc}
                      <div className="absolute bottom-0 left-4 transform translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900 dark:bg-gray-700"></div>
                    </motion.div>
                  )}

                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1.5, delay: idx * 0.1 + skillIdx * 0.1, ease: "easeOut" }}
                      className="h-full rounded-full relative overflow-hidden"
                      style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)` }}
                    >
                      <motion.div
                        animate={{ x: ['0%', '100%'] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      />
                    </motion.div>
                  </div>
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
