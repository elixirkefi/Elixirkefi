import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Footer, WhatsAppFloat } from '@/components/Layout';
import Home from '@/pages/Home';
import Products from '@/pages/Products';
import Contact from '@/pages/Contact';
import Admin from '@/pages/Admin';
import { supabase, type Banner } from '@/lib/supabase';
import { useProducts, useSettings } from '@/hooks/useSiteData';

function Site() {
  const settings = useSettings();
  const { products, loading, error, reload } = useProducts();
  const [banners, setBanners] = useState<Banner[]>([]);

  const reloadBanners = () => {
    supabase
      .from('banners')
      .select('*')
      .order('sort_order')
      .then(({ data }) => setBanners(data ?? []));
  };

  useEffect(() => {
    reloadBanners();
  }, []);

  return (
    <BrowserRouter>
      <Navbar settings={settings} />
      <main>
        <Routes>
          <Route path="/" element={<Home settings={settings} />} />
          <Route path="/products" element={<Products settings={settings} />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/admin"
            element={
              <Admin
                products={products}
                productsLoading={loading}
                productsError={error}
                banners={banners}
                settings={settings}
                reload={() => {
                  reload();
                  reloadBanners();
                }}
              />
            }
          />
        </Routes>
      </main>
      <Footer settings={settings} />
      <WhatsAppFloat settings={settings} />
    </BrowserRouter>
  );
}

export default function App() {
  return <Site />;
}
