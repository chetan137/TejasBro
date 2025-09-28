import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart } = useCart();
  const { setCurrentPage } = useNavigation();

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalUSD = cartItems.reduce((sum, item) => sum + (item.priceUSD * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 pt-24 pb-16"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="text-8xl mb-8">🛒</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Add some fresh dairy goodness from Yashodha Farm!</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage('home')}
              className="bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-4 px-8 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg flex items-center gap-2 mx-auto"
            >
              <ShoppingBag className="h-5 w-5" />
              Continue Shopping
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 pt-24 pb-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-gray-800 mb-8 text-center"
        >
          Your Cart ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
        </motion.h1>

        <div className="space-y-4 mb-8">
          <AnimatePresence>
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50, height: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg border border-green-200/30 p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-16 object-cover rounded-lg"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <div className="hidden text-4xl">🥛</div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                      <p className="text-green-600 font-semibold">₹{item.price} <span className="text-sm text-gray-500">(${item.priceUSD})</span></p>
                      <span className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 bg-green-100/50 backdrop-blur-sm rounded-lg px-3 py-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-green-200/50 rounded"
                      >
                        <Minus className="h-4 w-4 text-green-700" />
                      </motion.button>
                      <span className="text-gray-800 font-semibold w-8 text-center">{item.quantity}</span>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-green-200/50 rounded"
                      >
                        <Plus className="h-4 w-4 text-green-700" />
                      </motion.button>
                    </div>

                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-800">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-500">
                        ${(item.priceUSD * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-red-500 hover:bg-red-100/50 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-5 w-5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-green-200/30 p-6"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <span className="text-2xl font-bold text-gray-800">Total:</span>
              <p className="text-sm text-gray-500">Includes all items</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-green-600">₹{total.toFixed(2)}</span>
              <p className="text-lg text-gray-500">${totalUSD.toFixed(2)}</p>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg mb-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-green-700">🚚 Free delivery on orders above ₹500</span>
              {total < 500 && (
                <span className="text-green-600">Add ₹{(500 - total).toFixed(2)} more!</span>
              )}
            </div>
          </div>

          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCurrentPage('home')}
              className="flex-1 py-4 border-2 border-green-500 text-green-600 font-semibold rounded-xl hover:bg-green-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
            >
              <ShoppingBag className="h-5 w-5" />
              Continue Shopping
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-4 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Proceed to Checkout
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Cart;
