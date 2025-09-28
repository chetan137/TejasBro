import React from 'react';
import { motion } from 'framer-motion';
import { useNavigation } from '../context/NavigationContext';

const VideoIntro = () => {
  const { setCurrentPage } = useNavigation();

  const handleVideoEnd = () => {
    setTimeout(() => {
      setCurrentPage('home');
    }, 1000);
  };

  const skipIntro = () => {
    setCurrentPage('home');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        onEnded={handleVideoEnd}
        className="absolute top-0 left-0 w-full h-full object-cover"
        poster="/path-to-your-poster-image.jpg"
      >
        <source src="v1.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full video-overlay flex items-center justify-center">
        <div className="text-center text-white z-10">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-6xl md:text-8xl font-bold mb-4"
          >
            Yashodha
          </motion.h1>
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="text-3xl md:text-4xl font-light mb-8"
          >
            Dairy Farm
          </motion.h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="text-xl md:text-2xl mb-8"
          >
            Pure. Fresh. Natural.
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={skipIntro}
            className="px-8 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white font-semibold hover:bg-white/30 transition-all duration-300"
          >
            Skip Intro
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoIntro;
