import { FaTelegramPlane, FaWhatsapp, FaInstagram } from 'react-icons/fa'; // Add these imports

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-slate-900 text-white" dir='rtl'>
      <div className="border-t border-slate-700 flex flex-col md:flex-row justify-between items-center">
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          <div className="md:col-span-2 mt-10">
            <div className="mb-5">
              <h3 className="text-xl font-bold bg-gradient-to-r from-teal-400 to-emerald-500 bg-clip-text text-transparent">
                تارکو شاپ
              </h3>
            </div>
            <p className="text-slate-300 mb-4 max-w-md">
              انتخابی درخشان برای خاص‌ترین‌ها
              ما با ارائه سنگ‌های قیمتی اصل، زیبایی را به شما هدیه می‌دهیم
            </p>
            <div className="flex justify-start">
              <a href="#" className="text-slate-300 hover:text-teal-400 transition-colors ml-3">
                <FaTelegramPlane className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-300 hover:text-teal-400 transition-colors ml-4">
                <FaWhatsapp className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-300 hover:text-teal-400 transition-colors">
                <FaInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className='mt-10'>
            <h3 className="text-lg font-semibold mb-4">لینک سریع</h3>
            <ul className="space-y-2">
              <li>
                <a href="#products" className="text-slate-300 hover:text-teal-400 transition-colors">محصولات</a>
              </li>
              <li>
                <a href="#about" className="text-slate-300 hover:text-teal-400 transition-colors">درباره ما</a>
              </li>
              <li>
                <a href="#contact" className="text-slate-300 hover:text-teal-400 transition-colors">تماس با ما</a>
              </li>
            </ul>
          </div>

          <div className="w-[200px] h-[200px] relative">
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

            <div>
              <a
                referrerPolicy="origin"
                target="_blank"
                href="https://trustseal.enamad.ir/?id=483128&Code=WJLZGbA2Pw3ISNdVsABsrIAtvl1l9bgA"
                rel="noopener noreferrer"
              >
                <img
                  referrerPolicy="origin"
                  src="https://trustseal.enamad.ir/logo.aspx?id=483128&Code=WJLZGbA2Pw3ISNdVsABsrIAtvl1l9bgA"
                  alt=""
                  style={{ cursor: 'pointer' }}
                />
              </a>
            </div>
          </div>
          
        </div>
        <div className="border-t border-gray-700/50 mt-12 pt-8 flex flex-col md:flex-row justify-center items-center" >
          <div className="flex items-center gap-2 text-gray-300 mb-4 md:mb-0" dir='ltr'>
            <span>Made with</span>
            <span>LOVE</span>
            <span>by <a href="https://www.vedadweb.ir" className='text-[#10baa7]'>VedadWeb</a> © {currentYear}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;