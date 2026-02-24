import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck, FiCopy } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import confetti from 'canvas-confetti';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitted(true);
        
        // Celebration effect
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981'];

        (function frame() {
          const timeLeft = animationEnd - Date.now();
          if (timeLeft <= 0) return;

          const particleCount = 2;
          confetti({
            particleCount,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
          });
          confetti({
            particleCount,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors
          });

          requestAnimationFrame(frame);
        })();

        setTimeout(() => {
          setFormData({ name: '', email: '', message: '' });
          setSubmitted(false);
        }, 3000);
      }, 1500);
    } else {
      setErrors(newErrors);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('govindsportsofficial@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const contactInfo = [
    { icon: FiMail, text: 'govindsportsofficial@gmail.com', label: 'Email', action: copyEmail },
    { icon: FiPhone, text: '+91 7091276472', label: 'Phone', href: 'tel:+917091276472' },
    { icon: FiMapPin, text: 'India', label: 'Location' }
  ];

  return (
    <section id="contact" ref={ref} className="py-20 bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-gray-900 dark:via-blue-900/10 dark:to-purple-900/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-4xl font-bold text-center mb-4"
        >
          Get In <span className="gradient-text">Touch</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center text-gray-600 dark:text-gray-400 mb-12"
        >
          Let's connect and discuss opportunities
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold mb-6 gradient-text">Let's talk about everything!</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Feel free to reach out for collaborations, opportunities, or just a friendly chat.
            </p>

            <div className="space-y-4">
              {contactInfo.map((info, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 10, scale: 1.02 }}
                  onClick={info.action}
                  className={`flex items-center gap-4 p-5 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700 ${info.action ? 'cursor-pointer group' : ''}`}
                >
                  <div className="p-3 bg-gradient-to-r from-primary to-secondary rounded-full shadow-lg">
                    <info.icon className="text-white" size={22} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 dark:text-gray-400">{info.label}</p>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">{info.text}</p>
                  </div>
                  {info.action && (
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors"
                    >
                      {copied ? <FiCheck className="text-green-500" /> : <FiCopy className="text-primary" />}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.a
              href="https://wa.me/917091276472"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 flex items-center justify-center gap-2 px-6 py-4 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium shadow-lg transition-colors"
            >
              <FaWhatsapp size={24} /> Chat on WhatsApp
            </motion.a>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="space-y-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700"
          >
            <div className="relative">
              <motion.label
                animate={{
                  top: focusedField === 'name' || formData.name ? '-10px' : '16px',
                  fontSize: focusedField === 'name' || formData.name ? '12px' : '16px',
                  color: focusedField === 'name' ? '#3b82f6' : '#9ca3af'
                }}
                className="absolute left-4 bg-white dark:bg-gray-800 px-2 pointer-events-none transition-all"
              >
                Your Name
              </motion.label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField('')}
                className={`w-full px-4 py-4 rounded-xl bg-transparent border-2 ${
                  errors.name ? 'border-red-500 animate-shake' : 'border-gray-300 dark:border-gray-600'
                } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all`}
              />
              {errors.name && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-sm mt-1">{errors.name}</motion.p>}
            </div>

            <div className="relative">
              <motion.label
                animate={{
                  top: focusedField === 'email' || formData.email ? '-10px' : '16px',
                  fontSize: focusedField === 'email' || formData.email ? '12px' : '16px',
                  color: focusedField === 'email' ? '#3b82f6' : '#9ca3af'
                }}
                className="absolute left-4 bg-white dark:bg-gray-800 px-2 pointer-events-none transition-all"
              >
                Your Email
              </motion.label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField('')}
                className={`w-full px-4 py-4 rounded-xl bg-transparent border-2 ${
                  errors.email ? 'border-red-500 animate-shake' : 'border-gray-300 dark:border-gray-600'
                } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all`}
              />
              {errors.email && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-sm mt-1">{errors.email}</motion.p>}
            </div>

            <div className="relative">
              <motion.label
                animate={{
                  top: focusedField === 'message' || formData.message ? '-10px' : '16px',
                  fontSize: focusedField === 'message' || formData.message ? '12px' : '16px',
                  color: focusedField === 'message' ? '#3b82f6' : '#9ca3af'
                }}
                className="absolute left-4 bg-white dark:bg-gray-800 px-2 pointer-events-none transition-all"
              >
                Your Message
              </motion.label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField('')}
                rows="5"
                className={`w-full px-4 py-4 pt-6 rounded-xl bg-transparent border-2 ${
                  errors.message ? 'border-red-500 animate-shake' : 'border-gray-300 dark:border-gray-600'
                } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none`}
              />
              <p className="text-xs text-gray-500 mt-1">{formData.message.length} / 500 characters</p>
              {errors.message && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-sm mt-1">{errors.message}</motion.p>}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting || submitted}
              className="w-full px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-medium flex items-center justify-center gap-2 shadow-lg disabled:opacity-70 relative overflow-hidden group"
            >
              {isSubmitting ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-6 h-6 border-3 border-white border-t-transparent rounded-full"
                />
              ) : submitted ? (
                <><FiCheck /> Message Sent!</>
              ) : (
                <><FiSend /> Send Message</>
              )}
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform"></div>
            </motion.button>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center p-4 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 text-green-700 dark:text-green-400 rounded-xl border-2 border-green-500"
              >
                ✓ Thank you! Your message has been sent successfully.
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
