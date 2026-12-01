"use client"

import Link from 'next/link';
import { Phone, Mail, MapPin, Volume2, Award, Shield, Search, CheckCircle, Heart, ChevronDown, Building, CreditCard, Users, FileText, Stethoscope } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (section: string) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  return (
    <footer className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="relative border-t border-teal-500/30">
        <div className="container-custom">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 py-16 lg:py-20 px-4 lg:px-0">
            {/* Company Info */}
            <div className="space-y-6">
              <div className="group">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                    <div className="relative bg-gradient-to-br from-teal-400 to-cyan-500 p-3.5 rounded-2xl shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                      <Stethoscope className="h-9 w-9 text-white" />
                    </div>
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="text-[0.7rem] sm:text-[0.75rem] uppercase tracking-[0.24em] text-white font-medium">
                      Khushi Enterprises
                    </span>
                    <span className="text-[1.1rem] sm:text-[1.3rem] font-bold text-white tracking-tight">
                      Khushi Hearing Aid
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed">
                Managed by <span className="text-teal-400 font-semibold">senior journalist Shri Shailendra Shrimal</span> for 15+ years. Complete transparency in hearing aid solutions. We provide सभी कंपनियों की मशीनें with personalized consultation.
              </p>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-teal-500/40 rounded-2xl p-5 shadow-xl hover:border-teal-400/60 transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <div className="bg-teal-500/20 p-2 rounded-lg">
                      <Shield className="h-5 w-5 text-teal-400 flex-shrink-0" />
                    </div>
                    <div>
                      <p className="text-teal-400 text-xs font-bold mb-2 tracking-wide uppercase">Verification</p>
                      <p className="text-gray-200 text-xs leading-relaxed">
                        आप गूगल या यूट्यूब पर <span className="text-white font-bold">9300017002</span> सर्च कर सकते हैं या हमारी न्यूज़ वेबसाइट <span className="text-teal-400 font-bold">kpnindia.in</span> देख सकते हैं।
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-teal-500/20 p-2 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-teal-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Quick Links</h3>
              </div>
              <ul className="space-y-3">
                <li className="group">
                  <Link href="/" className="flex items-center gap-2 text-gray-300 hover:text-teal-400 transition-all duration-200 text-sm font-medium group-hover:translate-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Home
                  </Link>
                </li>
                <li className="group">
                  <Link href="/services" className="flex items-center gap-2 text-gray-300 hover:text-teal-400 transition-all duration-200 text-sm font-medium group-hover:translate-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Services / सेवाएं
                  </Link>
                </li>
                <li className="group">
                  <Link href="/about" className="flex items-center gap-2 text-gray-300 hover:text-teal-400 transition-all duration-200 text-sm font-medium group-hover:translate-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    About Us / हमारे बारे में
                  </Link>
                </li>
                <li className="group">
                  <Link href="/contact" className="flex items-center gap-2 text-gray-300 hover:text-teal-400 transition-all duration-200 text-sm font-medium group-hover:translate-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Contact / संपर्क
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-teal-500/20 p-2 rounded-lg">
                  <Heart className="h-5 w-5 text-teal-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Services / सेवाएं</h3>
              </div>
              <ul className="space-y-3">
                <li className="group">
                  <a href="/products" className="flex items-center gap-2 text-gray-300 hover:text-teal-400 transition-all duration-200 text-sm font-medium group-hover:translate-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Hearing Aids / कान की मशीन
                  </a>
                </li>
                <li className="group">
                  <a href="/products" className="flex items-center gap-2 text-gray-300 hover:text-teal-400 transition-all duration-200 text-sm font-medium group-hover:translate-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Cells & Accessories / सेल और सामान
                  </a>
                </li>
                <li className="group">
                  <a href="/products" className="flex items-center gap-2 text-gray-300 hover:text-teal-400 transition-all duration-200 text-sm font-medium group-hover:translate-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Repairing / रिपेयरिंग
                  </a>
                </li>
                <li className="group">
                  <a href="/products" className="flex items-center gap-2 text-gray-300 hover:text-teal-400 transition-all duration-200 text-sm font-medium group-hover:translate-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Programming / प्रोग्रामिंग
                  </a>
                </li>
                <li className="group">
                  <a href="/products" className="flex items-center gap-2 text-gray-300 hover:text-teal-400 transition-all duration-200 text-sm font-medium group-hover:translate-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Health Products / स्वास्थ्य उत्पाद
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-teal-500/20 p-2 rounded-lg">
                  <Award className="h-5 w-5 text-teal-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Contact Info / संपर्क</h3>
              </div>
              <div className="space-y-4">
                <div className="group flex items-start space-x-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-200">
                  <div className="bg-teal-500/20 p-2 rounded-lg group-hover:bg-teal-500/30 transition-colors">
                    <Phone className="h-4 w-4 text-teal-400 flex-shrink-0" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1 font-medium">Customer Care / ग्राहक सेवा</p>
                      <a href="tel:9300017002" className="text-white font-semibold hover:text-teal-400 transition-colors duration-200 text-sm">9300017002</a>
                  </div>
                </div>
                <div className="group flex items-start space-x-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-200">
                  <div className="bg-teal-500/20 p-2 rounded-lg group-hover:bg-teal-500/30 transition-colors">
                    <MapPin className="h-4 w-4 text-teal-400 flex-shrink-0" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1 font-medium">Store Address / पता</p>
                    <p className="text-white font-semibold text-sm leading-relaxed">स्वास्तिक नगर, महू नाका, इंदौर</p>
                  </div>
                </div>
                <div className="group flex items-start space-x-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-200">
                  <div className="bg-teal-500/20 p-2 rounded-lg group-hover:bg-teal-500/30 transition-colors">
                    <Search className="h-4 w-4 text-teal-400 flex-shrink-0" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1 font-medium">Verify Us / सत्यापन</p>
                    <a href="https://kpnindia.in" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-teal-300 transition-colors duration-200 text-sm font-semibold block">kpnindia.in</a>
                    <p className="text-gray-400 text-xs mt-1">Search "9300017002" on Google/YouTube</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="border-t border-teal-500/30 py-10 px-4 lg:px-0">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
                {[
                  { icon: Award, text: '15+ Years Experience', gradient: 'from-amber-400 to-orange-500' },
                  { icon: Shield, text: 'Journalist-Led Trust', gradient: 'from-teal-400 to-cyan-500' },
                  { icon: CheckCircle, text: 'All Brands Available', gradient: 'from-green-400 to-emerald-500' },
                  { icon: Heart, text: 'पूर्ण पारदर्शिता', gradient: 'from-pink-400 to-rose-500' }
                ].map((item, index) => (
                  <div key={index} className="group relative">
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`} />
                    <div className="relative flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-teal-500/30 rounded-xl px-5 py-3 hover:bg-white/10 hover:border-teal-400/50 transition-all duration-300 transform hover:scale-105">
                      <div className={`bg-gradient-to-br ${item.gradient} p-2 rounded-lg shadow-lg`}>
                        <item.icon className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-white">{item.text}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp Contact */}
              <a href="https://wa.me/919300017002" target="_blank" rel="noopener noreferrer" className="group relative">
                 <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-green-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                <div className="relative flex items-center gap-4 bg-gradient-to-br from-teal-500/30 to-green-500/30 backdrop-blur-md border-2 border-teal-400/50 rounded-2xl px-6 py-4 hover:border-teal-300 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                  <div className="bg-gradient-to-br from-teal-500 to-green-500 rounded-xl p-3 shadow-xl">
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893-.001-3.189-1.262-6.189-3.553-8.436" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white text-base font-bold">Chat with Khushi</p>
                    <p className="text-teal-300 text-sm font-medium">Get hearing aid advice</p>
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Sensitive Business Information - Accordion */}
          <div className="border-t border-teal-500/30 py-12 px-4 lg:px-0 bg-gradient-to-b from-transparent to-slate-950/50">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="bg-gradient-to-br from-teal-400 to-cyan-500 p-2.5 rounded-xl">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white text-center">Business Information / व्यवसाय की जानकारी</h3>
              </div>

              <div className="space-y-4">
                {/* Identity Section */}
                <div className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-md border border-teal-500/40 rounded-2xl overflow-hidden shadow-xl hover:border-teal-400/60 transition-all duration-300">
                  <button
                    onClick={() => toggleAccordion('identity')}
                    className="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors duration-200"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-teal-500/20 to-cyan-500/20 p-3 rounded-xl group-hover:from-teal-500/30 group-hover:to-cyan-500/30 transition-colors">
                        <FileText className="h-5 w-5 text-teal-400" />
                      </div>
                      <span className="text-white font-bold text-lg">Identity & Legal / पहचान और कानूनी</span>
                    </div>
                    <ChevronDown className={`h-6 w-6 text-teal-400 transition-all duration-300 ${openAccordion === 'identity' ? 'rotate-180 text-teal-300' : ''}`} />
                  </button>
                  {openAccordion === 'identity' && (
                    <div className="p-6 pt-2 border-t border-teal-500/20 bg-gradient-to-b from-transparent to-white/5 animate-in slide-in-from-top-2 duration-300">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">Owner Name / मालिक का नाम</p>
                          <p className="text-white font-bold text-base">Shailendra Shrimal</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">PAN Card</p>
                          <p className="text-white font-bold font-mono text-base">BDSPS6920H</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">Aadhaar Number</p>
                          <p className="text-white font-bold font-mono text-base">5473 7938 2387</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">Email ID</p>
                          <a href="mailto:hearing1aid@gmail.com" className="text-white hover:text-teal-300 font-bold break-all transition-colors">hearing1aid@gmail.com</a>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors md:col-span-2">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">Phone (Linked with Aadhaar & PAN)</p>
                          <a href="tel:9300017002" className="text-white hover:text-teal-300 font-bold text-base transition-colors">9300017002</a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Business Details Section */}
                <div className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-md border border-teal-500/40 rounded-2xl overflow-hidden shadow-xl hover:border-teal-400/60 transition-all duration-300">
                  <button
                    onClick={() => toggleAccordion('business')}
                    className="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors duration-200"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-teal-500/20 to-cyan-500/20 p-3 rounded-xl group-hover:from-teal-500/30 group-hover:to-cyan-500/30 transition-colors">
                        <Building className="h-5 w-5 text-teal-400" />
                      </div>
                      <span className="text-white font-bold text-lg">Business Details / व्यवसाय विवरण</span>
                    </div>
                    <ChevronDown className={`h-6 w-6 text-teal-400 transition-all duration-300 ${openAccordion === 'business' ? 'rotate-180 text-teal-300' : ''}`} />
                  </button>
                  {openAccordion === 'business' && (
                    <div className="p-6 pt-2 border-t border-teal-500/20 bg-gradient-to-b from-transparent to-white/5 animate-in slide-in-from-top-2 duration-300">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">Business Name / व्यवसाय का नाम</p>
                          <p className="text-white font-bold text-base">JAIN ELECTRONICS</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">Start Date / प्रारंभ तिथि</p>
                          <p className="text-white font-bold text-base">1st January 2006</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">Industry / उद्योग</p>
                          <p className="text-white font-bold text-base">Health & Electronics</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">Business Address / व्यवसाय का पता</p>
                          <p className="text-white font-bold text-sm leading-relaxed">1195 Swastik Nagar, Ritu Apartment, Mhow Naka, Indore, MP - 452007</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Employees Section */}
                <div className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-md border border-teal-500/40 rounded-2xl overflow-hidden shadow-xl hover:border-teal-400/60 transition-all duration-300">
                  <button
                    onClick={() => toggleAccordion('employees')}
                    className="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors duration-200"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-teal-500/20 to-cyan-500/20 p-3 rounded-xl group-hover:from-teal-500/30 group-hover:to-cyan-500/30 transition-colors">
                        <Users className="h-5 w-5 text-teal-400" />
                      </div>
                      <span className="text-white font-bold text-lg">Team / टीम</span>
                    </div>
                    <ChevronDown className={`h-6 w-6 text-teal-400 transition-all duration-300 ${openAccordion === 'employees' ? 'rotate-180 text-teal-300' : ''}`} />
                  </button>
                  {openAccordion === 'employees' && (
                    <div className="p-6 pt-2 border-t border-teal-500/20 bg-gradient-to-b from-transparent to-white/5 animate-in slide-in-from-top-2 duration-300">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="text-center p-6 bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border border-teal-500/30 rounded-xl hover:border-teal-400/50 transition-all transform hover:scale-105">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">Total Employees</p>
                          <p className="text-white font-extrabold text-4xl">5</p>
                        </div>
                        <div className="text-center p-6 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-blue-500/30 rounded-xl hover:border-blue-400/50 transition-all transform hover:scale-105">
                          <p className="text-blue-400 text-xs font-bold mb-2 uppercase tracking-wide">Male</p>
                          <p className="text-white font-extrabold text-4xl">3</p>
                        </div>
                        <div className="text-center p-6 bg-gradient-to-br from-pink-500/10 to-rose-500/10 border border-pink-500/30 rounded-xl hover:border-pink-400/50 transition-all transform hover:scale-105">
                          <p className="text-pink-400 text-xs font-bold mb-2 uppercase tracking-wide">Female</p>
                          <p className="text-white font-extrabold text-4xl">2</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Banking Section */}
                <div className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-md border border-teal-500/40 rounded-2xl overflow-hidden shadow-xl hover:border-teal-400/60 transition-all duration-300">
                  <button
                    onClick={() => toggleAccordion('banking')}
                    className="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors duration-200"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 p-3 rounded-xl group-hover:from-amber-500/30 group-hover:to-orange-500/30 transition-colors">
                        <CreditCard className="h-5 w-5 text-amber-400" />
                      </div>
                      <span className="text-white font-bold text-lg">Bank Details / बैंक विवरण</span>
                    </div>
                    <ChevronDown className={`h-6 w-6 text-teal-400 transition-all duration-300 ${openAccordion === 'banking' ? 'rotate-180 text-teal-300' : ''}`} />
                  </button>
                  {openAccordion === 'banking' && (
                    <div className="p-6 pt-2 border-t border-teal-500/20 bg-gradient-to-b from-transparent to-white/5 animate-in slide-in-from-top-2 duration-300">
                      <div className="bg-gradient-to-br from-amber-500/15 to-orange-500/15 border-2 border-amber-500/40 rounded-xl p-5 mb-5 shadow-lg">
                        <p className="text-amber-300 text-sm font-bold flex items-center gap-3">
                          <div className="bg-amber-500/30 p-2 rounded-lg">
                            <Shield className="h-5 w-5 text-amber-300" />
                          </div>
                          <span>Secure Payment Information / सुरक्षित भुगतान जानकारी</span>
                        </p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">Bank Name / बैंक का नाम</p>
                          <p className="text-white font-bold text-base">State Bank of India</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">Account Holder / खाता धारक</p>
                          <p className="text-white font-bold text-base">JAIN ELECTRONICS</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">Account Number / खाता संख्या</p>
                          <p className="text-white font-bold font-mono text-lg">31030570134</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-colors">
                          <p className="text-teal-400 text-xs font-bold mb-2 uppercase tracking-wide">IFSC Code</p>
                          <p className="text-white font-bold font-mono text-lg">SBIN0012659</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-teal-500/30 py-8 px-4 lg:px-0 bg-gradient-to-t from-slate-950 to-transparent">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
              {/* Copyright and Links */}
              <div className="flex flex-col md:flex-row items-center space-y-3 md:space-y-0 md:space-x-8 text-center">
                <p className="text-gray-400 text-sm font-medium">
                  © {currentYear} <span className="text-teal-400 font-semibold">JAIN ELECTRONICS</span> All Rights Reserved.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-6 text-sm">
                <Link href="#" className="text-gray-400 hover:text-teal-400 transition-all duration-200 font-medium hover:underline underline-offset-4">
                  Privacy Policy
                </Link>
                <Link href="#" className="text-gray-400 hover:text-teal-400 transition-all duration-200 font-medium hover:underline underline-offset-4">
                  Terms of Service
                </Link>
                <Link href="#" className="text-gray-400 hover:text-teal-400 transition-all duration-200 font-medium hover:underline underline-offset-4">
                  Return Policy
                </Link>
              </div>
            </div>

            {/* Designed By TechPotli - Kept intact as requested */}
            <div className="flex flex-col items-center space-y-2 mt-6">
              <p className="text-gray-500 text-base font-poppins">Designed By</p>
              <a
                href="https://techpotli.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-200 group"
              >
                <img
                  src="/New_Techpotli_Logo.png"
                  alt="TechPotli"
                  className="h-10 w-auto rounded-md"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;