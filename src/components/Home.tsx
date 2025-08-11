import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket, Sparkles, Camera, Heart, Coffee, Music, Gamepad2, Palette, MapPin, Calendar, X } from 'lucide-react';

const Home = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const photos = [
    {
      id: 1,
      url: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=600',
      caption: 'Coding session with my favorite setup 💻',
      category: 'work'
    },
    {
      id: 2,
      url: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=600',
      caption: 'Coffee fueled creativity ☕',
      category: 'lifestyle'
    },
    {
      id: 3,
      url: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=600',
      caption: 'Always learning new tech 📚',
      category: 'work'
    },
    {
      id: 4,
      url: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
      caption: 'UI/UX design inspiration 🎨',
      category: 'design'
    },
    {
      id: 5,
      url: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=600',
      caption: 'Team collaboration vibes 🤝',
      category: 'work'
    },
    {
      id: 6,
      url: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
      caption: 'Late night coding sessions 🌙',
      category: 'lifestyle'
    }
  ];

  const interests = [
    { icon: Coffee, label: 'Coffee Addict', color: 'from-amber-500 to-orange-500' },
    { icon: Music, label: 'Lo-fi Beats', color: 'from-purple-500 to-pink-500' },
    { icon: Gamepad2, label: 'Gaming', color: 'from-blue-500 to-cyan-500' },
    { icon: Palette, label: 'Digital Art', color: 'from-green-500 to-teal-500' },
  ];

  const stats = [
    { number: '50+', label: 'Projects Completed', icon: Rocket },
    { number: '2+', label: 'Years Experience', icon: Calendar },
    { number: '100%', label: 'Client Satisfaction', icon: Heart },
    { number: '24/7', label: 'Learning Mode', icon: Sparkles },
  ];

  return (
    <section id="home" className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="absolute top-20 left-10 w-72 h-72 bg-electric-blue/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-vibrant-purple/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-hot-pink/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className=" mb-20">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <h1 className="flex justify text-3xl sm:text-4xl lg:text-5xl font-bold mb-60 mt-10 gap-20">
                <div className='flex flex-col gap-1'>
                  <span className="text-gray-800">Hello, </span>
                  <br />
                  <span className="bg-gradient-to-r from-electric-blue via-vibrant-purple to-hot-pink bg-clip-text text-transparent">
                    I'm [Retthy]
                  </span>
                  <br />
                  <span
                    className="text-gray-800">
                    a Front-End <span className="bg-gradient-to-r from-energetic-orange to-hot-pink bg-clip-text text-transparent">
                      Developer 
                    </span></span>
                    <br />
                  <span
                    className="text-gray-800">
                    a UX/UI <span className="bg-gradient-to-r from-energetic-orange to-hot-pink bg-clip-text text-transparent">
                      Designer
                    </span></span>

                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 10 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="inline-flex items-center justify-center bg-gradient-to-r rounded-full mt-60"
                >
                  <img
                    src="src/images/photo_2024-06-10_15-14-52.jpg"
                    alt=""
                    className='rounded-full w-10 h-10 animate-bounce-slow ml-10'
                  />
                </motion.div>
              </h1>


            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-lg sm:text-xl lg:text-2xl text-gray-600 mb-8 leading-relaxed max-w-4xl mx-auto"
            >
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToContact}
                className="group relative px-8 py-4 bg-gradient-to-r from-electric-blue to-vibrant-purple text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Sparkles className="inline-block w-5 h-5 mr-2 group-hover:animate-spin" />
                Let's Connect
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 border-2 border-electric-blue text-electric-blue rounded-full font-semibold text-lg hover:bg-electric-blue hover:text-white transition-all duration-300"
              >
                View My Work
              </motion.button>
            </motion.div>

            {/* Location & Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-600 mb-16"
            >
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-hot-pink" />
                <span>[Phnom Penh, Cambodia]</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                <span>Available for freelance</span>
              </div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-electric-blue to-vibrant-purple rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Photo Gallery Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-electric-blue to-vibrant-purple bg-clip-text text-transparent">
                  Behind the Code
                </span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                A glimpse into my world - from coding sessions to creative moments 📸
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {photos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg"
                  onClick={() => setSelectedPhoto(photo.url)}
                >
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-48 sm:h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-white text-sm font-medium">{photo.caption}</p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Camera className="w-5 h-5 text-white" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Interests Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-hot-pink to-energetic-orange bg-clip-text text-transparent">
                  When I'm Not Coding
                </span>
              </h2>
              <p className="text-lg text-gray-600">
                The things that fuel my creativity and keep me inspired 🌟
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {interests.map((interest, index) => (
                <motion.div
                  key={interest.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${interest.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <interest.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-800">{interest.label}</h3>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Fun Facts */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-electric-blue to-vibrant-purple rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Fun Facts About Me 🎉</h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl mb-2">☕</div>
                  <p className="font-semibold">Coffee consumed daily</p>
                  <p className="text-blue-100">4-6 cups (don't judge!)</p>
                </div>
                <div>
                  <div className="text-3xl mb-2">🎵</div>
                  <p className="font-semibold">Coding playlist</p>
                  <p className="text-blue-100">Lo-fi hip hop & synthwave</p>
                </div>
                <div>
                  <div className="text-3xl mb-2">🌙</div>
                  <p className="font-semibold">Peak productivity</p>
                  <p className="text-blue-100">11 PM - 3 AM (night owl!)</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Photo Modal */}
      {selectedPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative max-w-4xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedPhoto}
              alt="Selected photo"
              className="w-full h-full object-contain rounded-lg"
            />
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Home;