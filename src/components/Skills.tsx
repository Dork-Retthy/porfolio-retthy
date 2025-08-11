import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Core Tech',
      icon: '💻',
      skills: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
        { name: 'JavaScript (ES6+)', level: 88 },
        { name: 'TypeScript', level: 85 }
      ]
    },
    {
      title: 'Frameworks',
      icon: '⚛️',
      skills: [
        { name: 'Vue.js', level: 92 },
        { name: 'React', level: 85 },
        // { name: 'Angular', level: 75 },
        // { name: 'Next.js', level: 80 }
      ]
    },
    {
      title: 'Styling',
      icon: '🎨',
      skills: [
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Bootstrap', level: 88 },
        { name: 'Sass/SCSS', level: 85 },
        { name: 'Styled Components', level: 82 }
      ]
    },
    {
      title: 'Tools & Others',
      icon: '🛠️',
      skills: [
        { name: 'Git', level: 90 },
        { name: 'Figma', level: 85 },
        { name: 'Webpack/Vite', level: 80 },
        { name: 'Accessibility (a11y)', level: 88 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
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
              Hard Skills
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My toolbox is packed with the latest front-end tech to bring your vision to life 🔥
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-center mb-6">
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="text-xl font-bold text-gray-800">{category.title}</h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="text-sm font-semibold text-electric-blue">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: (categoryIndex * 0.1) + (skillIndex * 0.1) }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-electric-blue to-vibrant-purple h-2 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-hot-pink to-energetic-orange rounded-full text-white font-semibold">
            <span className="mr-2">⚡</span>
            Superpowers: Accessibility (a11y), performance optimization, and creating Gen Z-approved animations
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;