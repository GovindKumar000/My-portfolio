import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { FiAward, FiCode, FiTrendingUp, FiUsers } from 'react-icons/fi';

const AnimatedCounter = ({ value, duration = 2 }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration });
      return controls.stop;
    }
  }, [isInView, count, value, duration]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const achievements = [
    {
      icon: FiAward,
      title: 'Smart India Hackathon',
      description: 'Participated in national-level hackathon',
      color: 'text-yellow-500',
      gradient: 'from-yellow-400 to-orange-500',
      year: '2024'
    },
    {
      icon: FiCode,
      title: 'CodeChef Competitions',
      description: 'Active competitive programmer',
      color: 'text-blue-500',
      gradient: 'from-blue-400 to-cyan-500',
      year: '2023-24'
    },
    {
      icon: FiTrendingUp,
      title: 'Google Arcade Premium',
      description: 'Level 2024 Achievement',
      color: 'text-green-500',
      gradient: 'from-green-400 to-emerald-500',
      year: '2024'
    },
    {
      icon: FiUsers,
      title: 'Leadership',
      description: 'Class Coordinator & District Cricket Player',
      color: 'text-purple-500',
      gradient: 'from-purple-400 to-pink-500',
      year: '2023-24'
    }
  ];

  const stats = [
    { label: 'Projects Completed', value: 15, suffix: '+' },
    { label: 'Technologies', value: 12, suffix: '+' },
    { label: 'Certifications', value: 5, suffix: '+' },
    { label: 'CGPA', value: 7.8, suffix: '' }
  ];

  return (
    <section id="achievements" ref={ref} className="py-20 bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 dark:from-gray-800 dark:via-purple-900/10 dark:to-pink-900/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          Achievements & <span className="gradient-text">Recognition</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center text-gray-600 dark:text-gray-400 mb-12"
        >
          Milestones and accomplishments throughout my journey
        </motion.p>

        {/* Stats Counter */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl p-6 rounded-2xl shadow-xl text-center border border-gray-200 dark:border-gray-700"
            >
              <div className="text-4xl font-bold gradient-text mb-2">
                <AnimatedCounter value={stat.value} />
                {stat.suffix}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-purple-500 to-secondary hidden md:block"></div>
          
          <div className="space-y-12">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className={`flex items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="flex-1 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border-2 border-transparent hover:border-primary/30 group"
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                      className={`p-4 bg-gradient-to-br ${achievement.gradient} rounded-xl shadow-lg`}
                    >
                      <achievement.icon size={32} className="text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-xl text-gray-800 dark:text-gray-200">{achievement.title}</h3>
                        <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">{achievement.year}</span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">{achievement.description}</p>
                    </div>
                  </div>
                </motion.div>

                <div className="hidden md:block w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full border-4 border-white dark:border-gray-900 shadow-lg z-10"></div>
                
                <div className="flex-1 hidden md:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
