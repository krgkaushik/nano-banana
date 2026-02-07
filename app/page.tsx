"use client";
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { products } from '@/data/products';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductBottleScroll from '@/components/ProductBottleScroll';
import ProductDetails from '@/components/ProductDetails';
import Freshness from '@/components/Freshness';
import BuyNow from '@/components/BuyNow';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const product = products[currentIndex];

  useEffect(() => {
    // Reset scroll
    window.scrollTo({ top: 0, behavior: "instant" });

    // Update theme gradient
    document.documentElement.style.setProperty('--product-gradient', product.gradient);
  }, [currentIndex, product]);

  const nextProduct = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevProduct = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  return (
    <main className="min-h-screen font-sans selection:bg-orange-500 selection:text-white">
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.div
          key={product.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Hero / Bottle Scroll Section */}
          <ProductBottleScroll product={product} />

          {/* Content Sections */}
          <div className="relative z-10 bg-white/50 backdrop-blur-3xl">
            <ProductDetails product={product} />
            <Freshness product={product} />
            <BuyNow product={product} />

            {/* Next Flavor Call to Action */}
            <div className="py-24 flex justify-center">
              <button onClick={nextProduct} className="relative group cursor-pointer border-none bg-transparent p-0">
                <div className="absolute inset-0 bg-linear-to-r from-orange-500 to-pink-500 transform skew-x-12 translate-x-2 translate-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                <div className="relative bg-black text-white px-16 py-8 transform -skew-x-12 hover:-translate-y-1 hover:-translate-x-1 transition-transform border-2 border-transparent">
                  <span className="block transform skew-x-12 font-black text-3xl tracking-tighter uppercase">
                    Next Model
                  </span>
                </div>
              </button>
            </div>

            <Footer />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevProduct}
        className="fixed top-1/2 left-4 z-40 p-4 rounded-full bg-black/5 hover:bg-black/20 backdrop-blur-lg transition-all text-white/50 hover:text-white hidden md:flex items-center justify-center group"
      >
        <ChevronLeft size={32} className="group-hover:-translate-x-1 transition-transform" />
      </button>
      <button
        onClick={nextProduct}
        className="fixed top-1/2 right-4 z-40 p-4 rounded-full bg-black/5 hover:bg-black/20 backdrop-blur-lg transition-all text-white/50 hover:text-white hidden md:flex items-center justify-center group"
      >
        <ChevronRight size={32} className="group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Bottom Pill Navigation */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-black/80 backdrop-blur-md rounded-full p-2 flex gap-2 shadow-2xl border border-white/10">
        {products.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => setCurrentIndex(idx)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${idx === currentIndex
              ? 'bg-white text-black shadow-lg'
              : 'text-gray-400 hover:text-white'
              }`}
          >
            {p.name}
          </button>
        ))}
      </div>
    </main>
  );
}
