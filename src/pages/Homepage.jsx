import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import { products } from '../data/products';

const Homepage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-green-50 via-green-50 to-green-100"
    >
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="pt-24 pb-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-8xl mb-6"
            >
              🐄🥛
            </motion.div>
            <motion.h1
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold text-gray-800 mb-4"
            >
              Welcome to <span className="bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">Yashodha</span> Dairy Farm
            </motion.h1>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
            >
              Experience the finest quality dairy products made with love and care. From our happy cows to your family table, we ensure purity, freshness, and natural goodness in every drop of milk and every dairy product we create.
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto text-center"
            >
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl mb-2">🌱</div>
                <p className="text-sm font-semibold text-gray-700">100% Natural</p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl mb-2">🐄</div>
                <p className="text-sm font-semibold text-gray-700">Happy Cows</p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl mb-2">🥛</div>
                <p className="text-sm font-semibold text-gray-700">Fresh Daily</p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl mb-2">❤️</div>
                <p className="text-sm font-semibold text-gray-700">Made with Love</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Products Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Premium Dairy Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From traditional favorites to artisanal specialties, every product is crafted with the finest organic milk from our well-cared cows.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Owner/Co-founder Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Meet Our Visionary Leader
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Driven by passion for organic farming and pure dairy excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Section */}
            <motion.div
              initial={{ opacity: 0, x: -80, scale: 0.8 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                {/* Founder's Image */}
                <img
                  src="tejas.jpg"
                  alt="Tejas Shelar - Founder & Organic Dairy Specialist"
                  className="w-full h-96 object-cover object-center"
                  onError={(e) => {
                    // Fallback if image doesn't load
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback placeholder */}
                <div className="w-full h-96 bg-gradient-to-br from-green-200 via-green-100 to-green-50 flex items-center justify-center" style={{display: 'none'}}>
                  <div className="text-8xl opacity-30">👨‍🌾</div>
                </div>

                {/* Decorative floating elements */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute -top-4 -right-4 bg-green-500 text-white p-4 rounded-full shadow-lg"
                >
                  <div className="text-2xl">🌟</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="absolute -bottom-4 -left-4 bg-white p-4 rounded-full shadow-lg"
                >
                  <div className="text-2xl">🐄</div>
                </motion.div>
              </div>

              {/* Background decorative elements */}
              <motion.div
                initial={{ scale: 0, rotate: 0 }}
                whileInView={{ scale: 1, rotate: 45 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 1 }}
                className="absolute -z-10 top-10 right-10 w-32 h-32 bg-green-200 rounded-full opacity-20"
              ></motion.div>

              <motion.div
                initial={{ scale: 0, rotate: 0 }}
                whileInView={{ scale: 1, rotate: -45 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1 }}
                className="absolute -z-10 bottom-10 left-10 w-20 h-20 bg-green-300 rounded-full opacity-30"
              ></motion.div>
            </motion.div>

            {/* Content Section */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                <h3 className="text-4xl font-bold text-gray-800 mb-2">
                  Tejas Shelar
                </h3>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="h-1 bg-gradient-to-r from-green-500 to-green-400 rounded mb-4"
                ></motion.div>
                <p className="text-xl text-green-600 font-semibold mb-6">
                  Founder & Organic Dairy Specialist
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="space-y-4 text-gray-600 text-lg leading-relaxed"
              >
                <p>
                  With over a decade of experience in organic farming and sustainable dairy practices,
                  Tejas Shelar has been the driving force behind Yashodha Dairy Farm's commitment to excellence.
                </p>
                <p>
                  His vision of providing pure, chemical-free dairy products while maintaining the highest
                  standards of animal welfare has transformed the way families experience nutrition and taste.
                </p>
                <p>
                  Under his leadership, Yashodha Dairy has become synonymous with trust, quality,
                  and the authentic flavors of traditional Indian dairy craftsmanship.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="grid grid-cols-2 gap-6 pt-6"
              >
                <div className="text-center p-4 bg-white/70 rounded-xl shadow-sm">
                  <div className="text-3xl font-bold text-green-600 mb-1">10+</div>
                  <div className="text-sm text-gray-600 font-medium">Years Experience</div>
                </div>
                <div className="text-center p-4 bg-white/70 rounded-xl shadow-sm">
                  <div className="text-3xl font-bold text-green-600 mb-1">100%</div>
                  <div className="text-sm text-gray-600 font-medium">Organic Promise</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="pt-6"
              >
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 hover:shadow-lg"
                >
                  Learn More About Our Story
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Why Choose Yashodha Dairy?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-4xl mb-4">🌾</div>
                <h3 className="text-xl font-semibold mb-2">Farm Fresh Quality</h3>
                <p className="text-gray-600">Our cows graze on pesticide-free pastures, ensuring the highest quality milk with natural goodness.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="text-xl font-semibold mb-2">Traditional Methods</h3>
                <p className="text-gray-600">We use time-tested traditional methods combined with modern hygiene standards for superior products.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-4xl mb-4">🚚</div>
                <h3 className="text-xl font-semibold mb-2">Fresh Daily Delivery</h3>
                <p className="text-gray-600">Products made fresh daily and delivered to ensure maximum freshness and nutritional value.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Farm Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  For generations, the Yashodha Dairy Farm has been a beacon of pure, natural dairy excellence.
                  Nestled in the heart of rural India, our farm spans acres of lush green pastures where our
                  beloved cows roam freely and graze on the finest organic grass.
                </p>
                <p>
                  We believe in the traditional way of life - where every cow is treated as family, every drop
                  of milk is a gift from nature, and every product we create carries the love and care of
                  generations of farming wisdom.
                </p>
                <p>
                  From our farm to your family, we promise nothing but the purest, freshest, and most
                  nutritious dairy products that nature can provide.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-3xl p-8">
                <div className="text-9xl mb-4">🏡</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Family Owned</h3>
                <p className="text-gray-600">Passed down through generations with love and tradition</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-100 to-green-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">What Our Customers Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
              >
                <div className="text-yellow-400 text-xl mb-3">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-600 mb-4 italic">
                  "The milk quality is exceptional! You can taste the freshness in every sip.
                  My children love it and I feel confident giving them such pure products."
                </p>
                <div className="font-semibold text-gray-800">- Priya Sharma</div>
                <div className="text-sm text-gray-500">Regular Customer</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
              >
                <div className="text-yellow-400 text-xl mb-3">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-600 mb-4 italic">
                  "Their paneer is incredibly fresh and soft. Perfect for all my cooking needs.
                  The ghee has that authentic aroma that reminds me of my grandmother's kitchen."
                </p>
                <div className="font-semibold text-gray-800">- Rajesh Kumar</div>
                <div className="text-sm text-gray-500">Chef</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
              >
                <div className="text-yellow-400 text-xl mb-3">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-600 mb-4 italic">
                  "Yashodha Dairy has been our family's trusted source for years.
                  The delivery is always on time and the products are consistently excellent."
                </p>
                <div className="font-semibold text-gray-800">- Meera Patel</div>
                <div className="text-sm text-gray-500">Loyal Customer</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-green-500 to-green-600 rounded-3xl p-8 md:p-12 text-white"
          >
            <div className="text-6xl mb-6">🥛✨</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Experience Pure Goodness?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of happy families who trust Yashodha Dairy for their daily nutrition needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-green-600 font-semibold py-4 px-8 rounded-xl hover:shadow-lg transition-all duration-300"
              >
                Shop Our Products
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white font-semibold py-4 px-8 rounded-xl hover:bg-white hover:text-green-600 transition-all duration-300"
              >
                Visit Our Farm
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default Homepage;
