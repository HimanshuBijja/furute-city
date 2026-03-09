import React from 'react';
import { Twitter, Instagram, Facebook, Youtube } from 'lucide-react';

const socialLinks = [
    {
        name: "X (Twitter)",
        handle: "@CPFutureCity",
        description: "Real-time updates, traffic alerts & crime prevention",
        action: "Follow →",
        icon: <Twitter className="w-5 h-5 text-[#1DA1F2]" />,
        color: "bg-[#1DA1F2]",
        bgColor: "bg-[#1DA1F2]/10"
    },
    {
        name: "Instagram",
        handle: "cp_futurecity",
        description: "Visual updates, awareness campaigns & community photos",
        action: "Follow →",
        icon: <Instagram className="w-5 h-5 text-[#E1306C]" />,
        color: "bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
        bgColor: "bg-[#E1306C]/10"
    },
    {
        name: "Facebook",
        handle: "Future City Police Commissionerate",
        description: "Public notices, safety campaigns & event updates",
        action: "Follow →",
        icon: <Facebook className="w-5 h-5 text-[#1877F2]" />,
        color: "bg-[#1877F2]",
        bgColor: "bg-[#1877F2]/10"
    },
    {
        name: "YouTube",
        handle: "CP Future City",
        description: "Video updates, press conferences & awareness videos",
        action: "Subscribe →",
        icon: <Youtube className="w-5 h-5 text-[#FF0000]" />,
        color: "bg-[#FF0000]",
        bgColor: "bg-[#FF0000]/10"
    }
];

const SocialMedia = () => {
    return (
        <section className="py-20 bg-white border-b border-police-border font-sans">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">

                {/* Header Section */}
                <div className="mb-12 flex flex-col items-center">
                    <div className="inline-block px-5 py-1.5 bg-[#1F4C74] text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded-full mb-6">
                        STAY CONNECTED
                    </div>
                    <h2 className="text-3xl md:text-[2.5rem] font-bold text-[#0B1521] mb-6 font-serif tracking-tight">
                        Official Social <span className="text-[#3A75B4]">Media Handles</span>
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-[15px] leading-relaxed font-normal">
                        The Future City Police Commissionerate is actively utilizing various social media platforms for dissemination of information, public awareness, and community engagement.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {socialLinks.map((link, idx) => (
                        <a href="#" key={idx} className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center px-6 py-8 relative overflow-hidden group">
                            {/* Colored Top Border */}
                            <div className={`absolute top-0 left-0 w-full h-[4px] ${link.color}`}></div>

                            {/* Icon */}
                            <div className={`w-12 h-12 rounded-full ${link.bgColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                                {link.icon}
                            </div>

                            {/* Content */}
                            <h3 className="text-[#0B1521] font-bold text-base mb-1.5">{link.name}</h3>
                            <p className="font-semibold text-[13px] mb-4 text-[#1E3A8A] truncate w-full px-2">{link.handle}</p>

                            <p className="text-[#64748B] text-[13px] leading-relaxed mb-6 flex-grow px-2">
                                {link.description}
                            </p>

                            {/* Action Button */}
                            <span className="text-[13px] font-bold text-[#1E3A8A] flex flex-col items-center pt-5 border-t border-slate-100 w-full group-hover:text-[#1D4ED8] transition-colors">
                                {link.action}
                            </span>
                        </a>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default SocialMedia;
