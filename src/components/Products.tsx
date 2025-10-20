import React from 'react';
import ProductCard from './ProductCard';

const Products: React.FC = () => {
  const products = [
    {
      id: '1',
      name: 'سنگ فیروزه',
      description: 'سنگ فیروزه یکی از زیباترین و باارزش‌ترین سنگ‌های قیمتی است که در جواهرسازی و هنرهای تزئینی استفاده می‌شود. این سنگ به دلیل رنگ آبی خاص و الگوهای منحصر به فردش شناخته شده است.',
      price: '50',
      image: 'images/turquoise_header.jpg',
      grade: 'AAA Grade',
      origin: 'نیشابور'
    },
    {
      id: '2',
      name: 'گردن بند فیروزه',
      description: 'Features a range of blues with black matrix patterns. One of the largest producing mines in America.',
      price: '20',
      image: 'images/firuze.png',
      grade: 'AA Grade',
      origin: 'Arizona, USA'
    },
    {
      id: '3',
      name: 'نگین فیروزه',
      description: 'Prized for its exceptional robin\'s-egg blue color with minimal matrix. The historic standard for fine turquoise.',
      price: '30',
      image: 'images/turqoisestone.webp',
      grade: 'AAA Grade',
      origin: 'Iran'
    },
    {
      id: '4',
      name: 'سنگ واریسیت',
      description: 'Recognized for its intense blue color with chocolate matrix. One of the most valuable American varieties.',
      price: '40',
      image: 'images/variscite-garland-s.jpg',
      grade: 'AAA+ Grade',
      origin: 'Arizona, USA'
    },
    {
      id: '5',
      name: 'گردن بند واریسیت',
      description: 'Features a light to medium blue with distinctive pyrite and quartz matrix inclusions.',
      price: '60',
      image: 'images/varc.png',
      grade: 'AA Grade',
      origin: 'Arizona, USA'
    },
    {
      id: '6',
      name: 'نگین واریسیت',
      description: 'Ranges from green to blue with distinctive matrix patterns. Widely used in commercial jewelry.',
      price: '70',
      image: 'images/vricit.jpg',
      grade: 'A Grade',
      origin: 'China'
    },
  ];

  return (
    <section id="products" className="py-24 bg-slate-900 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            مجموعه محصولات ما
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            ما در تارکو شاپ مجموعه‌ای از بهترین سنگ‌های قیمتی را برای شما فراهم کرده‌ایم. 
             در اینجا می‌توانید انواع مختلف سنگ‌ها را مشاهده کنید.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              image={product.image}
              grade={product.grade}
              origin={product.origin}
            />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          {/* <p className="text-slate-300 mb-6">
            Looking for a specific variety or larger quantities?
          </p> */}
          <a
            href="#contact"
            className="inline-block px-8 py-3 rounded-full bg-teal-500 hover:bg-teal-600 text-white font-medium 
                     transition-all duration-300 transform hover:scale-105 shadow-md"
          >
            همین حالا با ما تماس بگیرید
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;