"use client";

import React from "react";
import Image from "next/image";
import { HearingAidItem } from "../data/hearingAidsData";
import { motion } from "framer-motion";

interface HearingAidCardProps {
    item: HearingAidItem;
    onClick: () => void;
}

const HearingAidCard: React.FC<HearingAidCardProps> = ({ item, onClick }) => {
    const isType = item.category === 'Type';
    const theme = isType
        ? {
            bg: "from-teal-50 to-cyan-50",
            border: "border-teal-100",
            accent: "from-teal-500 to-cyan-500",
            text: "text-teal-700",
            iconBg: "bg-teal-100",
            button: "from-teal-500 to-cyan-500"
        }
        : {
            bg: "from-indigo-50 to-blue-50",
            border: "border-indigo-100",
            accent: "from-indigo-500 to-blue-500",
            text: "text-indigo-700",
            iconBg: "bg-indigo-100",
            button: "from-indigo-500 to-blue-500"
        };

    return (
        <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className={`group relative h-full p-8 rounded-[2rem] bg-gradient-to-br ${theme.bg} backdrop-blur-xl border ${theme.border} shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl cursor-pointer flex flex-col`}
            onClick={onClick}
        >
            {/* Gradient overlay on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${theme.accent} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

            {/* Corner accent */}
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${theme.accent} opacity-10 rounded-bl-[3rem] transition-transform duration-500 group-hover:scale-110`} />

            {/* Badge */}
            <div className="absolute top-6 right-6">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-white/60 border border-white/50 ${theme.text}`}>
                    {item.category}
                </span>
            </div>

            <div className="relative space-y-4 flex-grow">
                {/* Title & Desc */}
                <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-700 transition-all">
                        {item.name}
                    </h3>
                    <p className="text-sm text-gray-600 font-medium leading-relaxed line-clamp-3">
                        {item.description}
                    </p>
                </div>

                {/* Features (Mini) */}
                <div className="pt-2">
                    <ul className="space-y-2">
                        {item.features.slice(0, 2).map((feature, idx) => (
                            <li key={idx} className="flex items-center text-sm text-gray-500">
                                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${theme.accent} mr-2 flex-shrink-0`} />
                                <span className="truncate">{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* CTA */}
            <div className="mt-8 pt-6 border-t border-gray-200/50">
                <button className={`w-full py-3 px-6 rounded-xl bg-gradient-to-r ${theme.button} text-white font-bold shadow-lg group-hover:shadow-xl transition-all flex items-center justify-center gap-2 transform group-hover:-translate-y-0.5`}>
                    View Details
                    <svg className="w-4 h-4 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>
            </div>
        </motion.div>
    );
};

export default HearingAidCard;
