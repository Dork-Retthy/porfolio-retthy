import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Star } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Bakery',
      description: 'This project is designed to show items related to the bakery, or information on each page.',
      image: 'https://images.ctfassets.net/rric2f17v78a/34zHlAZZTz5BcHOjjGEQaC/114c8885cdd79f19ca1c5e000e0bde93/Bakery-Website.jpg',
      tech: ['Html', 'CSS', 'SASS', 'Responsive Design'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      title: 'Inventory App',
      description: 'This project is designed to help manage the different type of products in stock. Moreover, it just uses JavaScript to process the work by alerting.',
      image: 'https://www.clickmaint.com/hs-fs/hubfs/clickmaint_2025/cmms-software/inventory-management-software/inventory-management-software.png?width=957&height=819&name=inventory-management-software.png',
      tech: ['Html', 'CSS', 'JavaScript', 'Responsive Design', 'Bootstrap'],
      liveUrl: 'https://project-js-g4-inventory-app.vercel.app/',
      githubUrl: 'https://github.com/Seavmey-Yem/project-js-g4-inventory.app',
      featured: true
    },
    {
      title: 'Shopping List',
      description: 'A fun Vue.js app with computed properties to track items, styled with Tailwind for that minimalist, Gen Z aesthetic. Perfect for keeping your grocery game strong.',
      image: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Vue.js', 'Tailwind CSS', 'Computed Properties', 'PWA'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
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
              Projects
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Check out my portfolio for a taste of what I can do! Here's a sneak peek 👀
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {project.featured && (
                <div className="absolute top-4 left-4 z-10 flex items-center px-3 py-1 bg-gradient-to-r from-energetic-orange to-hot-pink rounded-full text-white text-sm font-semibold">
                  <Star className="w-4 h-4 mr-1" />
                  Featured
                </div>
              )}
              
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-electric-blue transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 bg-gradient-to-r from-electric-blue/10 to-vibrant-purple/10 text-electric-blue rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.liveUrl}
                    className="flex items-center px-4 py-2 bg-gradient-to-r from-electric-blue to-vibrant-purple text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </motion.a>
                  
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.githubUrl}
                    className="flex items-center px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-electric-blue hover:text-electric-blue transition-colors"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </motion.a>
                </div>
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
          <p className="text-lg text-gray-600 mb-6">
            Each project is mobile-friendly, accessible, and coded with love to show off my front-end skills.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-hot-pink to-energetic-orange text-white rounded-full font-semibold hover:shadow-lg transition-shadow"
          >
            Want to see more? Hit me up! 🚀
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;