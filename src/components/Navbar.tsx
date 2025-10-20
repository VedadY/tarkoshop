import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';
import CartSidebar from './CartSidebar';
import { useCart } from '../contexts/CartContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { cart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'محصولات', href: '#products' },
    { name: 'درباره ما', href: '#about' },
    { name: 'تماس با ما', href: '#contact' },
  ];

  // Total items in cart
  const cartCount = cart.reduce((sum, item) => sum + item.kg, 0);

  return (
    <>
      <nav className={`fixed py-3 top-0 left-0 right-0 z-50 transition-all duration-300 
                     ${scrolled ? 'bg-slate-900/90 backdrop-blur-md shadow-md' : 
                                 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between h-16 mr-[30px]">
            <div className="flex items-center ">
              <div className="flex-shrink-0 ">
                <a href="#" className="flex items-center">
                  <div className="w-[130px] h-[130px] relative">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: "linear-gradient(to left, #4fd1c5, #10b981)",
                        WebkitMaskImage: "url('/images/main1.png')",       
                        WebkitMaskRepeat: "no-repeat",
                        WebkitMaskSize: "contain",
                        WebkitMaskPosition: "center",
                        maskImage: "url('/images/main1.png')",
                        maskRepeat: "no-repeat",
                        maskSize: "contain",
                        maskPosition: "center",
                      }}
                    ></div>
                  </div>
                  <span className="text-xl font-bold text-[32px] bg-gradient-to-r from-teal-400 to-emerald-500 bg-clip-text text-transparent">
                    TarkoShop
                  </span>
                </a>
              </div>
            </div>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-200 hover:text-teal-400 hover:border-b-2 border-teal-400
                           font-medium text-[22px] transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
              {/* Cart Button */}
              <button
                onClick={() => setCartOpen(true)}
                className="relative ml-4 p-2 rounded-full bg-slate-700 hover:bg-teal-500 transition-colors"
                aria-label="سبد خرید"
              >
                <ShoppingCart className="w-6 h-6 text-white" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -left-2 bg-teal-500 text-white text-xs rounded-full px-2 py-0.5">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
            
            {/* Mobile menu button */}
            <div className="flex md:hidden items-center space-x-4">
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 rounded-full bg-slate-700 hover:bg-teal-500 transition-colors"
                aria-label="سبد خرید"
              >
                <ShoppingCart className="w-6 h-6 text-white" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -left-2 bg-teal-500 text-white text-xs rounded-full px-2 py-0.5">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-200 
                        hover:text-teal-400 focus:outline-none"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-900 shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base text-right font-medium text-slate-200 
                        hover:bg-slate-800 hover:text-teal-400"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </nav>
      {/* Cart Sidebar */}
      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Navbar;
