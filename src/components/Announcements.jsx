import React from 'react';
import { FileText, AlertCircle, ChevronRight, Download } from 'lucide-react';

const announcements = [
    {
        date: "09 March 2026",
        type: "Traffic Alert",
        title: "Traffic Diversion in IT Corridor due to Metro Expansion works at Junction 5.",
        isNew: true
    },
    {
        date: "05 March 2026",
        type: "Press Release",
        title: "Inauguration of New Cyber Crime Police Station at Central HQ by the Commissioner.",
        isNew: true
    },
    {
        date: "28 February 2026",
        type: "Notification",
        title: "Monthly Crime Review Meeting Conclusions - Q1 2026 Statistics Released.",
        isNew: false
    },
    {
        date: "15 February 2026",
        type: "Advisory",
        title: "Public Advisory: Beware of fraudulent investment schemes circulating on messaging apps.",
        isNew: false
    }
];

const Announcements = () => {
    return (
        <section className="py-16 bg-white border-b border-police-border">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col md:flex-row gap-8">

                    {/* Main Press Releases Area */}
                    <div className="md:w-2/3 border border-slate-200 shadow-sm flex flex-col h-full">
                        <div className="bg-police-navy text-white px-6 py-4 flex justify-between items-center border-b-2 border-police-gold">
                            <h2 className="text-xl font-bold uppercase tracking-wider font-serif flex items-center gap-2">
                                <FileText className="w-5 h-5" /> Press Releases & Notifications
                            </h2>
                            <a href="#" className="bg-white/10 hover:bg-white/20 text-xs font-bold px-3 py-1.5 uppercase transition-colors rounded-sm">
                                View Archive
                            </a>
                        </div>

                        <div className="flex-grow flex flex-col">
                            {announcements.map((item, idx) => (
                                <div key={idx} className="flex flex-row border-b border-slate-200 last:border-b-0 hover:bg-[#F8FAFC] transition-colors p-4 group">
                                    {/* Date Column */}
                                    <div className="w-32 flex-shrink-0 flex flex-col items-start border-r border-slate-200 pr-4 mr-4">
                                        <span className="text-sm font-bold text-police-navy uppercase">{item.date.split(' ')[0]} {item.date.split(' ')[1]}</span>
                                        <span className="text-xs text-slate-500 font-semibold">{item.date.split(' ')[2]}</span>
                                        <span className={`mt-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded-sm ${item.type.includes('Alert') ? 'bg-red-100 text-red-700 border border-red-200' : 'bg-slate-100 text-slate-600 border border-slate-200'}`}>
                                            {item.type}
                                        </span>
                                    </div>

                                    {/* Content Column */}
                                    <div className="flex-grow flex flex-col justify-center">
                                        <div className="flex items-center gap-2 mb-1">
                                            {item.isNew && <span className="px-1.5 py-0.5 bg-[#D32F2F] text-white text-[9px] font-bold uppercase rounded-sm animate-pulse">New</span>}
                                            <a href="#" className="text-[15px] font-semibold text-[#1A365D] hover:text-police-gold transition-colors underline-offset-4 group-hover:underline">
                                                {item.title}
                                            </a>
                                        </div>
                                    </div>

                                    {/* Action Column */}
                                    <div className="flex-shrink-0 flex items-center justify-center pl-4">
                                        <button className="p-2 text-slate-400 hover:text-police-navy transition-colors bg-white border border-slate-200 shadow-sm rounded-sm" title="Download PDF">
                                            <Download className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Side Panels */}
                    <div className="md:w-1/3 flex flex-col gap-6">
                        {/* Emergency Panel */}
                        <div className="border border-red-200 bg-red-50 shadow-sm p-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10 text-red-600">
                                <AlertCircle className="w-24 h-24" />
                            </div>
                            <h3 className="text-lg font-bold text-red-700 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
                                Emergency Contacts
                            </h3>
                            <ul className="space-y-4 relative z-10">
                                <li className="flex justify-between items-center border-b border-red-200 pb-2">
                                    <span className="text-sm font-bold text-red-900 uppercase">Police Control Room</span>
                                    <span className="text-xl font-extrabold text-red-700">100 / 112</span>
                                </li>
                                <li className="flex justify-between items-center border-b border-red-200 pb-2">
                                    <span className="text-sm font-bold text-red-900 uppercase">Traffic Helpline</span>
                                    <span className="text-xl font-extrabold text-red-700">1073</span>
                                </li>
                                <li className="flex justify-between items-center border-b border-red-200 pb-2">
                                    <span className="text-sm font-bold text-red-900 uppercase">Women Helpline</span>
                                    <span className="text-xl font-extrabold text-red-700">1091</span>
                                </li>
                                <li className="flex justify-between items-center pb-2">
                                    <span className="text-sm font-bold text-red-900 uppercase">Cyber Crime</span>
                                    <span className="text-xl font-extrabold text-red-700">1930</span>
                                </li>
                            </ul>
                        </div>

                        {/* Quick Links Panel */}
                        <div className="border border-police-navy/20 bg-police-light shadow-sm flex flex-col flex-grow">
                            <div className="bg-[#1A365D] text-white px-4 py-3 flex items-center gap-2">
                                <h3 className="text-sm font-bold uppercase tracking-widest">Important External Links</h3>
                            </div>
                            <ul className="p-4 flex flex-col gap-2 flex-grow justify-center">
                                <li><a href="https://tspolice.gov.in/" target="_blank" rel="noopener noreferrer" className="flex justify-between items-center bg-white border border-slate-200 p-3 hover:border-police-gold hover:shadow-sm transition-all text-sm font-bold text-police-navy uppercase"><span>RTI Act Information</span> <ChevronRight className="w-4 h-4 text-police-gold" /></a></li>
                                <li><a href="https://echallan.tspolice.gov.in/publicview/" target="_blank" rel="noopener noreferrer" className="flex justify-between items-center bg-white border border-slate-200 p-3 hover:border-police-gold hover:shadow-sm transition-all text-sm font-bold text-police-navy uppercase"><span>E-Challan Payment</span> <ChevronRight className="w-4 h-4 text-police-gold" /></a></li>
                                <li><a href="https://cctns.tspolice.gov.in/" target="_blank" rel="noopener noreferrer" className="flex justify-between items-center bg-white border border-slate-200 p-3 hover:border-police-gold hover:shadow-sm transition-all text-sm font-bold text-police-navy uppercase"><span>CCTNS Portal</span> <ChevronRight className="w-4 h-4 text-police-gold" /></a></li>
                            </ul>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Announcements;
