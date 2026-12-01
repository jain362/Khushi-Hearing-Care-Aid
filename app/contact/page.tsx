'use client';

import { useState } from 'react';
import Navigation from '../../components/navigation';
import Footer from '../../components/footer';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Volume2, CheckCircle, X, MessageSquare, Battery, Calendar, Star, Shield, Users, Award, Heart, Sparkles, Settings, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    inquiryType: '',
    hearingLossLevel: '',
    message: ''
  });

  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: Phone,
      title: 'फ़ोन नंबर',
      details: ['9300017002'],
      color: 'teal'
    },
    {
      icon: Mail,
      title: 'Email Address',
      details: ['hearing1aid@gmail.com'],
      color: 'cyan'
    },
    {
      icon: MapPin,
      title: 'Store Location',
      details: ['Indore, Madhya Pradesh', 'Walk-in appointments welcome'],
      color: 'indigo'
    },
    {
      icon: Clock,
      title: 'Sunday Special',
      details: ['Extra 5% discount', 'Every Sunday on advance payment'],
      color: 'amber'
    }
  ];

  const getIconColor = (color: string) => {
    const colors = {
      teal: 'bg-teal-50 text-teal-700 border border-teal-200',
      cyan: 'bg-cyan-50 text-cyan-700 border border-cyan-200',
      indigo: 'bg-indigo-50 text-indigo-700 border border-indigo-200',
      amber: 'bg-amber-50 text-amber-700 border border-amber-200'
    };
    return colors[color as keyof typeof colors] || colors.teal;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitting(false);

    // Format the message for WhatsApp with better formatting
    const whatsappMessage = `*New Hearing Aid Inquiry - Khushi Hearing Aid* 📞

*Contact Information:*
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Mobile: ${formData.mobile}

*Inquiry Details:*
Inquiry Type: ${formData.inquiryType}
Hearing Loss Level: ${formData.hearingLossLevel}

*Message:*
${formData.message}

*Sent from:* Khushi Hearing Aid Website
_श्री शैलेंद्र श्रीमाल - 15+ years trusted service_`;

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // WhatsApp number
    const whatsappNumber = '+919300017002';

    // Create WhatsApp URL
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber.replace('+', '')}&text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    // Show success popup
    setShowPopup(true);

    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      mobile: '',
      inquiryType: '',
      hearingLossLevel: '',
      message: ''
    });

    // Auto-hide popup after 5 seconds
    setTimeout(() => setShowPopup(false), 5000);
  };

  return (
    <>
      <main className="min-h-screen bg-gradient-to-b from-white via-teal-50/30 to-cyan-50/20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                radial-gradient(circle at 20% 20%, #2dd4bf 1px, transparent 1px),
                radial-gradient(circle at 80% 80%, #06b6d4 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px'
            }} />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <Navigation />

          {/* Success Popup Modal */}
          {showPopup && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-teal-100"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-teal-50 border border-teal-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Inquiry Sent Successfully!</h3>
                  <p className="text-gray-600 mb-6">
                    Your hearing aid inquiry has been formatted and WhatsApp should open with the pre-filled message.
                    We'll get back to you with product details, pricing, and recommendations.
                  </p>
                  <button
                    onClick={() => setShowPopup(false)}
                    className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                  >
                    Got it!
                  </button>
                </div>
                <button
                  onClick={() => setShowPopup(false)}
                  className="absolute top-4 right-4 text-gray-500 hover:text-teal-600 transition-colors duration-200"
                  aria-label="Close popup"
                >
                  <X className="h-6 w-6" />
                </button>
              </motion.div>
            </motion.div>
          )}

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            {/* Page Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12 lg:mb-16"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-teal-200/50 shadow-sm mb-6">
                <Volume2 className="w-4 h-4 text-teal-600" />
                <span className="text-sm font-semibold text-teal-700 uppercase tracking-widest">
                  Contact Us
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Get in Touch with{" "}
                <span className="text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text">
                  Khushi Hearing Aid
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                <span className="font-semibold text-gray-800">
                  संपर्क करें और सही सुनवाई समाधान पाएं।
                </span>
                {" "}Expert consultation, customized solutions, and complete transparency.
                Call, WhatsApp, or visit our store in Indore.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Left Column - Contact Form */}
              <div className="space-y-8">
                <div className="bg-white backdrop-blur-sm border-2 border-teal-100 rounded-[2rem] shadow-xl p-8">
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">Request Consultation & Pricing</h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors duration-200"
                          placeholder="Enter your first name"
                        />
                      </div>

                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors duration-200"
                          placeholder="Enter your last name"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors duration-200"
                        placeholder="Enter your email address"
                      />
                    </div>

                    <div>
                      <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-2">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        id="mobile"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors duration-200"
                        placeholder="Enter your mobile number"
                      />
                    </div>

                    <div>
                      <label htmlFor="inquiryType" className="block text-sm font-medium text-gray-700 mb-2">
                        Inquiry Type *
                      </label>
                      <select
                        id="inquiryType"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors duration-200"
                      >
                        <option value="">Select inquiry type</option>
                        <option value="Product Information">Product Information (मशीन की जानकारी)</option>
                        <option value="Hearing Test">Free Hearing Test (मुफ्त सुनवाई परीक्षण)</option>
                        <option value="Repair Service">Repair Service (रिपेयरिंग सेवा)</option>
                        <option value="Programming">Programming (प्रोग्रामिंग)</option>
                        <option value="Cells & Accessories">Cells & Accessories (सेल और एक्सेसरीज)</option>
                        <option value="Customization">Customization (कस्टमाइजेशन)</option>
                        <option value="Bulk Order">Bulk Order (बल्क ऑर्डर)</option>
                        <option value="Sunday Special">Sunday Special Offer (रविवार विशेष)</option>
                        <option value="General Inquiry">General Inquiry (सामान्य पूछताछ)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="hearingLossLevel" className="block text-sm font-medium text-gray-700 mb-2">
                        Hearing Loss Level (श्रवण हानि स्तर)
                      </label>
                      <select
                        id="hearingLossLevel"
                        name="hearingLossLevel"
                        value={formData.hearingLossLevel}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors duration-200"
                      >
                        <option value="">Select hearing loss level (if known)</option>
                        <option value="Mild">Mild - हल्की (26-40 dB)</option>
                        <option value="Moderate">Moderate - मध्यम (41-55 dB)</option>
                        <option value="Moderately Severe">Moderately Severe - थोड़ा गंभीर (56-70 dB)</option>
                        <option value="Severe">Severe - गंभीर (71-90 dB)</option>
                        <option value="Profound">Profound - अत्यंत गंभीर (91+ dB)</option>
                        <option value="Not Sure">Not Sure - पता नहीं (Need Audiogram Test)</option>
                      </select>
                      <p className="text-xs text-gray-500 mt-2">
                        We'll do a free audiogram test if you're not sure about your hearing loss level
                      </p>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Your Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        required
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors duration-200 resize-none"
                        placeholder="Tell us about your hearing needs: symptoms, concerns, preferred hearing aid type, budget range..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold py-4 px-6 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105'
                        }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <MessageSquare className="h-5 w-5" />
                          <span>Send Inquiry via WhatsApp</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>

                {/* Hearing Aid Consultation */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-[2rem] shadow-xl p-8 text-gray-900 border-2 border-teal-100"
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border-2 border-teal-200">
                      <Volume2 className="h-6 w-6 text-teal-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Hearing Aid Consultation</h3>
                      <p className="text-gray-600">Get expert hearing care advice</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                      <span className="text-sm">Free audiogram test (ऑडियोग्राम परीक्षण)</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                      <span className="text-sm">Customized hearing aid programming</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                      <span className="text-sm">Complete repair and service support</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                      <span className="text-sm font-semibold text-amber-700">Sunday Special: Extra 5% discount</span>
                    </div>
                  </div>

                  <a href="tel:9300017002" className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all duration-300 block text-center hover:scale-105">
                    Call for Consultation
                  </a>
                </motion.div>
              </div>

              {/* Right Column - Contact Info & Services */}
              <div className="space-y-8">
                {/* Contact Information Cards */}
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-white backdrop-blur-sm border-2 border-teal-100 rounded-[2rem] shadow-xl p-6 hover:shadow-2xl transition-all duration-300"
                    >
                      <div className="flex items-start space-x-4">
                        <div className={`p-3 rounded-xl ${getIconColor(info.color)}`}>
                          <info.icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h3>
                          <div className="space-y-1">
                            {info.details.map((detail, detailIndex) => {
                              if (info.title === 'फ़ोन नंबर' && detail.includes('+')) {
                                return (
                                  <a
                                    key={detailIndex}
                                    href={`tel:${detail}`}
                                    className="text-teal-700 hover:text-teal-600 transition-colors duration-200 font-medium"
                                  >
                                    {detail}
                                  </a>
                                );
                              } else if (info.title === 'Email Address' && detail.includes('@')) {
                                return (
                                  <a
                                    key={detailIndex}
                                    href={`mailto:${detail}`}
                                    className="text-cyan-700 hover:text-cyan-600 transition-colors duration-200 font-medium break-all"
                                  >
                                    {detail}
                                  </a>
                                );
                              } else {
                                return (
                                  <p key={detailIndex} className="text-gray-700">{detail}</p>
                                );
                              }
                            })}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Service Info */}
                <div className="bg-white/95 backdrop-blur-sm border-2 border-[#D9C4A3]/30 rounded-3xl shadow-xl p-6">
                  <h3 className="text-lg font-semibold text-[#3F3F42] mb-4 flex items-center gap-2 font-cormorant">
                    <Truck className="h-5 w-5 text-[#D9C4A3]" />
                    Delivery Information
                  </h3>
                  <div className="bg-[#F7DDE2]/30 rounded-xl h-48 flex items-center justify-center border border-[#F7DDE2]">
                    <div className="text-center">
                      <Truck className="h-12 w-12 text-[#D9C4A3] mx-auto mb-4" />
                      <p className="text-[#3F3F42] font-semibold font-cormorant">Pan India Delivery</p>
                      <p className="text-sm text-[#3F3F42] font-poppins">Fast & secure shipping nationwide</p>
                      <p className="text-sm text-[#3F3F42] mt-2 font-poppins">Based in Haryana</p>
                    </div>
                  </div>
                </div>

                {/* Wholesale Opportunity */}
                <div className="bg-gradient-to-r from-[#c2afff] to-[#F7DDE2] rounded-3xl shadow-xl p-6 text-[#3F3F42] border border-[#D9C4A3]/30">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-white/80 rounded-2xl flex items-center justify-center border border-[#D9C4A3]/30">
                      <Award className="h-6 w-6 text-[#3F3F42]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-cormorant">Wholesale Opportunity</h3>
                      <p className="text-[#3F3F42]/80 font-medium font-poppins">Become our retail partner</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-[#D9C4A3] rounded-full"></div>
                      <span className="text-sm font-poppins">Competitive wholesale pricing</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-[#D9C4A3] rounded-full"></div>
                      <span className="text-sm font-poppins">Marketing materials</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-[#D9C4A3] rounded-full"></div>
                      <span className="text-sm font-poppins">Brand authorization</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="mt-16 lg:mt-20">
              <div className="text-center mb-12 lg:mb-16">
                <h2 className="text-3xl lg:text-4xl font-bold text-[#3F3F42] mb-6 font-cormorant">Frequently Asked Questions</h2>
                <p className="text-xl text-[#3F3F42] max-w-2xl mx-auto font-poppins">Quick answers to common beauty product questions</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                <div className="bg-white/95 backdrop-blur-sm border-2 border-[#D9C4A3]/30 rounded-3xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                  <h3 className="text-lg font-semibold text-[#3F3F42] mb-3 font-cormorant">What is your delivery timeline?</h3>
                  <p className="text-[#3F3F42] font-poppins">Standard orders: 2-5 business days. Express delivery available for urgent requirements at additional cost.</p>
                </div>

                <div className="bg-white/95 backdrop-blur-sm border-2 border-[#D9C4A3]/30 rounded-3xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                  <h3 className="text-lg font-semibold text-[#3F3F42] mb-3 font-cormorant">Do you provide product samples?</h3>
                  <p className="text-[#3F3F42] font-poppins">Yes, we provide sample kits for wholesale customers. Contact us for sample availability and pricing.</p>
                </div>

                <div className="bg-white/95 backdrop-blur-sm border-2 border-[#D9C4A3]/30 rounded-3xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                  <h3 className="text-lg font-semibold text-[#3F3F42] mb-3 font-cormorant">Are your products cruelty-free?</h3>
                  <p className="text-[#3F3F42] font-poppins">Absolutely! All our beauty products are cruelty-free and not tested on animals. We're committed to ethical beauty.</p>
                </div>

                <div className="bg-white/95 backdrop-blur-sm border-2 border-[#D9C4A3]/30 rounded-3xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                  <h3 className="text-lg font-semibold text-[#3F3F42] mb-3 font-cormorant">What payment methods do you accept?</h3>
                  <p className="text-[#3F3F42] font-poppins">We accept UPI, credit/debit cards, net banking, and cash on delivery for eligible orders.</p>
                </div>

                <div className="bg-white/95 backdrop-blur-sm border-2 border-[#D9C4A3]/30 rounded-3xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                  <h3 className="text-lg font-semibold text-[#3F3F42] mb-3 font-cormorant">Do you offer returns or exchanges?</h3>
                  <p className="text-[#3F3F42] font-poppins">Yes, we have a 7-day return policy for unopened products. Please check our return policy for details.</p>
                </div>

                <div className="bg-white/95 backdrop-blur-sm border-2 border-[#D9C4A3]/30 rounded-3xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                  <h3 className="text-lg font-semibold text-[#3F3F42] mb-3 font-cormorant">How do I become a retail partner?</h3>
                  <p className="text-[#3F3F42] font-poppins">Contact us through the wholesale inquiry form. We'll guide you through the partnership process and requirements.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}