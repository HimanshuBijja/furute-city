import React from 'react';
import { Shield } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="w-full">
            {/* Footer Top Links */}
            <div className="bg-[#1A365D] text-white py-12 border-t-4 border-police-gold">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                        {/* Identity */}
                        <div className="flex flex-col gap-4 pr-4">
                            <div className="flex items-center gap-3 bg-white p-3 rounded-sm shadow-sm inline-flex w-max mb-2">
                                <Shield className="w-10 h-10 text-police-navy" />
                                <div>
                                    <h3 className="text-lg font-extrabold text-police-navy uppercase leading-none font-serif">Future City</h3>
                                    <p className="text-[10px] font-bold text-red-700 uppercase tracking-widest">Police</p>
                                </div>
                            </div>
                            <p className="text-xs text-white/80 leading-relaxed text-justify mb-4 font-medium">
                                The official portal of the Future City Police Commissionerate, Government of Telangana. Dedicated to maintaining law and order, preventing crime, and ensuring citizen safety across the metropolitan region.
                            </p>
                        </div>

                        {/* Navigation 1 */}
                        <div>
                            <h4 className="text-[13px] font-bold text-police-gold uppercase tracking-widest mb-4 border-b border-white/10 pb-2">About Services</h4>
                            <ul className="space-y-2 text-xs font-medium text-white/80">
                                <li><a href="https://cctns.tspolice.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all block">File FIR (CCTNS)</a></li>
                                <li><a href="https://echallan.tspolice.gov.in/publicview/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all block">E-Challan Search / Pay</a></li>
                                <li><a href="https://citizen.tspolice.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all block">Missing Persons Registry</a></li>
                                <li><a href="https://portal1.passportindia.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all block">Passport Verification Status</a></li>
                                <li><a href="https://tspolice.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all block">Stolen/Recovered Vehicles</a></li>
                            </ul>
                        </div>

                        {/* Navigation 2 */}
                        <div>
                            <h4 className="text-[13px] font-bold text-police-gold uppercase tracking-widest mb-4 border-b border-white/10 pb-2">Information</h4>
                            <ul className="space-y-2 text-xs font-medium text-white/80">
                                <li><a href="https://tspolice.gov.in/rti" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all block">RTI Info (Right to Information)</a></li>
                                <li><a href="https://tspolice.gov.in/press-releases" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all block">Press Releases</a></li>
                                <li><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all block">Cybercrime Portal</a></li>
                                <li><a href="https://tspolice.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all block">Rules & Regulations</a></li>
                                <li><a href="https://tspolice.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all block">Tenders / Procurements</a></li>
                            </ul>
                        </div>

                        {/* Contact Card */}
                        <div>
                            <h4 className="text-[13px] font-bold text-police-gold uppercase tracking-widest mb-4 border-b border-white/10 pb-2">Contact Headquarters</h4>
                            <div className="bg-black/20 p-4 border border-white/10 text-xs text-white/90 space-y-3 rounded-sm font-medium">
                                <p>
                                    <strong className="block text-police-gold mb-1">Office of the Commissioner of Police</strong>
                                    Future City Police Headquarters, <br />
                                    IT Corridor, Phase 2, <br />
                                    Telangana State, India - 500081.
                                </p>
                                <p className="pt-2 border-t border-white/10">
                                    <strong className="text-police-gold">Control Room:</strong> Dial 100 / 112 <br />
                                    <strong className="text-police-gold">Office:</strong> 08414-XXXXXX <br />
                                    <strong className="text-police-gold">Email:</strong> cp@futurecity.tspolice.gov.in
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* NIC Base / Structural Footer */}
            <div className="bg-[#0A1A2A] py-6 border-t border-white/10 text-white/60 text-[11px]">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
                        <p className="uppercase font-bold tracking-wider text-white">© 2026 Future City Police Commissionerate, Government of Telangana</p>
                        <p>Content Owned, Maintained and Updated by Future City Police Commissionerate.</p>
                        <p>Designed, Developed and Hosted by <strong className="text-white">National Informatics Centre (NIC)</strong>.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="#" className="hover:text-white transition-colors">Website Policies</a>
                        <span>|</span>
                        <a href="#" className="hover:text-white transition-colors">Help</a>
                        <span>|</span>
                        <a href="#" className="hover:text-white transition-colors">Contact Us</a>
                    </div>
                </div>
            </div>

        </footer>
    );
};

export default Footer;
