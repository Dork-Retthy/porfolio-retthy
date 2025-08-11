import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Code } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="mb-8">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-electric-blue to-vibrant-purple bg-clip-text text-transparent mb-4">
              MyPortfolio
            </h3>
            <p className="text-gray-400 max-w-md mx-auto">
              Creating pixel-perfect, Gen Z-approved web experiences that make users go whoa! 🌈
            </p>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between">
              <div className="flex items-center text-gray-400 mb-4 sm:mb-0">
                <span>Made with</span>
                <Heart className="w-4 h-4 mx-2 text-hot-pink" />
                <span>and</span>
                <Code className="w-4 h-4 mx-2 text-electric-blue" />
                <span>by [Retthy]</span>
              </div>
              
              <div className="text-gray-400 text-sm">
                © 2025 MyPortfolio. All rights reserved.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;