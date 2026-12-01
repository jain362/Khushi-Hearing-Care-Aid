import Navigation from "../components/navigation";
import HeroSection from "../components/hero-section";
import ProductsShowcase from "../components/products-showcase";
import TargetAudience from "../components/target-audience";
import ServicesSection from "../components/services-section";
import SpecialHealthProduct from "../components/special-health-product";
import TestimonialsSection from "../components/testimonials-section";
import Footer from "../components/footer";
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="kh-shell">
      <Navigation />
      <HeroSection />
      <ProductsShowcase />
      <TargetAudience />
      <ServicesSection />
      {/* Image Showcase Section */}


      <SpecialHealthProduct />
      <SpecialHealthProduct />

      {/* Brand Strap */}
      <div className="w-full py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <img
            src="/strap.png"
            alt="Our Brands"
            className="w-full h-auto object-contain hover:scale-[1.01] transition-transform duration-500"
          />
        </div>
      </div>

      <TestimonialsSection />
      <Footer />
    </main>
  );
}
