import React, { useState } from 'react';
import { Shield, Menu, X, Phone, Search } from 'lucide-react';
import TopBar from './TopBar';
import NewsTicker from './NewsTicker';

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Official structural navbar
    return (
        <header className="w-full bg-white shadow-md sticky top-0 z-50">
            <TopBar />

            {/* Main Logo Area */}
            <div className="w-full bg-white py-4">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {/* National Emblem (Using shield icon as placeholder) */}
                        <div className="hidden md:flex flex-col items-center border-r border-slate-200 pr-4 mr-4">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/200px-Emblem_of_India.svg.png" alt="Satyameva Jayate" className="h-16 w-auto object-contain opacity-90 grayscale contrast-125 mix-blend-multiply" />
                        </div>
                        {/* Telangana Police Logo */}
                        <div className="mr-4">
                            <img src="/ts_police_logo.png" alt="TS Police Logo" className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-sm" />
                        </div>
                        <div className="flex flex-col justify-center border-l-4 border-police-gold pl-4 py-1">
                            <h1 className="text-xl md:text-3xl font-extrabold text-police-navy uppercase tracking-tight leading-none mb-1 font-serif">
                                Future City
                            </h1>
                            <div className="flex items-center gap-2">
                                <p className="text-xs md:text-sm font-bold text-[#D32F2F] uppercase tracking-widest">Police Commissionerate</p>
                                <span className="text-slate-300 text-xs hidden md:inline">|</span>
                                <p className="text-xs md:text-sm font-medium text-slate-500 uppercase tracking-wider hidden md:block">Government of Telangana</p>
                            </div>
                        </div>
                    </div>

                    <div className="hidden lg:flex items-center gap-6">
                        {/* Raising Logo */}
                        <div className="flex flex-col items-center justify-center pr-4 border-r border-slate-200">
                            <img src="/raising_logo.png" alt="Raising Logo" className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-sm" />
                        </div>

                        {/* Government of Telangana Logo */}
                        <div className="flex flex-col items-center justify-center pr-4">
                            <img src="/govt_logo.png" alt="TS Govt Logo" className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-sm" />
                        </div>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden text-police-navy p-2 hover:bg-slate-100 rounded-md"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>
            </div>

            {/* Navigation Strip */}
            <nav className="w-full bg-police-navy hidden lg:block border-t-2 border-police-gold shadow-lg relative z-20">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <ul className="flex items-center">
                        {['Home', 'About Us', 'Administration', 'Citizen Services', 'Traffic', 'Press & Media', 'Contact Us'].map((item, idx) => (
                            <li key={idx}>
                                <a href="#" className="block px-6 py-3.5 text-white/95 text-sm font-bold hover:bg-police-navyDark hover:text-police-gold uppercase tracking-wider transition-colors border-r border-white/10 group relative">
                                    {item}
                                    <div className="absolute bottom-0 left-0 w-full h-1 bg-police-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center h-full">
                        <div className="relative group px-4">
                            <input type="text" placeholder="Search Portal..." className="w-48 bg-police-navyDark border border-white/20 rounded-sm py-1.5 px-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-police-gold" />
                            <Search className="w-4 h-4 text-white/50 absolute right-6 top-1/2 transform -translate-y-1/2" />
                        </div>
                        <a href="tel:100" className="flex items-center h-full px-6 bg-red-600 hover:bg-red-700 text-white font-bold text-sm tracking-wider uppercase transition-colors">
                            <Phone className="w-4 h-4 mr-2" /> Dial 100
                        </a>
                    </div>
                </div>
            </nav>

            {/* Mobile Nav */}
            <div className={`lg:hidden bg-police-navy absolute top-full left-0 w-full shadow-2xl transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-[500px]' : 'max-h-0'}`}>
                <ul className="flex flex-col">
                    {['Home', 'About Us', 'Administration', 'Citizen Services', 'Traffic', 'Press & Media', 'Contact Us'].map((item, idx) => (
                        <li key={idx}>
                            <a href="#" className="block px-6 py-3 text-white border-b border-white/10 font-medium uppercase text-sm hover:bg-police-navyDark hover:text-police-gold">
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="p-4 bg-police-navyDark border-t border-white/10">
                    <a href="tel:100" className="flex items-center justify-center gap-2 bg-red-600 text-white px-5 py-3 rounded-md font-bold uppercase text-center w-full">
                        <Phone className="w-5 h-5" /> Emergency 100
                    </a>
                </div>
            </div>

            <NewsTicker />
        </header>
    );
};

export default Navbar;
