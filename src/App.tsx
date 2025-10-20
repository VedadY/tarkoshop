import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import './index.css';
import "@fontsource/el-messiri";
import { CartProvider } from './contexts/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300 font-elmessiri">
        <Navbar />
        <main>
          <Hero />
          <Products />
          <About />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </CartProvider>

  );
}

export default App;