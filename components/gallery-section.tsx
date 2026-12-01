'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building, X, ChevronLeft, ChevronRight, Play, Pause, Eye, Bed, GraduationCap, Star, Link } from 'lucide-react';

const furnitureProducts = [
  {
    id: 1,
    src: '/services/2.jpg',
    alt: 'Premium Hospital Patient Bed',
    title: 'Hospital Patient Beds',
    description: 'Ergonomic design with adjustable features for patient comfort and safety',
    category: 'hospital',
    color: 'from-cyan-500 to-blue-500',
    features: ['Adjustable Height', 'Safety Rails', 'Easy Mobility']
  },
  {
    id: 2,
    src: '/services/1.jpg',
    alt: 'Classroom Student Desks',
    title: 'School Classroom Desks',
    description: 'Durable and comfortable student desks for optimal learning environment',
    category: 'school',
    color: 'from-green-500 to-emerald-500',
    features: ['Ergonomic Design', 'Durable Material', 'Easy Maintenance']
  },
  {
    id: 3,
    src: '/services/3.jpg',
    alt: 'Hospital Waiting Area',
    title: 'Waiting Area Furniture',
    description: 'Comfortable and durable seating for hospital waiting areas',
    category: 'hospital',
    color: 'from-purple-500 to-pink-500',
    features: ['Comfort Focused', 'Stackable Design', 'Easy Cleaning']
  }
];

