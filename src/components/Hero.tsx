import React, { useEffect, useRef } from 'react';
import { ArrowDownCircle } from 'lucide-react';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleParallax = () => {
      if (!heroRef.current) return;
      const scrollPosition = window.scrollY;
      const parallaxValue = scrollPosition * 0.4;
      heroRef.current.style.transform = `translateY(${parallaxValue}px)`;
    };

    window.addEventListener('scroll', handleParallax);
    return () => window.removeEventListener('scroll', handleParallax);
  }, []);

  return (
    <div>
    <section 
      id="home" 
      className="relative h-screen flex items-center justify-center overflow-hidden  "
      dir='rtl'
    >
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center "
        style={{ 
          backgroundImage: 'url(images/1.png)', 
          
          filter: 'brightness(0.3)'
        }}
        ref={heroRef}
      />
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          <span className="block">تارکو شاپ</span>
          <span className="block mt-2 text-teal-400">سنگ های قیمتی</span>
        </h1>
        <p className="text-xl sm:text-2xl text-slate-200 mb-10 max-w-3xl mx-auto">
          فروش عمده انواع سنگ های قیمتی با کیفیت بالا و قیمت مناسب.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#products"
            className="px-8 py-4 rounded-full bg-teal-500 hover:bg-teal-600 text-white font-medium 
                     transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            مشاهده محصولات
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full bg-transparent border-2 border-white hover:border-teal-400 
                     text-white hover:text-teal-400 font-medium transition-all duration-300"
          >
            تماس با ما
          </a>
          
        </div>
        <div className="flex justify-center items-center transform -translate-x-1/2 animate-bounce mt-24">
      <a href="#products" aria-label="Scroll to products">
        <ArrowDownCircle className="w-10 h-10 text-white opacity-70 hover:opacity-100 transition-opacity" />
      </a>
      </div>
      </div>
      
      {/* <a 
        href="#products" 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        aria-label="Scroll to products"
      >
        <ArrowDownCircle className="w-10 h-10 text-white opacity-70 hover:opacity-100 transition-opacity" />
      </a> */}
    </section>
    
    </div>
  );
};

export default Hero;