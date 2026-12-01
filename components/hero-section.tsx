"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { PhoneCall, Volume2, ChevronRight, ChevronLeft } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const SLIDES = [
  {
    id: 1,
    image: "/hero/1.jpg",
    subheading: "Premium Hearing Care · Indore",
    heading: {
      line1: "Your journey to",
      highlight: "better hearing",
      line2: "starts with a",
      highlight2: "calm conversation"
    },
    description: "Experience world-class audiology services with a personal touch."
  },
  {
    id: 2,
    image: "/hero/2.jpg",
    subheading: "Advanced Technology · Expert Care",
    heading: {
      line1: "Experience the joy of",
      highlight: "crystal clear sound",
      line2: "with our modern",
      highlight2: "hearing solutions"
    },
    description: "Discover our range of cutting-edge hearing aids designed to fit your lifestyle."
  },
  {
    id: 3,
    image: "/hero/3.jpg",
    subheading: "Personalized Support · Lifetime Care",
    heading: {
      line1: "Rediscover the",
      highlight: "sounds of life",
      line2: "with our dedicated",
      highlight2: "expert team"
    },
    description: "We are with you every step of the way, providing ongoing support."
  }
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSunday, setIsSunday] = useState(false);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 500], [0, 100]); // Parallax for background

  useEffect(() => {
    const now = new Date();
    setIsSunday(now.getDay() === 0);

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  const slide = SLIDES[currentSlide];
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div className="relative h-[85vh] sm:h-[90vh] min-h-[500px] sm:min-h-[600px] w-full overflow-hidden bg-gray-50 flex flex-col justify-end">

      {/* Background carousel */}
      <div className="absolute inset-0 w-full h-full z-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide}
            className="absolute inset-0 w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            style={{ y: bgY }}
          >
            <Image
              src={slide.image}
              alt="Background"
              fill
              priority={true}
              className="object-cover"
              sizes="100vw"
              quality={90}
            />
            <div className="absolute inset-0 bg-black/10" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Bottom Card - Centered */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12 md:mb-16">
        <div className="flex justify-center"> {/* Container for the card */}
          <motion.div
            layout
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/15 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 text-center border border-white/30 relative overflow-hidden max-w-4xl w-full"
          >
            {/* Decorative top accent line */}
            <div className="absolute top-0 left-8 right-8 sm:left-12 sm:right-12 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-50" />

            {/* Sunday Badge */}
            {isSunday && (
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 md:top-6 md:right-6">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 rounded-full bg-amber-50 text-amber-700 text-[10px] sm:text-xs font-bold border border-amber-100 shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                  </span>
                  SUNDAY SPECIAL
                </div>
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="space-y-4 sm:space-y-6"
              >
                {/* Subheading */}
                <div className="flex items-center justify-center gap-2">
                  <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white drop-shadow-lg" />
                  <span className="text-[10px] sm:text-xs md:text-sm font-bold tracking-widest uppercase text-white drop-shadow-lg">{slide.subheading}</span>
                </div>

                {/* Heading */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight" style={{
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.6), 0 0 20px rgba(255, 255, 255, 0.5)'
                }}>
                  <span className="block font-extrabold mb-1 text-lg sm:text-xl md:text-2xl lg:text-3xl text-white">{slide.heading.line1}</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-200 font-extrabold" style={{
                    textShadow: 'none',
                    filter: 'brightness(1.1) contrast(1.2)'
                  }}>
                    {slide.heading.highlight}
                  </span>
                  <span className="block mt-1 text-base sm:text-lg md:text-xl lg:text-2xl text-white font-semibold">
                    {slide.heading.line2}{" "}
                    <span className="text-amber-300 font-bold">{slide.heading.highlight2}</span>
                  </span>
                </h1>

                {/* Description - Short & Sweet */}
                <p className="text-white/95 max-w-2xl mx-auto text-sm sm:text-base font-medium drop-shadow-md">
                  {slide.description}
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-2">
                  <Link href="/contact">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 bg-teal-600 text-white rounded-xl text-sm sm:text-base font-bold hover:bg-teal-700 transition shadow-lg shadow-teal-600/20 flex items-center gap-2 justify-center"
                    >
                      <PhoneCall className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Start Your Journey
                    </motion.button>
                  </Link>
                  <Link href="/contact">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm sm:text-base font-semibold hover:border-teal-200 hover:bg-teal-50/50 transition flex items-center gap-2 justify-center"
                    >
                      Book a Calm Call
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide Indicators - Bottom of Card */}
            <div className="flex justify-center gap-2 mt-6 sm:mt-8">
              {SLIDES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1 sm:h-1.5 rounded-full transition-all duration-300 ${currentSlide === index ? "bg-teal-500 w-6 sm:w-8" : "bg-gray-200 w-2 hover:bg-gray-300"
                    }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation Arrows - Absolute on Card sides (visible on larger screens) */}
            <button onClick={prevSlide} className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full text-gray-400 hover:text-teal-600 hover:bg-teal-50 transition" aria-label="Previous slide">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={nextSlide} className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full text-gray-400 hover:text-teal-600 hover:bg-teal-50 transition" aria-label="Next slide">
              <ChevronRight className="w-6 h-6" />
            </button>

          </motion.div>
        </div>
      </div>

    </div>
  );
};

export default HeroSection;
