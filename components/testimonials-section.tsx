'use client';

import { Star, Quote, Heart, Sparkles, Award } from 'lucide-react';
import { motion, easeOut } from 'framer-motion';

const TestimonialsSection = () => {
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

  const testimonials = [
    {
      id: 1,
      name: 'राजेश वर्मा',
      position: 'Retired Teacher',
      rating: 5,
      feedback: 'शैलेंद्र जी की सलाह और सेवा बहुत अच्छी है। मशीन की क्वालिटी उत्कृष्ट है और कीमत भी उचित। अब मैं अपने परिवार के साथ आराम से बात कर पाता हूं। 15 साल का अनुभव दिखता है।',
      category: 'seniors',
      project: 'Basic Series Hearing Aid'
    },
    {
      id: 2,
      name: 'Meera Patel',
      position: 'Homemaker',
      rating: 5,
      feedback: 'The invisible CIC model is amazing! Nobody can tell I\'m wearing a hearing aid. The sound quality is crystal clear and programming was done perfectly according to my audiogram. Very happy with the service.',
      category: 'invisible',
      project: 'Invisible CIC Hearing Aid'
    },
    {
      id: 3,
      name: 'अनिल कुमार',
      position: 'Business Owner',
      rating: 5,
      feedback: 'पत्रकारिता से जुड़े होने के कारण शैलेंद्र जी पर पूरा भरोसा है। Sunday के दिन एक्स्ट्रा 5% डिस्काउंट मिला। ऑरिजिनल सेल भी उपलब्ध कराते हैं। बहुत अच्छी सर्विस!',
      category: 'standard',
      project: 'Standard Series with Accessories'
    },
    {
      id: 4,
      name: 'Sunita Sharma',
      position: 'Senior Citizen',
      rating: 5,
      feedback: 'दादी के लिए मशीन ली। बहुत आसानी से चलती है और आरामदायक है। रिपेयरिंग की सुविधा भी उपलब्ध है। Khushi Hearing Aid का पूरा परिवार खुश है। धन्यवाद!',
      category: 'seniors',
      project: 'Senior Citizen Care Package'
    },
    {
      id: 5,
      name: 'Vikram Singh',
      position: 'Young Professional',
      rating: 5,
      feedback: 'Rechargeable hearing aid is perfect for my active lifestyle. Programming is spot-on, and the Bluetooth connectivity is a game changer. Great advice from a journalist-led business you can trust!',
      category: 'youth',
      project: 'Rechargeable Advance Series'
    },
    {
      id: 6,
      name: 'प्रीति देशपांडे',
      position: 'Parent',
      rating: 5,
      feedback: '10 साल के बेटे के लिए मशीन ली। बहुत टिकाऊ और comfortable है। All brands available हैं और customization भी सही से हुई। कोई भी form भरने की जरूरत नहीं, सिर्फ 3 मिनट में setup! Excellent!',
      category: 'children',
      project: 'Children\'s Hearing Aid Solution'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${
          index < rating ? 'text-amber-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      seniors: <Heart className="h-6 w-6" />,
      invisible: <Award className="h-6 w-6" />,
      standard: <Star className="h-6 w-6" />,
      youth: <Sparkles className="h-6 w-6" />,
      children: <Heart className="h-6 w-6" />
    };
    return icons[category as keyof typeof icons] || <Sparkles className="h-6 w-6" />;
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      seniors: 'from-amber-500 to-orange-500',
      invisible: 'from-teal-500 to-cyan-500',
      standard: 'from-indigo-500 to-purple-500',
      youth: 'from-cyan-500 to-blue-500',
      children: 'from-teal-500 to-emerald-500'
    };
    return colors[category as keyof typeof colors] || 'from-teal-500 to-cyan-500';
  };

  const getCategoryBadge = (category: string) => {
    const badges = {
      seniors: { text: 'Senior Care', color: 'bg-amber-50 text-amber-700 border-amber-200' },
      invisible: { text: 'Invisible CIC', color: 'bg-teal-50 text-teal-700 border-teal-200' },
      standard: { text: 'Standard Series', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
      youth: { text: 'Youth Care', color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
      children: { text: 'Children Care', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
    };
    return badges[category as keyof typeof badges] || badges.invisible;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeOut
      }
    }
  };

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-white via-teal-50/30 to-cyan-50/20">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200/30 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-cyan-200/30 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl opacity-50"></div>
      </div>
      
      {/* Geometric Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, #2dd4bf 1px, transparent 1px),
            radial-gradient(circle at 80% 80%, #06b6d4 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-teal-200/50 shadow-sm mb-4">
              <Award className="w-4 h-4 text-teal-600" />
              <span className="text-sm font-semibold text-teal-700 uppercase tracking-widest">
                Customer Testimonials
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Trusted by{" "}
              <span className="text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text">
                Thousands of Happy Customers
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              <span className="font-semibold text-gray-800">
                15+ years of journalist-led trust and transparency.
              </span>{" "}
              Hear from our satisfied customers about their life-changing experiences with Khushi Hearing Aid.
            </p>
        </motion.div>

          {/* Testimonials Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          >
            {testimonials.map((testimonial) => {
              const categoryBadge = getCategoryBadge(testimonial.category);
              
              return (
                <motion.div key={testimonial.id} variants={itemVariants} className="group">
                  <div className="relative h-full bg-white/95 backdrop-blur-sm rounded-[2rem] p-8 border-2 border-teal-100/50 shadow-xl hover:shadow-2xl hover:border-teal-200/60 transition-all duration-500 transform group-hover:-translate-y-2">
                    {/* Category Badge */}
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 border ${categoryBadge.color} font-poppins`}>
                      {getCategoryIcon(testimonial.category)}
                      {categoryBadge.text}
                    </div>

                    {/* Stars Rating */}
                    <div className="flex gap-1 mb-4">
                      {renderStars(testimonial.rating)}
                    </div>

                    {/* Quote Icon */}
                    <div className="mb-6">
                      <Quote className="h-10 w-10 text-teal-500 opacity-30" />
                    </div>

                    {/* Feedback */}
                    <p className="text-gray-700 leading-relaxed mb-8 text-base line-clamp-5 group-hover:line-clamp-none transition-all duration-300">
                      "{testimonial.feedback}"
                    </p>

                    {/* Project Info */}
                    <div className="mb-6 p-4 bg-teal-50/50 rounded-xl border border-teal-100">
                      <p className="text-sm text-gray-600 font-medium">Product Experience:</p>
                      <p className="text-gray-900 font-semibold">{testimonial.project}</p>
                    </div>

                    {/* Customer Info */}
                    <div className="flex items-center space-x-4 pt-6 border-t border-gray-200">
                      <div className={`w-14 h-14 bg-gradient-to-r ${getCategoryColor(testimonial.category)} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                        {getCategoryIcon(testimonial.category)}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 text-lg group-hover:text-teal-600 transition-colors duration-300">
                          {testimonial.name}
                        </h4>
                        <p className="text-gray-600 text-sm">{testimonial.position}</p>
                      </div>
                    </div>

                    {/* Hover Effect Elements */}
                    <div className="absolute top-4 right-4 w-2 h-2 bg-teal-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute bottom-4 left-4 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-[2rem] p-8 lg:p-12 shadow-2xl border border-teal-100">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-gray-900">
                Ready to Experience Better Hearing?
              </h3>
              <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of satisfied customers. Discover why Khushi Hearing Aid is the trusted choice for hearing care solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(13, 148, 136, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleWhatsAppContact('General', 'Hearing Aid Consultation')}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl"
                >
                  <Sparkles className="w-5 h-5" />
                  WhatsApp Inquiry
                </motion.button>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="tel:+919300017002"
                  className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold border-2 border-teal-200 shadow-lg hover:bg-gray-50 transition-all"
                >
                  Call: 9300017002
                </motion.a>
              </div>
            </div>
          </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;