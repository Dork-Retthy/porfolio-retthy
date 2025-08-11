import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Heart, Palette } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-electric-blue to-vibrant-purple bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              Hello, everyone, my name is <span className="font-semibold text-electric-blue">[Retthy Dork]</span>. I'm a student who studies at Passerellesnumeriques Cambodia(PNC). In my school, I have learned soft skills and hard skills. My soft skills are Communication, Problem-solving, Solidarity, Responsibility, teamwork, leadership, and Respect, too.
              I'm a front-end wizard passionate about turning ideas into pixel-perfect, interactive experiences. I specialize in building responsive, accessible websites that feel fresh and intuitive, with a focus on Gen Z's love for bold visuals and seamless functionality.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              From my roots in <span className="font-semibold text-vibrant-purple">[Phnom Penh/Cambodia]</span> to countless hours coding and designing, I'm all about blending creativity with tech to deliver fire user experiences. 
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              <span className="font-semibold text-hot-pink">Fun fact:</span> when I'm not coding, you'll find me vibing to lo-fi beats or creating digital art on Procreate! 🎨
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            <div className="text-center p-6 bg-gradient-to-br from-electric-blue/10 to-electric-blue/5 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-r from-electric-blue to-vibrant-purple rounded-full flex items-center justify-center mx-auto mb-4">
                <Code2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Clean Code</h3>
              <p className="text-sm text-gray-600">Writing scalable, maintainable code that stands the test of time.</p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-vibrant-purple/10 to-vibrant-purple/5 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-r from-vibrant-purple to-hot-pink rounded-full flex items-center justify-center mx-auto mb-4">
                <Palette className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Creative Design</h3>
              <p className="text-sm text-gray-600">Crafting visually stunning interfaces that captivate users.</p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-hot-pink/10 to-hot-pink/5 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-r from-hot-pink to-energetic-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">User-Focused</h3>
              <p className="text-sm text-gray-600">Putting user experience at the heart of every project.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;