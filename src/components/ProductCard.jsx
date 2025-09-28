import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Product Card
const ProductCard = ({ product }) => {
  const [showDetails, setShowDetails] = useState(false);

  const handleViewDetails = () => {
    setShowDetails(true);
  };

  const handleClose = () => {
    setShowDetails(false);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.02, y: -5 }}
        className="group bg-white/60 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100/50 overflow-hidden"
      >
        {/* Image Section */}
        <div className="aspect-w-16 aspect-h-12 overflow-hidden rounded-t-2xl">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div className="hidden w-full h-48 items-center justify-center text-6xl bg-gradient-to-br from-green-100 to-mint-100">
            🥛
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {product.title}
          </h3>

          {/* Category */}
          <div className="flex justify-between items-center mb-3">
            <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
              {product.category}
            </span>
          </div>

          {/* Price & Rate */}
          <div className="mb-4">
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-bold text-green-600">₹{product.price}</span>
              <span className="text-sm text-gray-500">{product.ratePer}</span>
            </div>
          </div>

          {/* Benefits Preview */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {product.benefits.slice(0, 2).map((benefit, index) => (
                <span
                  key={index}
                  className="text-xs bg-mint-100 text-mint-700 px-2 py-1 rounded"
                >
                  {benefit}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleViewDetails}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-3 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            View Details
          </motion.button>
        </div>
      </motion.div>

      {/* Details Modal */}
      {showDetails && (
        <ProductDetails product={product} onClose={handleClose} />
      )}
    </>
  );
};

// Product Details (Modal)
const ProductDetails = ({ product, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
        className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-xl overflow-y-auto max-h-[90vh]"
      >
        {/* Close Button */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-xl font-bold"
          >
            ✕
          </button>
        </div>

        {/* Image */}
        <div className="w-full h-56 overflow-hidden rounded-lg mb-4">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title & Category */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{product.title}</h2>
        <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
          {product.category}
        </span>

        {/* Price & Rate */}
        <div className="mb-3">
          <p className="text-xl font-semibold text-green-600">₹{product.price}</p>
          <p className="text-sm text-gray-500">{product.ratePer}</p>
        </div>

        {/* Description */}
        <p className="text-gray-700 mb-4">{product.description}</p>

        {/* Benefits */}
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Benefits:</h3>
        <ul className="list-disc pl-5 space-y-1 text-gray-600">
          {product.benefits.map((benefit, index) => (
            <li key={index}>{benefit}</li>
          ))}
        </ul>

        {/* Close Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="mt-6 w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-3 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Close
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default ProductCard;
