import React from 'react';
import { Map, Download, Maximize2 } from 'lucide-react';

const MapSection = () => {
    return (
        <section className="py-16 bg-[#F4F6F8] border-b border-police-border">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col items-center mb-10 relative pb-4">
                    <h2 className="text-3xl font-bold text-police-navy uppercase tracking-wider font-serif">Jurisdictional Map</h2>
                    <div className="w-24 h-1 bg-police-gold mt-4"></div>
                </div>

                <div className="bg-white border text-center shadow-sm">
                    {/* Header Bar */}
                    <div className="bg-police-navy p-4 flex items-center justify-between text-white border-b-4 border-police-gold">
                        <div className="flex items-center gap-3">
                            <Map className="w-6 h-6 text-police-gold" />
                            <h3 className="text-lg font-bold uppercase tracking-widest font-serif">Future City Commissionerate Limits</h3>
                        </div>
                        <div className="flex gap-4">
                            <a
                                href="/Future City Commisssionerate MAP_Update1.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm font-bold bg-white/10 hover:bg-white/20 px-4 py-2 rounded-sm transition-colors border border-white/20"
                            >
                                <Maximize2 className="w-4 h-4" /> View Full PDF
                            </a>
                            <a
                                href="/Future_City_Map.png"
                                download
                                className="hidden md:flex items-center gap-2 text-sm font-bold bg-police-gold text-police-navy hover:bg-[#E9C46A] px-4 py-2 rounded-sm transition-colors"
                            >
                                <Download className="w-4 h-4" /> Download Map
                            </a>
                        </div>
                    </div>

                    {/* Image Container */}
                    <div className="w-full relative bg-slate-100 flex items-center justify-center p-4 overflow-hidden border-x border-b border-police-border">
                        <div className="w-full max-w-5xl group relative">
                            {/* Hover overlay hint */}
                            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center z-10">
                            </div>

                            <img
                                src="/Future_City_Map.png"
                                alt="Future City Commissionerate Map"
                                className="w-full h-auto object-contain max-h-[750px] shadow-lg border border-slate-300 bg-white"
                            />
                        </div>
                    </div>

                    {/* Disclaimer Footer */}
                    <div className="bg-[#0A1A2A]/5 py-3 px-6 text-[11px] text-slate-500 font-medium border-x border-b border-police-border flex flex-col md:flex-row items-center justify-between text-left">
                        <div className="flex items-center gap-2 mb-2 md:mb-0">
                            <span className="text-red-600 font-bold">*</span>
                            Disclaimer: The boundaries shown in this map are for illustrative representation of the Future City Police jurisdiction only and may not reflect exact administrative limits.
                        </div>
                        <div className="whitespace-nowrap font-bold text-slate-400">
                            Last Updated: January 2026
                        </div>
                    </div>

                </div>
            </div>

        </section>
    );
};


export default MapSection;
