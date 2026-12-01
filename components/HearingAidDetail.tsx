"use client";

import React, { useEffect } from "react";
import { HearingAidItem } from "../data/hearingAidsData";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Phone, MessageCircle, Info, HelpCircle, Settings } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface HearingAidDetailProps {
    item: HearingAidItem | null;
    onClose: () => void;
}

const HearingAidDetail: React.FC<HearingAidDetailProps> = ({ item, onClose }) => {
    const router = useRouter();

    // Prevent background scrolling when modal is open
    useEffect(() => {
        if (item) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [item]);

    if (!item) return null;

    const handleWhatsAppContact = () => {
        const whatsappNumber = '+919300017002';
        const whatsappMessage =
            `*${item.category} Inquiry: ${item.name}* 📩

            Hello Team,
            I am interested in the following:

            ✅ ${item.name}

            Please share more details about the process, pricing, and availability.

            Thanks & Regards`;

        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber.replace('+', '')}&text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    };

    const handleContactRedirect = () => {
        router.push('/contact');
    };

    const isType = item?.category === 'Type';
    const theme = isType
        ? {
            bg: "from-teal-50 via-white to-cyan-50",
            badge: "bg-teal-50 text-teal-700 border-teal-100",
            iconColor: "text-teal-600",
            iconBg: "bg-teal-100",
            button: "from-teal-500 to-cyan-500",
            border: "border-teal-100"
        }
        : {
            bg: "from-indigo-50 via-white to-blue-50",
            badge: "bg-indigo-50 text-indigo-700 border-indigo-100",
            iconColor: "text-indigo-600",
            iconBg: "bg-indigo-100",
            button: "from-indigo-500 to-blue-500",
            border: "border-indigo-100"
        };

    return (
        <AnimatePresence>
            {item && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 30 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative bg-white rounded-[2.5rem] shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col ring-1 ring-black/5"
                    >
                        {/* Header */}
                        <div className={`p-8 sm:p-10 border-b border-gray-100 bg-gradient-to-br ${theme.bg} relative overflow-hidden`}>
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Info size={100} />
                            </div>
                            <div className="relative z-10 pr-12">
                                <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4 shadow-sm border ${theme.badge}`}>
                                    {item.category === 'Type' ? <Info className="w-3 h-3 mr-2" /> : <Settings className="w-3 h-3 mr-2" />}
                                    {item.category}
                                </span>
                                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">{item.name}</h2>
                                <p className="text-lg text-gray-600 mt-4 leading-relaxed max-w-3xl font-medium">{item.description}</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 p-2 rounded-full bg-white/50 hover:bg-white transition-colors text-gray-500 hover:text-gray-900 border border-black/5 backdrop-blur-sm shadow-sm"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Scrollable Content */}
                        <div className="overflow-y-auto p-8 sm:p-10 space-y-10 custom-scrollbar bg-white">

                            {/* Features Grid */}
                            <section>
                                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                    <span className={`w-10 h-10 rounded-xl ${theme.iconBg} flex items-center justify-center mr-3 ${theme.iconColor}`}>
                                        <Info className="w-5 h-5" />
                                    </span>
                                    Key Features
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {item.features.map((feature, idx) => (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            key={idx}
                                            className="flex items-start p-4 bg-gray-50/80 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-gray-100"
                                        >
                                            <div className="bg-white p-1.5 rounded-full shadow-sm mr-4 mt-0.5 text-teal-600">
                                                <Check className="w-4 h-4" />
                                            </div>
                                            <span className="text-gray-700 font-medium">{feature}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </section>

                            {/* Benefits Section */}
                            <section>
                                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                    <span className={`w-10 h-10 rounded-xl ${theme.iconBg} flex items-center justify-center mr-3 ${theme.iconColor}`}>
                                        <Check className="w-5 h-5" />
                                    </span>
                                    User Benefits
                                </h3>
                                <div className={`bg-gradient-to-br ${theme.bg} rounded-[2rem] p-8 border ${theme.border}`}>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                                        {item.benefits.map((benefit, idx) => (
                                            <li key={idx} className="flex items-start text-gray-700">
                                                <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${theme.button} mr-3 mt-2.5 flex-shrink-0 shadow-sm opacity-80`} />
                                                <span className="leading-relaxed font-medium">{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </section>

                            {/* How it Works & How to Use Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {(item.howItWorks) && (
                                    <section className="bg-amber-50/50 rounded-[2rem] p-8 border border-amber-100/50 hover:border-amber-200 transition-colors">
                                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center mr-3 text-amber-600">
                                                <Settings className="w-4 h-4" />
                                            </div>
                                            How It Works
                                        </h3>
                                        <p className="text-gray-700 leading-relaxed">{item.howItWorks}</p>
                                    </section>
                                )}

                                {(item.howToUse) && (
                                    <section className="bg-violet-50/50 rounded-[2rem] p-8 border border-violet-100/50 hover:border-violet-200 transition-colors">
                                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                            <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center mr-3 text-violet-600">
                                                <HelpCircle className="w-4 h-4" />
                                            </div>
                                            How To Use
                                        </h3>
                                        <p className="text-gray-700 leading-relaxed">{item.howToUse}</p>
                                    </section>
                                )}
                            </div>

                        </div>

                        {/* Footer Actions */}
                        <div className="p-6 sm:p-8 border-t border-gray-100 bg-white/80 backdrop-blur-md flex flex-col sm:flex-row gap-4 justify-end items-center">
                            <button
                                onClick={handleContactRedirect}
                                className="w-full sm:w-auto px-8 py-4 rounded-xl border border-gray-200 text-gray-700 font-bold hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 flex items-center justify-center shadow-sm"
                            >
                                <Phone className="w-5 h-5 mr-3" />
                                Contact Us
                            </button>
                            <button
                                onClick={handleWhatsAppContact}
                                className="w-full sm:w-auto px-10 py-4 rounded-xl bg-[#25D366] text-white font-bold hover:bg-[#20bd5a] hover:-translate-y-0.5 transition-all duration-200 shadow-xl shadow-green-200/40 flex items-center justify-center ring-4 ring-[#25D366]/10"
                            >
                                <MessageCircle className="w-6 h-6 mr-3" />
                                Inquire on WhatsApp
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default HearingAidDetail;
