import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import CustomBudgetBanner from './components/CustomBudgetBanner';
import WhyChooseUs from './components/WhyChooseUs';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import ImageLightbox from './components/ImageLightbox';

export default function App() {
  const [preview, setPreview] = useState(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5EE] text-[#5C4534]">
      <Navbar />
      <main className="flex-1">
        <Hero onPreviewImage={setPreview} />
        <ProductCatalog onPreviewImage={setPreview} />
        <CustomBudgetBanner onPreviewImage={setPreview} />
        <WhyChooseUs />
        <FinalCta />
      </main>
      <Footer />
      <ImageLightbox preview={preview} onClose={() => setPreview(null)} />
    </div>
  );
}
