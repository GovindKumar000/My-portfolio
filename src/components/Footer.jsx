import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex items-center justify-center gap-2"
          >
            Made with <FiHeart className="text-red-500" /> by Govind Kumar
          </motion.p>
          <p className="text-gray-400 text-sm mt-2">© 2024 All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
