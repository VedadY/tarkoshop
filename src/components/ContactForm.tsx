import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useCart } from '../contexts/CartContext'; // Adjust the path as needed
import { FaTelegramPlane, FaWhatsapp } from 'react-icons/fa'; // Add these imports


const ContactForm: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    message: "",
  });

  const { cart } = useCart();

  // Calculate total price
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.kg * item.pricePerKg,
    0
  );

  // Build order summary
  // const orderSummary = () => {
  //   if (!cart.length) return "سبد خرید شما خالی است.";
  //   let lines = cart.map(
  //     (item, idx) =>
  //       `${idx + 1}. ${item.name} - ${item.kg} کیلوگرم - ${(item.kg * item.pricePerKg).toLocaleString('fa-IR', { maximumFractionDigits: 2 })} میلیون تومان`
  //   );
  //   lines.push(`جمع کل: ${totalPrice.toLocaleString('fa-IR', { maximumFractionDigits: 2 })} میلیون تومان`);
  //   return lines.join('\n');
  // };

  // // Helper to build message text
  // const buildMessage = () =>
  //   `سفارش:\n${orderSummary()}\n\nنام: ${form.name}\nتلفن: ${form.phone}\nایمیل: ${form.email}\nشرکت: ${form.company}\nپیام: ${form.message}`;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };


  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            راه های ارتباط با ما
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12" dir='rtl'>
          <div className="lg:col-span-2">
            <form
              action="https://formsubmit.co/tarkoshopp@gmail.com"
              method="POST"
              className="bg-slate-800 rounded-lg shadow-md p-8"
              target='_blank'
            >
              {/* جلوگیری از اسپم */}
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="box" />
              <input type="hidden" name="_subject" value="پیام جدید از فرم تماس سایت" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                    نام و نام خانوادگی <span className='text-red-700'>*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-md border border-slate-600 
                      bg-slate-700 text-white
                      focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2">
                    شماره تماس <span className='text-red-700'>*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-md border border-slate-600 
                      bg-slate-700 text-white
                      focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    آدرس ایمیل
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-md border border-slate-600 
                      bg-slate-700 text-white
                      focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="mb-6">
                  <label htmlFor="company" className="block text-sm font-medium text-slate-300 mb-2">
                    نام شرکت
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-md border border-slate-600 
                      bg-slate-700 text-white
                      focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                  پیام شما 
                </label>
                {/* Order summary above the textarea */}
                <div className="bg-slate-700 text-slate-200 rounded p-3 mb-3 whitespace-pre-line text-sm">
                  <b>خلاصه سفارش شما:</b>
                  <br />
                  {cart.length === 0 ? (
                    <span>سبد خرید شما خالی است.</span>
                  ) : (
                    <>
                      {cart.map((item, idx) => (
                        <div key={item.id}>
                          {idx + 1}. {item.name} - {item.kg} کیلوگرم - {(item.kg * item.pricePerKg).toLocaleString('fa-IR', { maximumFractionDigits: 2 })} میلیون تومان
                        </div>
                      ))}
                      <div className="mt-2 font-bold text-teal-400">
                        جمع کل: {totalPrice.toLocaleString('fa-IR', { maximumFractionDigits: 2 })} میلیون تومان
                      </div>
                    </>
                  )}
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="متن پیام..."
                  className="w-full px-4 py-2 rounded-md border border-slate-600 
                    bg-slate-700 text-white
                    focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className='flex  items-center justify-center flex-col md:justify-start md:flex-row '>
                <button
                  type="submit"
                  className="w-full px-8 py-3  rounded-md bg-teal-500 hover:bg-teal-600 
                  text-white font-medium transition-colors duration-200 flex items-center justify-center"
                >
                  ارسال پیام
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </button>

                {/* --- Social Send Buttons --- */}
                <a
                  href={`https://t.me/share/url?url=&text=${encodeURIComponent(
                    `سفارش:\n${cart.map(
                      (item, idx) =>
                        `${idx + 1}. ${item.name} - ${item.kg} کیلوگرم - ${(item.kg * item.pricePerKg).toLocaleString('fa-IR', { maximumFractionDigits: 2 })} میلیون تومان`
                    ).join('\n')}\nجمع کل: ${totalPrice.toLocaleString('fa-IR', { maximumFractionDigits: 2 })} میلیون تومان\n\nنام: ${form.name}\nتلفن: ${form.phone}\nایمیل: ${form.email}\nشرکت: ${form.company}\nپیام: ${form.message}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full  px-8 py-3 md:mx-4 my-4 rounded-md bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center font-medium transition-colors duration-200"
                >
                  {/* Telegram SVG Icon */}
                  ارسال به تلگرام
                  <FaTelegramPlane className="h-5 w-5 mr-2" />
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `سفارش:\n${cart.map(
                      (item, idx) =>
                        `${idx + 1}. ${item.name} - ${item.kg} کیلوگرم - ${(item.kg * item.pricePerKg).toLocaleString('fa-IR', { maximumFractionDigits: 2 })} میلیون تومان`
                    ).join('\n')}\nجمع کل: ${totalPrice.toLocaleString('fa-IR', { maximumFractionDigits: 2 })} میلیون تومان\n\nنام: ${form.name}\nتلفن: ${form.phone}\nایمیل: ${form.email}\nشرکت: ${form.company}\nپیام: ${form.message}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-8 py-3 rounded-md bg-green-500 hover:bg-green-600 text-white font-medium transition-colors duration-200 flex items-center justify-center"
                >
                  {/* WhatsApp SVG Icon */}
                  ارسال به واتساپ
                  <FaWhatsapp className="h-5 w-5 mr-2" />
                </a>

                {/* --- End Social Send Buttons --- */}
              </div>

            </form>
          </div>
          <div>
            <div className="bg-slate-800 rounded-lg shadow-md p-8 mb-8">
              <h3 className="text-xl font-bold text-white mb-6">
                اطلاعات تماس
              </h3>
              <div className="space-y-6">
                <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <Mail className="h-6 w-6 text-teal-500" />
                    </div>
                    <div className="mr-4">
                      <h4 className="text-lg font-semibold text-white">
                        ایمیل
                      </h4>
                      <a
                        href="mailto:tarkoshopp@gmail.com"
                        className="text-slate-300 hover:text-teal-400"
                      >
                       tarkoshop@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <Phone className="h-6 w-6 text-teal-500" />
                    </div>
                    <div className="mr-4">
                      <h4 className="text-lg font-semibold text-white">
                        تلفن تماس
                      </h4>
                      <a
                        href="tel:+989981164725"
                        className="text-slate-300 hover:text-teal-400"
                      >
                       09123456789
                      </a>
                      <br />
                      <a
                        href="tel:+989981364719"
                        className="text-slate-300 hover:text-teal-400"
                      >
                       09123456789
                      </a>
                    </div>
                    
                  </div>
                   <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <MapPin className="h-6 w-6 text-teal-500" />
                    </div>
                    <div className="mr-4">
                      <h4 className="text-lg font-semibold text-white">
                        آدرس
                      </h4>
                      <a
                        href="tel:+989981164725"
                        className="text-slate-300 hover:text-teal-400"
                      >
                       تهران، خیابان ولیعصر، بالاتر از میدان ونک، کوچه نیلوفر، پلاک ۱۵، طبقه ۲، واحد ۶
                      </a>
                    </div>
                  </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-lg shadow-md p-8 min-h-[169px]">
              <h3 className="text-xl font-bold text-white mb-6">
                ساعت کاری ما
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300 flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="#14b8a6"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ marginLeft: '0.5rem' }}
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 3" />
                    </svg>
                    هر روز هفته:
                  </span>
                  <span className="font-medium text-white">10 صبح تا  10 شب</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
