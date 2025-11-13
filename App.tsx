import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { LoginModal } from './components/LoginModal';
import { ConfirmationModal } from './components/ConfirmationModal';

import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { LookbookPage } from './pages/LookbookPage';
import { ContactPage } from './pages/ContactPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { FavoritesPage } from './pages/FavoritesPage';


import { products, newArrivals, promotions, collections, instagramPosts } from './data';
import type { Product } from './types';
import { useCart } from './CartContext';

export type Page = 'home' | 'shop' | 'lookbook' | 'contact' | 'checkout' | 'confirmation' | 'favorites';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [lastOrderDetails, setLastOrderDetails] = useState<{ paymentMethod: string } | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);

  const { isCartOpen, openCart, closeCart, clearCart } = useCart();

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }

    const filteredProducts = products.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(filteredProducts);
  }, [searchQuery]);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };
  
  const handleLogin = () => {
      setIsLoggedIn(true);
      setIsLoginOpen(false);
  }

  const handleLogout = () => {
      setIsLoggedIn(false);
      setIsLogoutConfirmOpen(false);
  }
  
  const handlePlaceOrder = (paymentMethod: string) => {
    setLastOrderDetails({ paymentMethod });
    clearCart();
    navigateTo('confirmation');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'shop':
        return <ShopPage allProducts={products} />;
      case 'lookbook':
        return <LookbookPage posts={instagramPosts} />;
      case 'contact':
        return <ContactPage />;
      case 'checkout':
        return <CheckoutPage handlePlaceOrder={handlePlaceOrder} navigateTo={navigateTo} />;
      case 'confirmation':
        return <OrderConfirmationPage navigateTo={navigateTo} lastOrderDetails={lastOrderDetails} />;
      case 'favorites':
        return <FavoritesPage allProducts={products} navigateTo={navigateTo} />;
      case 'home':
      default:
        return (
          <HomePage
            newArrivals={newArrivals}
            promotions={promotions}
            collections={collections}
            instagramPosts={instagramPosts.slice(0, 6)}
            navigateTo={navigateTo}
          />
        );
    }
  };

  return (
    <div className="bg-background font-poppins text-text-dark">
      <Header
        onCartClick={openCart}
        navigateTo={navigateTo}
        onSearchClick={() => setIsSearchOpen(true)}
        onUserClick={() => (isLoggedIn ? setIsLogoutConfirmOpen(true) : setIsLoginOpen(true))}
        isLoggedIn={isLoggedIn}
      />
      <main>{renderPage()}</main>
      <Footer navigateTo={navigateTo} />
      <WhatsAppButton />
      <CartDrawer isOpen={isCartOpen} onClose={closeCart} navigateTo={navigateTo}/>
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => {
            setIsSearchOpen(false);
            setSearchQuery('');
        }}
        query={searchQuery}
        onQueryChange={setSearchQuery}
        results={searchResults}
      />
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLogin={handleLogin}
      />
      <ConfirmationModal
        isOpen={isLogoutConfirmOpen}
        onClose={() => setIsLogoutConfirmOpen(false)}
        onConfirm={handleLogout}
        title="Confirmar Saída"
        message="Tem certeza que deseja sair da sua conta?"
      />
    </div>
  );
};

export default App;