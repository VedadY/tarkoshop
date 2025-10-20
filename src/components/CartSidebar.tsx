import React, { useState } from 'react';
import { X, Pencil, Trash2, Plus, Minus } from 'lucide-react';
import { useCart, CartItem } from '../contexts/CartContext';

interface CartSidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose }) => {
    const { cart, updateCartItem, removeFromCart } = useCart();
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editKg, setEditKg] = useState<number>(0.5);

    const handleEdit = (item: CartItem) => {
        setEditingId(item.id);
        setEditKg(item.kg);
    };

    const handleSave = (item: CartItem) => {
        updateCartItem(item.id, editKg);
        setEditingId(null);
    };

    const handleIncrease = (item: CartItem) => {
        updateCartItem(item.id, Math.round((item.kg + 0.5) * 2) / 2);
    };

    const handleDecrease = (item: CartItem) => {
        if (item.kg > 0.5) {
            updateCartItem(item.id, Math.round((item.kg - 0.5) * 2) / 2);
        }
    };

    // Calculate total purchase
    const totalPurchase = cart.reduce(
        (sum, item) => sum + item.kg * item.pricePerKg,
        0
    );

    const handlePlaceOrder = () => {
         onClose();
    };

    return (
        <div
            dir='rtl'
            className={`fixed top-0 right-0 h-full w-full max-w-md bg-slate-900 z-[100] shadow-lg transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            style={{ maxWidth: 380 }}
        >
            <div className="flex items-center justify-between p-4 border-b border-slate-700">
                <h2 className="text-xl font-bold text-white">سبد خرید</h2>
                <button onClick={onClose} className="text-slate-300 hover:text-red-400">
                    <X className="w-6 h-6" />
                </button>
            </div>
            <div className="p-4 space-y-4 overflow-y-auto h-[calc(100vh-180px)]">
                {cart.length === 0 ? (
                    <div className="text-center text-slate-400 mt-8">سبد خرید شما خالی است.</div>
                ) : (
                    cart.map((item) => (
                        <div key={item.id} className="flex items-center bg-slate-800 rounded-lg p-3 shadow mb-2">
                            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md ml-3" />
                            <div className="flex-1">
                                <div className="flex justify-between items-center">
                                    <div className="font-bold text-teal-400 text-lg">{item.name}</div>
                                    <button
                                        className="text-red-400 hover:text-red-600"
                                        title="حذف محصول"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                                <div className="text-slate-400 text-sm mt-1">
                                    قیمت هر کیلو: {item.pricePerKg.toLocaleString('fa-IR', { maximumFractionDigits: 2 })} میلیون تومان
                                </div>
                                <div className="text-slate-400 text-sm mt-1 flex items-center">
                                    مقدار:{" "}
                                    <button
                                        className="mx-1 p-1 bg-slate-600 text-white rounded hover:bg-slate-700"
                                        onClick={() => handleIncrease(item)}
                                        aria-label="افزایش"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                    <span className="font-bold mx-2">{item.kg}</span>
                                    <button
                                        className="mx-1 p-1 bg-slate-600 text-white rounded hover:bg-slate-700"
                                        onClick={() => handleDecrease(item)}
                                        aria-label="کاهش"
                                        disabled={item.kg <= 0.5}
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    کیلوگرم
                                </div>
                                <div className="text-slate-200 text-md mt-1">
                                    قیمت کل: <span className="font-bold text-teal-400">{(item.kg * item.pricePerKg).toLocaleString('fa-IR', { maximumFractionDigits: 2 })}</span> میلیون تومان
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
            {/* Total purchase section */}
            {cart.length > 0 && (
                <div className="p-4 border-t border-slate-700 bg-slate-900">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-bold text-white">جمع کل خرید:</span>
                        <span className="text-lg font-bold text-teal-400">
                            {totalPurchase.toLocaleString('fa-IR', { maximumFractionDigits: 2 })} میلیون تومان
                        </span>
                    </div>
                    <a href="/#contact">
                    <button
                    onClick={handlePlaceOrder}
                        className="w-full py-3 rounded-md bg-teal-500 hover:bg-teal-600 text-white font-bold text-lg transition-colors duration-200"
                    >
                        ثبت سفارش
                    </button>
                    </a>
                </div>
            )}
        </div>
    );
};

export default CartSidebar;
