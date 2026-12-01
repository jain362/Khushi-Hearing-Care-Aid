'use client';

import Navigation from '../../components/navigation';
import Footer from '../../components/footer';
import { Target, Award, Users, Shield, Heart, Star, Lightbulb, Volume2, Sparkles, CheckCircle, Clock, Battery, Settings, Wrench, PhoneCall } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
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

  const values = [
    {
      icon: Shield,
      title: 'पूर्ण पारदर्शिता',
      description: 'Complete transparency in pricing, products, and services. No hidden charges, honest advice always.'
    },
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Your hearing health and satisfaction drive our service. Customized solutions for every customer.'
    },
    {
      icon: Award,
      title: 'Expert Knowledge',
      description: '15+ years of experience with all brands and hearing loss levels. Professional audiogram-based programming.'
    },
    {
      icon: CheckCircle,
      title: 'Quality Assurance',
      description: 'Original products from all major brands. Genuine Power One (Germany) cells and accessories.'
    }
  ];

  const whyChooseUs = [
    {
      icon: Shield,
      title: 'Journalist-Led Trust',
      description: 'श्री शैलेंद्र श्रीमाल - पत्रकारिता से जुड़े होने के कारण भरोसेमंद सेवा। 15+ years of trusted service in Indore.',
      color: 'teal'
    },
    {
      icon: Volume2,
      title: 'All Brands Available',
      description: 'सभी कंपनियों की मशीनें उपलब्ध। From Basic (₹999) to Invisible CIC (₹4,225). Customized to your hearing loss.',
      color: 'cyan'
    },
    {
      icon: Settings,
      title: 'Custom Programming',
      description: 'कान के नाप और ऑडियोग्राम के हिसाब से प्रोग्रामिंग। Precise tuning and follow-up adjustments included.',
      color: 'indigo'
    },
    {
      icon: Battery,
      title: 'Original Accessories',
      description: 'Power One (Germany) original cells, wires, receivers. Minimum 6 packets available at competitive prices.',
      color: 'amber'
    },
    {
      icon: Wrench,
      title: 'Complete Repair Service',
      description: 'सभी ब्रांड की रिपेयरिंग। Quick turnaround, genuine parts replacement, warranty support for all brands.',
      color: 'emerald'
    },
    {
      icon: Clock,
      title: 'Sunday Special Offers',
      description: 'Every Sunday: Extra 5% discount on advance payment. Plus advance payment discounts: 10-15% on 2 units.',
      color: 'pink'
    }
  ];

  const getIconColor = (color: string) => {
    const colors = {
      teal: 'bg-teal-50 text-teal-700',
      cyan: 'bg-cyan-50 text-cyan-700',
      indigo: 'bg-indigo-50 text-indigo-700',
      amber: 'bg-amber-50 text-amber-700',
      emerald: 'bg-emerald-50 text-emerald-700',
      pink: 'bg-pink-50 text-pink-700'
    };
    return colors[color as keyof typeof colors] || colors.teal;
  };

  return (
    <>
      <main className="min-h-screen relative overflow-hidden bg-gradient-to-b from-white via-teal-50/30 to-cyan-50/20">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl opacity-50"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10">
          <Navigation />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            {/* Page Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16 lg:mb-20"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-teal-200/50 shadow-sm mb-6">
                <Volume2 className="w-4 h-4 text-teal-600" />
                <span className="text-sm font-semibold text-teal-700 uppercase tracking-widest">
                  About Us
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                About{" "}
                <span className="text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text">
                  Khushi Hearing Aid
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                <span className="font-semibold text-gray-800">
                  श्री शैलेंद्र श्रीमाल - पत्रकारिता से जुड़े होने के कारण भरोसेमंद सेवा।
                </span>
                {" "}Your trusted destination for hearing aid solutions in Indore with 15+ years of experience.
                All brands available with complete transparency and expert care.
              </p>
            </motion.div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20 lg:mb-24">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  <strong>हमारा उद्देश्य:</strong> To provide affordable, high-quality hearing aid solutions 
                  customized to each customer's hearing loss level and ear measurements. We believe everyone 
                  deserves to experience better hearing and calm conversations with their loved ones.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  With 15+ years of experience and journalist-led integrity, we maintain complete transparency 
                  in pricing, products, and services. <strong>सभी कंपनियों की मशीनें उपलब्ध हैं</strong> - 
                  from basic models to invisible CIC devices, all programmed according to your audiogram.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <Lightbulb className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  <strong>हमारा विज़न:</strong> To become Indore's most trusted hearing care provider, 
                  recognized for honest service, expert programming, and genuine products. We envision a 
                  community where hearing loss is never a barrier to communication and happiness.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  <strong>पूर्ण पारदर्शिता</strong> (Complete Transparency) is our core principle. No hidden charges, 
                  no false promises - just honest advice from a journalist-led business you can trust for life.
                </p>
              </motion.div>
            </div>

            {/* Company Values */}
            <div className="mb-20 lg:mb-24">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Core Values</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  These fundamental principles guide our service delivery, product selection, and 
                  commitment to helping you hear better and live happier.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center group"
                  >
                    <div className="w-20 h-20 bg-white backdrop-blur-sm rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg border-2 border-teal-100 group-hover:shadow-2xl group-hover:border-teal-200 transition-all duration-500">
                      <value.icon className="h-10 w-10 text-teal-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-teal-600 transition-colors duration-300">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="mb-20 lg:mb-24">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose Khushi Hearing Aid?</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Discover what sets us apart as Indore's trusted hearing care provider with 15+ years of experience.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {whyChooseUs.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white backdrop-blur-sm rounded-[2rem] p-8 border-2 border-teal-100/50 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group"
                  >
                    <div className={`inline-flex p-4 rounded-2xl mb-6 border ${getIconColor(feature.color)} group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-teal-600 transition-colors duration-300">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-[2rem] p-12 shadow-2xl border border-teal-100">
                <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-gray-900">Ready to Experience Better Hearing?</h2>
                <p className="text-gray-600 text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
                  <strong>Your journey to calm conversation starts here.</strong>
                  {" "}Get customized hearing aid solutions with complete transparency. 
                  सभी कंपनियों की मशीनें • Original Accessories • Expert Programming
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(13, 148, 136, 0.3)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleWhatsAppContact('About Us', 'General Inquiry')}
                    className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl inline-flex items-center justify-center gap-2"
                  >
                    <PhoneCall className="w-5 h-5" />
                    WhatsApp Inquiry
                  </motion.button>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="tel:9300017002"
                    className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold border-2 border-teal-200 shadow-lg hover:bg-gray-50 transition-all inline-flex items-center justify-center gap-2"
                  >
                    Call: 9300017002
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}