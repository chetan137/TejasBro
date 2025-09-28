import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Shield, Truck, Award } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { selectedProduct } = useNavigation();
  const { addToCart } = useCart();
  const { setCurrentPage } = useNavigation();

  if (!selectedProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product not found</h2>
          <button
            onClick={() => setCurrentPage('home')}
            className="text-green-600 hover:text-green-700"
          >
            Back to Homepage
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(selectedProduct);
    setCurrentPage('cart');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 pt-24 pb-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-green-200/30"
        >
          <div className="md:flex">
            <div className="md:w-1/2 p-8 flex items-center justify-center bg-gradient-to-br from-green-100/50 to-green-100/50">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-center"
              >
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-80 h-80 object-cover rounded-2xl shadow-lg"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <div className="hidden text-9xl">🥛</div>
              </motion.div>
            </div>

            <div className="md:w-1/2 p-8">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                  {selectedProduct.category}
                </span>

                <h1 className="text-3xl font-bold text-gray-800 mb-4">
                  {selectedProduct.title}
                </h1>

                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-gray-600">(4.9/5 from happy customers)</span>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {selectedProduct.description}
                </p>

                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-4xl font-bold text-green-600">₹{selectedProduct.price}</span>
                      <span className="text-lg text-gray-500 ml-2">(${selectedProduct.priceUSD})</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Per unit</p>
                      <p className="text-sm text-green-600 font-medium">✓ Fresh Daily</p>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3">Key Benefits</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedProduct.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6 grid grid-cols-3 gap-4 text-center">
                  <div className="bg-green-50 p-3 rounded-lg">
                    <Shield className="h-6 w-6 text-green-600 mx-auto mb-1" />
                    <p className="text-xs text-gray-600">Quality Assured</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <Truck className="h-6 w-6 text-green-600 mx-auto mb-1" />
                    <p className="text-xs text-gray-600">Fresh Delivery</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <Award className="h-6 w-6 text-green-600 mx-auto mb-1" />
                    <p className="text-xs text-gray-600">Farm Fresh</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAddToCart}
                    className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-4 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Add to Cart
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentPage('home')}
                    className="px-6 py-4 border-2 border-green-500 text-green-600 font-semibold rounded-xl hover:bg-green-500 hover:text-white transition-all duration-300 flex items-center gap-2"
                  >
                    <ArrowLeft className="h-5 w-5" />
                    Back
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProductDetails;