export default function ProductGallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'hospital' | 'school'>('all');

  // Filter products based on category
  const filteredProducts = activeCategory === 'all'
    ? furnitureProducts
    : furnitureProducts.filter(product => product.category === activeCategory);

  const handleWhatsAppContact = (type: string, name: string) => {
    const whatsappNumber = '+919300017002';

    const whatsappMessage =
      `*Furniture Inquiry* 🏢

            Hello Khushi Hearing Aid Team,
            I am interested in your furniture services:

            ✅ ${name}

            Please share more details about pricing, customization options, and delivery timelines.

            Looking forward to your response.

            Best Regards`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber.replace('+', '')}&text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-play carousel
  useEffect(() => {
    if (!isPlaying || filteredProducts.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredProducts.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying, filteredProducts.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredProducts.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredProducts.length) % filteredProducts.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const openLightbox = (productId: number) => {
    setSelectedProduct(productId);
  };

  const closeLightbox = () => {
    setSelectedProduct(null);
  };

  const getCategoryIcon = (category: string) => {
    return category === 'hospital' ? <Bed className="w-4 h-4" /> : <GraduationCap className="w-4 h-4" />;
  };

  const getCategoryColor = (category: string) => {
    return category === 'hospital' ? 'text-cyan-400' : 'text-green-400';
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-100/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gray-100/40 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Building className="w-6 h-6 text-cyan-600" />
            <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Our Products</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gray-900">Premium Furniture</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Gallery
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Explore our extensive range of high-quality hospital and school furniture,
            designed for durability, comfort, and functionality in institutional environments.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 border border-gray-200 shadow-lg">
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'All Products', icon: <Star className="w-4 h-4" /> },
                { key: 'hospital', label: 'Hospital Furniture', icon: <Bed className="w-4 h-4" /> },
                { key: 'school', label: 'School Furniture', icon: <GraduationCap className="w-4 h-4" /> }
              ].map((category) => (
                <button
                  key={category.key}
                  onClick={() => {
                    setActiveCategory(category.key as any);
                    setCurrentIndex(0);
                  }}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${activeCategory === category.key
                    ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/25'
                    : 'text-gray-600 hover:text-cyan-600 hover:bg-cyan-50'
                    }`}
                >
                  {category.icon}
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Carousel Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          {/* Carousel */}
          <div className="relative h-[500px] md:h-[600px] overflow-hidden rounded-3xl bg-white shadow-2xl border border-gray-200">
            {/* Carousel Track */}
            <motion.div
              className="flex h-full"
              animate={{
                x: isMobile
                  ? `-${currentIndex * 100}%`
                  : `-${currentIndex * (100)}%`
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className={`flex-shrink-0 h-full p-6 cursor-pointer ${isMobile ? 'w-full' : 'w-full'
                    }`}
                  onClick={() => openLightbox(product.id)}
                >
                  <div className={`relative w-full h-full rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br ${product.color}/10 backdrop-blur-sm border border-gray-300 hover:border-cyan-500/50 transition-all duration-500 group`}>
                    {/* Product Image */}
                    <div className="w-full h-3/4 relative overflow-hidden">
                      <img
                        src={product.src}
                        alt={product.alt}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          target.nextElementSibling!.classList.remove('hidden');
                        }}
                      />
                      {/* Fallback for missing images */}
                      <div className={`hidden w-full h-full bg-gradient-to-br ${product.color} flex items-center justify-center`}>
                        <Building className="w-20 h-20 text-white/80" />
                      </div>

                      {/* Category Badge */}
                      <div className={`absolute top-4 left-4 flex items-center gap-2 px-3 py-2 rounded-full backdrop-blur-sm ${product.category === 'hospital' ? 'bg-cyan-500/90' : 'bg-green-500/90'
                        } text-white text-sm font-medium`}>
                        {getCategoryIcon(product.category)}
                        {product.category === 'hospital' ? 'Hospital' : 'School'}
                      </div>

                      {/* Overlay on Hover */}
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <motion.div
                          initial={{ scale: 0 }}
                          whileHover={{ scale: 1 }}
                          className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm"
                        >
                          <Eye className="w-8 h-8 text-cyan-600" />
                        </motion.div>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-6 transform translate-y-0 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{product.title}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2">
                        {product.features.map((feature, idx) => (
                          <span
                            key={idx}
                            className="inline-block px-2 py-1 bg-cyan-100 text-cyan-700 text-xs rounded-md font-medium"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white hover:text-cyan-600 transition-all duration-300 group shadow-lg border border-gray-200 hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white hover:text-cyan-600 transition-all duration-300 group shadow-lg border border-gray-200 hover:scale-110"
            >
              <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>

            {/* Play/Pause Button */}
            <button
              onClick={togglePlayPause}
              className="absolute top-6 right-6 z-20 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white hover:text-cyan-600 transition-all duration-300 group shadow-lg border border-gray-200"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 group-hover:scale-110 transition-transform" />
              ) : (
                <Play className="w-5 h-5 ml-0.5 group-hover:scale-110 transition-transform" />
              )}
            </button>

            {/* Progress Bar */}
            <div className="absolute bottom-6 left-6 right-6 z-20">
              <div className="w-full bg-gray-200/80 rounded-full h-2">
                <motion.div
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full"
                  animate={{ width: `${((currentIndex + 1) / filteredProducts.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center items-center gap-3 mt-8">
            {filteredProducts.slice(0, Math.min(filteredProducts.length, 8)).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 ${index === currentIndex
                  ? 'w-10 h-3 bg-cyan-500 rounded-full shadow-lg shadow-cyan-500/25'
                  : 'w-3 h-3 bg-gray-300 rounded-full hover:bg-gray-400 hover:scale-110'
                  }`}
              />
            ))}
            {filteredProducts.length > 8 && (
              <span className="text-gray-500 text-sm ml-3">+{filteredProducts.length - 8} more</span>
            )}
          </div>

          {/* Carousel Info */}
          <div className="text-center mt-6">
            <p className="text-gray-600 text-base">
              Showing <span className="text-cyan-600 font-semibold">{currentIndex + 1}</span> of{' '}
              <span className="text-cyan-600 font-semibold">{filteredProducts.length}</span> products
              {activeCategory !== 'all' && (
                <span className="text-gray-500"> in {activeCategory} category</span>
              )}
            </p>
          </div>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <div className="relative max-w-6xl w-full max-h-[90vh] overflow-auto">
                {/* Close Button */}
                <button
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Product Details */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white rounded-3xl overflow-hidden"
                >
                  {(() => {
                    const currentProduct = furnitureProducts.find(product => product.id === selectedProduct);
                    return currentProduct ? (
                      <div className="grid md:grid-cols-2 gap-8">
                        {/* Product Image */}
                        <div className="relative h-auto md:h-full">
                          <img
                            src={currentProduct.src}
                            alt={currentProduct.alt}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              target.nextElementSibling!.classList.remove('hidden');
                            }}
                          />
                          <div className={`hidden w-full h-full bg-gradient-to-br ${currentProduct.color} flex items-center justify-center`}>
                            <Building className="w-24 h-24 text-white/80" />
                          </div>

                          {/* Category Badge */}
                          <div className={`absolute top-4 left-4 flex items-center gap-2 px-4 py-2 rounded-full ${currentProduct.category === 'hospital' ? 'bg-cyan-500' : 'bg-green-500'
                            } text-white font-medium`}>
                            {getCategoryIcon(currentProduct.category)}
                            {currentProduct.category === 'hospital' ? 'Hospital Furniture' : 'School Furniture'}
                          </div>
                        </div>

                        {/* Product Info */}
                        <div className="p-8">
                          <h3 className="text-3xl font-bold text-gray-900 mb-4">{currentProduct.title}</h3>
                          <p className="text-gray-600 text-lg mb-6 leading-relaxed">{currentProduct.description}</p>

                          {/* Features */}
                          <div className="mb-8">
                            <h4 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {currentProduct.features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3">
                                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                                  <span className="text-gray-700 font-medium">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* CTA Buttons */}
                          <div className="flex flex-col sm:flex-row gap-4">
                            <button
                              onClick={() => handleWhatsAppContact(currentProduct.category, currentProduct.title)}
                              className="flex-1 bg-cyan-600 text-white py-3 px-2 rounded-xl font-semibold hover:bg-cyan-700 transition-colors duration-300"
                            >
                              Inquiry via WhatsApp
                            </button>
                            <a href="/contact" className="flex-1 bg-cyan-600 text-white py-3 px-2 rounded-xl font-semibold hover:bg-cyan-700 text-center">
                              Contact Us
                            </a>
                          </div>
                        </div>
                      </div>
                    ) : null;
                  })()}
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl p-8 text-white shadow-2xl shadow-cyan-600/25">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Transform Your Institutional Space?
            </h3>
            <p className="text-cyan-100 text-lg mb-6 max-w-2xl mx-auto">
              Get customized furniture solutions for your hospital or school.
              Our experts will help you create the perfect environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-cyan-600 px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <Building className="w-5 h-5" />
                Get Free Consultation
              </a>
              <a
                href="tel:9300017002"
                className="inline-flex items-center justify-center gap-2 bg-cyan-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-cyan-800 transition-all duration-300 hover:scale-105"
              >
                Call: 9300017002
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}