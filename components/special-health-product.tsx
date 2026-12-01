"use client";

import { motion } from "framer-motion";
import { Shield, CheckCircle, Lock, ArrowRight } from "lucide-react";
import Link from "next/link";

const SpecialHealthProduct = () => {
  // WhatsApp contact handler
  const handleWhatsAppContact = (type: string, name: string) => {
    const whatsappNumber = '+919300017002';

    const whatsappMessage = 
`*${type} Inquiry* 📩

Hello Team,
I am interested in the following service:

✅ ${name}

Please share more details about the process, pricing, and availability.

Thanks & Regards`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber.replace('+', '')}&text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-white via-slate-50/30 to-white">
      {/* Subtle medical-themed background */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #2dd4bf 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Medical disclaimer-style container */}
          <div className="relative p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-br from-white via-teal-50/20 to-cyan-50/20 backdrop-blur-xl border border-gray-200/60 shadow-2xl overflow-hidden">
            {/* Corner medical accent */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-teal-400/10 to-transparent rounded-br-[3rem]" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-cyan-400/10 to-transparent rounded-tl-[3rem]" />

            <div className="relative space-y-8">
              {/* Header with medical badge */}
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-teal-200/50 shadow-sm mb-6"
                >
                  <Shield className="w-4 h-4 text-teal-600" />
                  <span className="text-sm font-semibold text-teal-700 uppercase tracking-widest">
                    Specialized Health Treatment
                  </span>
                </motion.div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Effective Treatment for{" "}
                  <span className="text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text">
                    Piles & Hemorrhoids
                  </span>
                </h2>
                
                <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                  पाइल्स और मस्से की अचूक और गारंटीड दवाई
                </p>
              </div>

              {/* Key benefits - medical tone */}
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  {
                    icon: CheckCircle,
                    title: "Proven Results",
                    subtitle: "गारंटीड असर",
                    description: "Clinically effective formulation"
                  },
                  {
                    icon: Shield,
                    title: "No Surgery Needed",
                    subtitle: "ऑपरेशन की ज़रूरत नहीं",
                    description: "Many surgeries prevented"
                  },
                  {
                    icon: Lock,
                    title: "Nominal Pricing",
                    subtitle: "कीमत बहुत नॉमिनल (कम) है",
                    description: "Affordable and accessible care"
                  }
                ].map((benefit, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="p-6 rounded-2xl bg-white/60 backdrop-blur-sm border border-gray-200/50 shadow-md hover:shadow-lg transition-shadow"
                  >
                    <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 p-2.5 shadow-md">
                      <benefit.icon className="w-full h-full text-white" strokeWidth={2} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1 text-center">
                      {benefit.title}
                    </h3>
                    <p className="text-sm font-medium text-gray-600 mb-2 text-center">
                      {benefit.subtitle}
                    </p>
                    <p className="text-xs text-gray-500 text-center">
                      {benefit.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Medical statement */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100/50">
                <p className="text-center text-sm text-gray-700 leading-relaxed">
                  <strong className="text-gray-900">Proven Impact:</strong>{" "}
                  <span className="font-semibold text-teal-700">
                    हमने कई ग्राहकों के ऑपरेशन रुकवा दिए हैं। हमारी दवाई लेने के बाद ऑपरेशन की जरूरत नहीं पड़ती है।
                  </span>
                  {" "}We have helped many clients avoid surgery through our effective medication. 
                  Several scheduled operations have been successfully prevented.
                </p>
              </div>

              {/* Privacy-focused CTA */}
              <div className="text-center space-y-4">
                <p className="text-sm text-gray-600">
                  Discreet consultation available. Your privacy is our priority.
                </p>
                
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(13, 148, 136, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleWhatsAppContact('Private Health Treatment', 'Piles & Hemorrhoids Treatment')}
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-2xl font-bold shadow-xl"
                >
                  <Lock className="w-5 h-5" />
                  <span>Request Private Consultation</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <p className="text-xs text-gray-500">
                  All inquiries handled with complete confidentiality
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SpecialHealthProduct;
