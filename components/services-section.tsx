"use client";

import { motion } from "framer-motion";
import { Wrench, Battery, Settings, ArrowRight } from "lucide-react";
import Link from "next/link";

const ServicesSection = () => {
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

    const services = [
        {
            title: "Original Cells & Accessories",
            hindiTitle: "ओरिजिनल सेल और एक्सेसरीज़",
            icon: Battery,
            color: "from-teal-500 to-cyan-500",
            bgGradient: "from-teal-50 to-cyan-50",
            borderColor: "border-teal-100",
            description: "Power One (Germany) के ओरिजिनल सेल (कम से कम 6 पैकेट), वायर और रिसीवर उपलब्ध हैं।",
            features: ["Genuine Power One (Germany)", "Minimum 6 packets", "Wires & receivers", "Competitive pricing"]
        },
        {
            title: "All Brands Repairing",
            hindiTitle: "सभी ब्रांड की रिपेयरिंग",
            icon: Wrench,
            color: "from-indigo-500 to-purple-500",
            bgGradient: "from-indigo-50 to-purple-50",
            borderColor: "border-indigo-100",
            description: "सभी ब्रांड की मशीनों की रिपेयरिंग की सुविधा उपलब्ध है। Complete diagnostics and part replacement.",
            features: ["All brands supported", "Quick turnaround", "Wire & receiver replacement", "Warranty support"]
        },
        {
            title: "Custom Programming",
            hindiTitle: "कस्टम प्रोग्रामिंग और सेटिंग",
            icon: Settings,
            color: "from-amber-500 to-orange-500",
            bgGradient: "from-amber-50 to-orange-50",
            borderColor: "border-amber-100",
            description: "कान के नाप और ऑडियोग्राम के हिसाब से मशीन की सेटिंग/प्रोग्रामिंग की जाती है।",
            features: ["Audiogram-based programming", "Ear measurement fitting", "Precise tuning", "Follow-up adjustments"]
        }
    ];

    return (
        <section className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-slate-50/50 via-white to-slate-50/50">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-[0.02]">
                <div className="absolute inset-0" style={{
                    backgroundImage: 'linear-gradient(to right, #2dd4bf 1px, transparent 1px), linear-gradient(to bottom, #2dd4bf 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }} />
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
                        <Wrench className="w-4 h-4 text-teal-600" />
                        <span className="text-sm font-semibold text-teal-700 uppercase tracking-widest">
                            Complete Care Services
                        </span>
                    </div>

                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                        Beyond Just{" "}
                        <span className="text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text">
                            Selling Devices
                        </span>
                    </h2>

                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Comprehensive support for all your hearing aid needs.{" "}
                        <span className="font-semibold text-gray-800">
                            We're here for the long run.
                        </span>
                    </p>
                </motion.div>

                {/* Services grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: index * 0.15 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="group relative"
                        >
                            <div className={`relative h-full p-8 rounded-[2rem] bg-gradient-to-br ${service.bgGradient} backdrop-blur-xl border ${service.borderColor} shadow-xl overflow-hidden transition-all duration-300 group-hover:shadow-2xl`}>
                                {/* Hover gradient overlay */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                                {/* Corner accent */}
                                <div className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl ${service.color} opacity-10 rounded-bl-[3rem]`} />

                                <div className="relative space-y-6">
                                    {/* Icon */}
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} p-3.5 shadow-lg`}
                                    >
                                        <service.icon className="w-full h-full text-white" strokeWidth={2} />
                                    </motion.div>

                                    {/* Title */}
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-1">
                                            {service.title}
                                        </h3>
                                        <p className="text-sm text-gray-500 font-medium">
                                            {service.hindiTitle}
                                        </p>
                                    </div>

                                    {/* Description */}
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {service.description}
                                    </p>

                                    {/* Features */}
                                    <ul className="space-y-2">
                                        {service.features.map((feature, i) => (
                                            <li
                                                key={i}
                                                className="flex items-center gap-2 text-sm text-gray-700"
                                            >
                                                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* CTA */}
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handleWhatsAppContact('Service', service.title)}
                                        className={`w-full py-3 px-6 rounded-xl bg-gradient-to-r ${service.color} text-white font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group`}
                                    >
                                        <span>Inquire Now</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Trust message */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.5 }}
                    className="mt-16 text-center"
                >
                    <div className="inline-block p-6 rounded-2xl bg-white/70 backdrop-blur-xl border border-gray-200/50 shadow-lg">
                        <p className="text-gray-700 max-w-xl">
                            <span className="font-bold text-gray-900">All accessories genuine.</span>{" "}
                            We maintain high standards for parts and repairs.{" "}
                            <span className="font-semibold text-teal-700">No compromise on quality.</span>
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesSection;
