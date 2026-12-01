"use client"

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import React, { useState, useEffect } from "react";
import { hearingAidTypes, hearingAidModels, HearingAidItem } from "../../data/hearingAidsData";
import HearingAidCard from "../../components/HearingAidCard";
import HearingAidDetail from "../../components/HearingAidDetail";
import { motion } from "framer-motion";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

function HearingAidsContent() {
    const searchParams = useSearchParams();

    // Initialize tab from URL or default to 'Types'
    const initialTab = searchParams.get("tab") === "Models" ? "Models" : "Types";
    const [activeTab, setActiveTab] = useState<"Types" | "Models">(initialTab);
    const [selectedItem, setSelectedItem] = useState<HearingAidItem | null>(null);

    // Sync tab with URL changes if navigation happens while on the page
    useEffect(() => {
        const tab = searchParams.get("tab");
        if (tab === "Models" || tab === "Types") {
            setActiveTab(tab);
        }

        // Handle deep linking to specific item
        const itemId = searchParams.get("item");
        if (itemId) {
            const allItems = [...hearingAidTypes, ...hearingAidModels];
            const foundItem = allItems.find(i => i.id === itemId);
            if (foundItem) {
                setSelectedItem(foundItem);
            }
        }
    }, [searchParams]);

    const activeData = activeTab === "Types" ? hearingAidTypes : hearingAidModels;

    return (
        <div className="min-h-screen bg-gray-50 pb-20 pt-24 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            {/* Hero Section & Selection */}
            <div className="bg-white/40 backdrop-blur-sm border-b border-white/50 pb-16 pt-10 mb-10 rounded-b-[3rem] shadow-sm relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-teal-100 shadow-sm mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                        <span className="text-xs font-bold text-teal-700 tracking-widest uppercase">Premium Audiology</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight"
                    >
                        Hearing Aid <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">Solutions</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed"
                    >
                        Choose a category below to explore our comprehensive solutions tailored to your needs.
                    </motion.p>

                    {/* Large Category Selection Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto px-4">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setActiveTab("Types")}
                            className={`relative overflow-hidden p-8 rounded-[2rem] text-left transition-all duration-300 border ${activeTab === "Types"
                                ? "bg-gradient-to-br from-teal-50 to-cyan-50 border-teal-200 shadow-xl ring-2 ring-teal-500/20"
                                : "bg-white border-gray-200 hover:border-teal-200/50 hover:bg-teal-50/30 shadow-lg"
                                }`}
                        >
                            <div className={`p-4 rounded-2xl w-fit mb-6 shadow-sm ${activeTab === "Types" ? "bg-teal-100 text-teal-600" : "bg-gray-100 text-gray-500"}`}>
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                            </div>
                            <h3 className={`text-2xl font-bold mb-2 ${activeTab === "Types" ? "text-gray-900" : "text-gray-700"}`}>Hearing Aid Types</h3>
                            <p className="text-gray-500 font-medium">Understand the different form factors (BTE, RIC, CIC) and find what fits your lifestyle best.</p>
                            {activeTab === "Types" && (
                                <div className="absolute top-6 right-6 text-teal-600 bg-white p-2 rounded-full shadow-sm">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            )}
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setActiveTab("Models")}
                            className={`relative overflow-hidden p-8 rounded-[2rem] text-left transition-all duration-300 border ${activeTab === "Models"
                                ? "bg-gradient-to-br from-indigo-50 to-blue-50 border-indigo-200 shadow-xl ring-2 ring-indigo-500/20"
                                : "bg-white border-gray-200 hover:border-indigo-200/50 hover:bg-indigo-50/30 shadow-lg"
                                }`}
                        >
                            <div className={`p-4 rounded-2xl w-fit mb-6 shadow-sm ${activeTab === "Models" ? "bg-indigo-100 text-indigo-600" : "bg-gray-100 text-gray-500"}`}>
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <h3 className={`text-2xl font-bold mb-2 ${activeTab === "Models" ? "text-gray-900" : "text-gray-700"}`}>Hearing Aids Models</h3>
                            <p className="text-gray-500 font-medium">Browse our catalog of specific Signia models like Styletto, Silk, and Pure Charge & Go.</p>
                            {activeTab === "Models" && (
                                <div className="absolute top-6 right-6 text-indigo-600 bg-white p-2 rounded-full shadow-sm">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            )}
                        </motion.button>
                    </div>
                </div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">

                {/* Content Grid */}
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {activeData.map((item) => (
                        <HearingAidCard
                            key={item.id}
                            item={item}
                            onClick={() => setSelectedItem(item)}
                        />
                    ))}
                </motion.div>

                {/* Empty State / More info */}
                <div className="mt-20 text-center bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Help Choosing?</h3>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        Our experts are here to guide you through the selection process. Whether you need a discreet solution or a powerful device, we can help you find the perfect match.
                    </p>
                    <button
                        onClick={() => window.open(`https://api.whatsapp.com/send?phone=919300017002&text=${encodeURIComponent("Hello, I need help choosing a hearing aid.")}`, '_blank')}
                        className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-primary-dark transition-colors"
                    >
                        Consult an Expert
                    </button>
                </div>
            </div>

            {/* Detail Modal */}
            <HearingAidDetail
                item={selectedItem}
                onClose={() => setSelectedItem(null)}
            />
        </div>
    );
}

export default function HearingAidsPage() {
    return (
        <>
            <Navigation />
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div></div>}>
                <HearingAidsContent />
            </Suspense>
            <Footer />
        </>
    );
}
