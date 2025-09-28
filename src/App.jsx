import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import VideoIntro from './components/VideoIntro';
import Homepage from './pages/Homepage';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';

const AppContent = () => {
  const { currentPage } = useNavigation();

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'intro':
        return <VideoIntro />;
      case 'home':
        return <Homepage />;
      case 'product':
        return <ProductDetails />;
      case 'cart':
        return <Cart />;
      default:
        return <Homepage />;
    }
  };

  return (
    <div className="App">
      {currentPage !== 'intro' && <Navbar />}
      <AnimatePresence mode="wait">
        {renderCurrentPage()}
      </AnimatePresence>
    </div>
  );
};

const App = () => {
  return (
    <NavigationProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </NavigationProvider>
  );
};

export default App;
