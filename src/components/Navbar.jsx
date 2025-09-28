import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';

const Navbar = () => {
  const { cartItems } = useCart();
  const { setCurrentPage } = useNavigation();
  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-green-200/30 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button onClick={() => setCurrentPage('home')} className="flex items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <span className="text-3xl">🐄</span>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
                  Yashodha
                </h1>
                <p className="text-xs text-gray-600 -mt-1">Dairy Farm</p>
              </div>
            </motion.div>
          </button>

          <button onClick={() => setCurrentPage('cart')} className="relative">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full bg-green-100/50 backdrop-blur-sm hover:bg-green-200/50 transition-colors"
            >
              <ShoppingCart className="h-6 w-6 text-green-700" />
              {cartItemsCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold"
                >
                  {cartItemsCount}
                </motion.span>
              )}
            </motion.div>
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
