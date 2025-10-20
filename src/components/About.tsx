import React from 'react';
import { Shield, Globe, Award, Truck } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: <Shield className="h-10 w-10 text-teal-500" />,
      title: "تنوع گسترده محصولات",
      description: "مجموعه‌ای متنوع از انواع سنگ‌های قیمتی و نیمه‌قیمتی با کیفیت بالا در دسترس شماست تا مطابق با نیاز و سلیقه مشتریانتان انتخاب کنید."
    },
    {
      icon: <Globe className="h-10 w-10 text-teal-500" />,
      title: "منبع‌ یابی اخلاقی",
      description: "ما مستقیماً با معادن و تامین‌کنندگان اخلاقی همکاری می‌کنیم تا شیوه‌های تامین مسئولانه را تضمین کنیم."
    },
    {
      icon: <Award className="h-10 w-10 text-teal-500" />,
      title: "پشتیبانی تخصصی",
      description: "تیم مشاوره و پشتیبانی ما آماده پاسخگویی به سوالات و ارائه راهنمایی تخصصی برای خرید عمده و انتخاب بهترین سنگ‌هاست."
    },
    {
      icon: <Truck className="h-10 w-10 text-teal-500" />,
      title: "ارسال به سراسر ایران",
      description: "ما گزینه‌های حمل و نقل ایمن و بیمه شده را برای تحویل ایمن فیروزه شما در هر کجای ایران ارائه می‌دهیم."
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-6 text-center">
          درباره ما
        </h2>
        <p className="text-lg text-slate-300 mb-8 text-right">
        تارکو شاپ تخصصی‌ترین مرکز فروش عمده سنگ‌های قیمتی و نیمه‌قیمتی است. ما با همکاری مستقیم با معادن معتبر و تامین‌کنندگان حرفه‌ای، بهترین کیفیت‌ها را با قیمت‌های رقابتی و مناسب برای فروش عمده ارائه می‌دهیم.
هدف ما ایجاد بستری مطمئن و سریع برای کسب‌وکارها، جواهرسازان و فروشندگان است تا بتوانند با اطمینان کامل، سنگ‌های با ارزش و اصل را در حجم بالا تهیه کنند.
با ما همراه باشید تا تجارت سنگ‌های قیمتی را به سطحی بالاتر ببرید.
        </p>
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-12 lg:mb-0">
            <div className="relative">
              <img
                src="images/about.png"
                alt="Turquoise mine"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-8 -right-8 hidden lg:block">
                <img
                  src="images/smallimg.jpg"
                  alt="Turquoise stones"
                  className="w-48 h-48 object-cover rounded-lg shadow-xl"
                />
              </div>
            </div>
          </div>

          <div className='text-right'>
            <div className="grid grid-cols-1 sm:grid-cols-1 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start bg-slate-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="mr-4">
                    <h3 className="text-lg font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-slate-300" dir='rtl'>
                      {feature.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    {feature.icon}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;