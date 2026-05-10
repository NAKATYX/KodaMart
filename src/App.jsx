import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import TopBanner from './components/TopBanner';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Category from './pages/Category';
import Product from './pages/Product';
import Search from './pages/Search';
import About from './pages/About';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div style={{ maxWidth: 480, margin: '120px auto', textAlign: 'center', padding: '0 24px', fontFamily: "'Sora', sans-serif" }}>
      <div style={{ fontSize: 80, fontWeight: 800, color: '#FF8A00', lineHeight: 1 }}>404</div>
      <h1 style={{ fontSize: 28, fontWeight: 800, textTransform: 'lowercase', marginTop: 16 }}>nothing here yet.</h1>
      <p style={{ color: '#5F5E5A', marginTop: 8, fontSize: 16 }}>we only stock it once we've tested it.</p>
      <a href="/" style={{ display: 'inline-block', marginTop: 32, padding: '14px 28px', background: '#FF8A00', color: '#fff', borderRadius: 999, fontWeight: 800, fontSize: 15, textDecoration: 'none', textTransform: 'lowercase' }}>
        back to home
      </a>
    </div>
  );
}

function Layout() {
  return (
    <>
      <ScrollToTop />
      <TopBanner />
      <Header />
      <Routes>
        <Route path="/"              element={<Home />} />
        <Route path="/category/:cat" element={<Category />} />
        <Route path="/product/:id"   element={<Product />} />
        <Route path="/search"        element={<Search />} />
        <Route path="/about"         element={<About />} />
        <Route path="*"              element={<NotFound />} />
      </Routes>
      <Footer />
      <CartDrawer />
      <WhatsAppButton />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Layout />
      </CartProvider>
    </BrowserRouter>
  );
}
