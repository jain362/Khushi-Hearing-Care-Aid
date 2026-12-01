"use client";

import { motion } from "framer-motion";
import { Sparkles, Clock, Check } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const ProductsShowcase = () => {
  const [isSunday, setIsSunday] = useState(false);

  useEffect(() => {
    setIsSunday(new Date().getDay() === 0);
  }, []);

  const handleWhatsAppContact = (type: string, name: string) => {
    const whatsappNumber = "919300017002";

    const message = `*${type} Inquiry*

I am interested in:
${name}

Please share price & details.`;

    window.open(
      `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  const products = [
    {
      name: "Basic Series",
      hindiName: "बेसिक सीरीज़",
      image: "/1.jpeg",
      price: "₹3500",
      color: "from-teal-500 to-cyan-500",
      bg: "from-teal-50 to-cyan-50",
      border: "border-teal-100",
      badge: "Popular",
      features: ["Standard clarity", "Durable build", "Daily use"],
    },
    {
      name: "Invisible (CIC)",
      hindiName: "अदृश्य (सीआईसी)",
      image: "/2.jpeg",
      price: "₹6500",
      color: "from-indigo-500 to-blue-500",
      bg: "from-indigo-50 to-blue-50",
      border: "border-indigo-100",
      badge: "Recommended",
      features: ["Noise reduction", "Better clarity", "Comfort fit"],
    },
    {
      name: "Normal",
      hindiName: "साधारण",
      image: "/3.jpeg",
      price: "₹999",
      color: "from-purple-500 to-fuchsia-500",
      bg: "from-purple-50 to-fuchsia-50",
      border: "border-purple-100",
      badge: "Best Value",
      features: ["Rechargeable", "Premium sound", "Advanced tech"],
    },
    {
      name: "Stander Power",
      hindiName: "स्टैंडर्ड",
      image: "/4.jpeg",
      price: "₹2100",
      originalPrice: "₹6,500",
      color: "from-amber-500 to-orange-500",
      bg: "from-amber-50 to-orange-50",
      border: "border-amber-100",
      badge: "Premium",
      features: ["Invisible design", "Custom fit", "High clarity"],
    },
  ];

  return (
    <section className="relative py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Premium Hearing Aids
          </h2>
          <p className="mt-2 text-gray-600">
            कान की मशीन – सभी प्रकार उपलब्ध
          </p>

          {isSunday && (
            <div className="inline-flex mt-4 items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-full text-sm font-semibold">
              <Sparkles className="w-4 h-4" />
              Sunday Special – Extra 5% Off
            </div>
          )}
        </div>

        {/* Products */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className={`relative rounded-3xl p-6 bg-gradient-to-br ${p.bg} border ${p.border} shadow-lg`}
            >
              {/* Badge */}
              <div
                className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold text-white rounded-full bg-gradient-to-r ${p.color}`}
              >
                {p.badge}
              </div>

              {/* Image */}
              <div className="relative h-64 md:h-72 w-full bg-white rounded-xl shadow-inner mb-6">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-contain p-2"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-center">{p.name}</h3>
              <p className="text-sm text-gray-500 text-center mb-3">
                {p.hindiName}
              </p>

              {/* Price */}
              <div className="text-center mb-4">
                {p.originalPrice && (
                  <div className="text-sm text-gray-400 line-through">
                    {p.originalPrice}
                  </div>
                )}
                <div
                  className={`text-3xl font-bold bg-gradient-to-r ${p.color} bg-clip-text text-transparent`}
                >
                  {p.price}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-2 mb-5">
                {p.features.map((f, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-sm text-gray-700"
                  >
                    <Check className="w-4 h-4 text-teal-600" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => handleWhatsAppContact("Product", p.name)}
                className={`w-full py-3 rounded-xl text-white font-bold bg-gradient-to-r ${p.color}`}
              >
                Book Consultation
              </button>
            </motion.div>
          ))}
        </div>

        {/* Notes */}
        <div className="mt-16 max-w-4xl mx-auto p-6 rounded-2xl border bg-gray-50 shadow">
          <div className="flex gap-3">
            <Clock className="w-6 h-6 text-teal-600" />
            <div className="text-sm text-gray-600">
              <p>
                <strong>Advance payment:</strong> ₹500 booking required
              </p>
              <p>
                <strong>COD:</strong> No discount available
              </p>
              <p>
                <strong>Customization:</strong> As per hearing test
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsShowcase;
