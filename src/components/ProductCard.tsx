import React, { useState } from 'react';
import { Info, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: string; // price per kg in million toman
  image: string;
  grade: string;
  origin: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  description,
  price,
  image,
  grade,
  origin
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [orderKg, setOrderKg] = useState(0.5);

  const { addToCart } = useCart();

  const pricePerKg = parseFloat(price);
  const totalPrice = orderKg * pricePerKg;

  const handleIncrease = () => setOrderKg((kg) => Math.round((kg + 0.5) * 10) / 10);
  const handleDecrease = () => setOrderKg((kg) => Math.max(0.5, Math.round((kg - 0.5) * 10) / 10));
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = parseFloat(e.target.value);
    if (isNaN(value) || value < 0.5) value = 0.5;
    // Round to nearest 0.5
    value = Math.round(value * 2) / 2;
    setOrderKg(value);
  };

  const handleAddToCart = () => {
    addToCart({
      id,
      name,
      pricePerKg,
      kg: orderKg,
      image,
      totalPrice,
    });
    setShowCart(false);
  };

  return (
    <div className="group relative overflow-hidden rounded-lg transition-all duration-300 bg-slate-800 shadow-md hover:shadow-xl font-elmessiri">
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-t-lg bg-gray-200">
        <img
          src={image}
          alt={name}
          className="h-60 w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-white mb-2">{name}</h3>
        <p dir='rtl' className="text-sm text-slate-300 mb-3 line-clamp-2">{description}</p>

        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="p-2 rounded-full bg-slate-700 hover:bg-teal-900/50 text-slate-200 transition-colors duration-200"
              aria-label="View details"
            >
              <Info className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowCart(!showCart)}
              className="p-2 rounded-full bg-teal-500 hover:bg-teal-600 text-white transition-colors duration-200"
              aria-label="Add to inquiry"
            >
              <ShoppingBag className="w-5 h-5" />
            </button>
          </div>
          <div>
            <p>هر کیلو</p>
            <p className="text-right text-lg font-bold text-teal-400" dir="rtl">
              <span dir="ltr" className="inline-block ml-2">{price}</span>
              میلیون تومان
            </p>
          </div>
        </div>
      </div>

      {/* Details panel */}
      <div
        className={`absolute inset-0 bg-slate-800 p-5 transition-transform duration-300 ease-in-out flex flex-col h-full
    ${showDetails ? 'translate-y-0' : 'translate-y-full'}`}
      >
        <div className="flex-grow">
          <h3 className="text-xl font-bold text-white mb-4">{name}</h3>
          <div className="space-y-3 mb-4">
            <div>
              <h4 className="text-sm font-medium text-slate-400">توضیحات</h4>
              <p className="text-slate-300 text-sm">{description}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <h4 className="text-sm font-medium text-slate-400">درجه کیفیت</h4>
                <p className="text-slate-300">{grade}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-slate-400">مبدا محصول</h4>
                <p className="text-slate-300">{origin}</p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-slate-400"> قیمت هر کیلو</h4>
              <p className="text-right text-slate-300" dir="rtl">
                <span dir="ltr" className="inline-block ml-2">{price}</span>
                میلیون تومان
              </p>
            </div>
          </div>
        </div>
        <button
          onClick={() => setShowDetails(false)}
          className="w-full py-2 rounded-md bg-teal-500 hover:bg-teal-600 text-white font-medium transition-colors duration-200"
        >
          بستن
        </button>
      </div>

      {/* Cart panel */}
      <div
        className={`absolute inset-0 bg-slate-800 p-5 transition-transform duration-300 ease-in-out flex flex-col h-full
    ${showCart ? 'translate-y-0' : 'translate-y-full'}`}
      >
        <div className="flex-grow">
          <h3 className="text-xl font-bold text-white mb-4">{name}</h3>
          <div className="space-y-3 mb-4">
            <div>
              <h4 className="text-sm font-medium text-slate-400"> قیمت هر کیلو</h4>
              <p className="text-right text-slate-300" dir="rtl">
                <span dir="ltr" className="inline-block ml-2">{price}</span>
                میلیون تومان
              </p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-slate-400">مفدار سفارش خود را مشخص کنید</h4>
              <div className="flex items-center justify-end mt-2">
                 <span className="text-slate-300 mr-2">کیلوگرم</span>
                <button
                  type="button"
                  onClick={handleIncrease}
                  className="px-3 py-1 bg-teal-500 text-white rounded-md text-lg font-bold hover:bg-teal-600"
                  aria-label="افزایش"
                >+</button>
                <input
                  type="number"
                  min={0.5}
                  step={0.5}
                  value={orderKg}
                  onChange={handleInputChange}
                  className="w-16 mx-2 text-center py-1 rounded-md border border-slate-600 bg-slate-700 text-white"
                  style={{ direction: 'ltr' }}
                />
                <button
                  type="button"
                  onClick={handleDecrease}
                  className="px-3 py-1 bg-slate-500 text-white rounded-md text-lg font-bold hover:bg-slate-600"
                  aria-label="کاهش"
                >-</button>
               
              </div>
              <div className="mt-3 text-right">
                <span className="text-sm text-slate-400">قیمت کل:</span>
                <span className="text-lg font-bold text-teal-400 mr-2">
                  {totalPrice.toLocaleString('fa-IR', { maximumFractionDigits: 2 })}
                </span>
                <span className="text-slate-400 mr-1">میلیون تومان</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowCart(false)}
            className="w-full py-2 rounded-md bg-slate-500 hover:bg-slate-600 text-white font-medium transition-colors duration-200"
          >
            بستن
          </button>
          <button
            onClick={handleAddToCart}
            className="w-full py-2 rounded-md bg-teal-500 hover:bg-teal-600 text-white font-medium transition-colors duration-200"
          >
            افزودن به سبد
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
