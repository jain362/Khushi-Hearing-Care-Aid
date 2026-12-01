'use client';

import Navigation from '../../components/navigation';
import Footer from '../../components/footer';
import ServicesSection from '@/components/services-section';
import ProductsShowcase from '@/components/products-showcase';
import Image from 'next/image';

export default function ServicesPage() {
  return (
    <>
      <main className="min-h-screen relative overflow-hidden bg-gradient-to-b from-white via-teal-50/30 to-cyan-50/20">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl opacity-60" />
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl opacity-50" />
        </div>

        {/* Content */}
        <div className="relative z-10">
          <Navigation />
          <ProductsShowcase />



          <ServicesSection />
        </div>
      </main>

      <Footer />
    </>
  );
}
