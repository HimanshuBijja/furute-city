import React from 'react';
import { Phone, Users, ShieldAlert, Heart, FileText, Globe } from 'lucide-react';

const services = [
    { icon: <Phone className="w-6 h-6" />, title: "Dial 100 / 112", desc: "Integrated Emergency Helpline for immediate police assistance.", color: "bg-[#D32F2F]", text: "text-white", link: "tel:100" },
    { icon: <ShieldAlert className="w-6 h-6" />, title: "E-Petitions", desc: "Lodge and track public grievances online through the official portal.", color: "bg-[#0B3C5D]", text: "text-white", link: "https://tspolice.gov.in/" },
    { icon: <Heart className="w-6 h-6" />, title: "SHE Teams", desc: "Dedicated safety units for women and children in distress.", color: "bg-[#4CAF50]", text: "text-white", link: "https://womensafetywing.telangana.gov.in/" },
    { icon: <FileText className="w-6 h-6" />, title: "E-Challan", desc: "Check and pay pending traffic violations seamlessly.", color: "bg-[#1976D2]", text: "text-white", link: "https://echallan.tspolice.gov.in/publicview/" },
    { icon: <Users className="w-6 h-6" />, title: "Community Policing", desc: "Join our Peace Committees and Maithri initiatives.", color: "bg-[#F57C00]", text: "text-white", link: "#" },
    { icon: <Globe className="w-6 h-6" />, title: "Passport Status", desc: "Check the status of your police verification for passport issuance.", color: "bg-[#7B1FA2]", text: "text-white", link: "https://portal1.passportindia.gov.in/" }
];

const CitizenServices = () => {
    return (
        <section className="py-16 bg-[#F9FAFB] border-b border-police-border">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b-2 border-police-gold pb-4">
                    <div>
                        <h2 className="text-3xl font-bold text-police-navy uppercase tracking-wider font-serif">Citizen Services Portal</h2>
                        <p className="text-sm text-slate-500 mt-2 font-medium uppercase tracking-widest">Quick links for public utility</p>
                    </div>
                    <button className="bg-police-navy hover:bg-[#072A43] text-white px-6 py-2 text-sm font-bold uppercase tracking-wider transition-colors shadow-sm">
                        View All Services
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => (
                        <a href={service.link} target={service.link.startsWith("http") ? "_blank" : "_self"} rel="noopener noreferrer" key={idx} className="bg-white flex flex-row items-center p-0 border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                            {/* Visual Icon Block */}
                            <div className={`w-20 h-24 ${service.color} ${service.text} flex items-center justify-center shrink-0`}>
                                {service.icon}
                            </div>
                            {/* Content Block */}
                            <div className="p-4 flex-grow">
                                <h3 className="text-[15px] font-bold text-police-navy uppercase mb-1 group-hover:text-police-gold transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-[13px] text-slate-600 leading-snug line-clamp-2">
                                    {service.desc}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CitizenServices;
