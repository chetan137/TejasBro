import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-green-800 to-green-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl">🐄</span>
              <div>
                <h3 className="text-2xl font-bold">Yashodha</h3>
                <p className="text-green-200">Dairy Farm</p>
              </div>
            </div>
            <p className="text-green-100 mb-4">
              Pure, fresh, and natural dairy products from our farm to your table.
              Committed to quality and tradition since generations.
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-green-300" />
                <span className="text-green-100">Village Road, Rural India</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-green-300" />
                <span className="text-green-100">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-green-300" />
                <span className="text-green-100">info@yashodhadairy.com</span>
              </div>
            </div>
          </motion.div>

          {/* Farm Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Farm Hours</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-green-300" />
                <div className="text-green-100">
                  <p>Mon - Sat: 6:00 AM - 8:00 PM</p>
                  <p>Sunday: 6:00 AM - 12:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-4">Our Products</h4>
            <ul className="space-y-2 text-green-100">
              <li>• Fresh Milk</li>
              <li>• Paneer & Curd</li>
              <li>• Pure Ghee</li>
              <li>• Fresh Butter</li>
              <li>• Buttermilk & Lassi</li>
              <li>• Artisan Cheese</li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-green-600 mt-8 pt-8 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-green-200"
          >
            © 2024 Yashodha Dairy Farm. All rights reserved. Made with ❤️ for pure dairy goodness.
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
