"use client";

import { motion } from "framer-motion";
import { Users, Heart, Smile, ArrowRight } from "lucide-react";
import Link from "next/link";

const TargetAudience = () => {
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

  const audiences = [
    {
      title: "बच्चों के लिए",
      englishTitle: "For Children & Youth",
      icon: Smile,
      color: "from-cyan-500 to-blue-500",
      bgGradient: "from-cyan-50 to-blue-50",
      borderColor: "border-cyan-100",
      ageRange: "10 साल से लेकर युवाओं तक",
      description: "Age-appropriate hearing solutions from childhood through young adulthood",
      features: ["Durable design", "Easy to use", "Comfortable fit"]
    },
    {
      title: "युवाओं के लिए",
      englishTitle: "For Young Adults",
      icon: Users,
      color: "from-teal-500 to-emerald-500",
      bgGradient: "from-teal-50 to-emerald-50",
      borderColor: "border-teal-100",
      ageRange: "Active lifestyle support",
      description: "Discreet, modern solutions that fit your active lifestyle",
      features: ["Invisible options", "Rechargeable", "Bluetooth ready"]
    },
    {
      title: "वरिष्ठ नागरिकों के लिए",
      englishTitle: "For Seniors",
      icon: Heart,
      color: "from-amber-500 to-orange-500",
      bgGradient: "from-amber-50 to-orange-50",
      borderColor: "border-amber-100",
      ageRange: "दादा-दादी, नाना-नानी, काका-काकी",
      description: "Trusted hearing care with compassionate service for our respected elders",
      features: ["Easy controls", "Comfortable wear", "Simple maintenance"]
    }
  ];

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-br from-teal-200 to-cyan-200 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gradient-to-tr from-amber-200 to-orange-200 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-teal-200/50 shadow-sm mb-4">
            <Users className="w-4 h-4 text-teal-600" />
            <span className="text-sm font-semibold text-teal-700 uppercase tracking-widest">
              For Everyone
            </span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Hearing Care for{" "}
            <span className="text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text">
              All Ages
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            <span className="font-semibold text-gray-800">
              हम कस्टमर की सुनने की क्षमता (Hearing Loss) के अनुसार ही मशीन सजेस्ट करते हैं।
            </span>{" "}
            From children to seniors, personalized recommendations for every age group.
          </p>
        </motion.div>

        {/* Audience cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {audiences.map((audience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              <div className={`relative h-full p-8 rounded-[2rem] bg-gradient-to-br ${audience.bgGradient} backdrop-blur-xl border ${audience.borderColor} shadow-xl overflow-hidden transition-all duration-300 group-hover:shadow-2xl`}>
                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${audience.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                {/* Corner accent */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${audience.color} opacity-10 rounded-bl-[3rem]`} />

                <div className="relative space-y-6">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${audience.color} p-3.5 shadow-lg`}
                  >
                    <audience.icon className="w-full h-full text-white" strokeWidth={2} />
                  </motion.div>

                  {/* Title */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                      {audience.title}
                    </h3>
                    <p className="text-base text-gray-600 font-medium mb-2">
                      {audience.englishTitle}
                    </p>
                    <span className="inline-block px-3 py-1 rounded-full bg-white/60 text-xs font-semibold text-gray-700">
                      {audience.ageRange}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 text-center leading-relaxed">
                    {audience.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {audience.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-gray-700 justify-center"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${audience.color}`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleWhatsAppContact('Hearing Care', audience.englishTitle)}
                    className={`w-full py-3 px-6 rounded-xl bg-gradient-to-r ${audience.color} text-white font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group`}
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-6">
            Not sure which is right for you?{" "}
            <span className="font-semibold text-gray-800">
              Let our experts guide you.
            </span>
          </p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(13, 148, 136, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-2xl font-bold shadow-xl"
            >
              Get Personalized Consultation
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default TargetAudience;
