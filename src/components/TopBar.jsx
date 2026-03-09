import React from 'react';

const TopBar = () => {
    return (
        <div className="w-full bg-police-navyDark text-white/90 text-xs shadow-md border-b border-white/10 hidden md:block z-50 relative">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 h-10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <a href="#main-content" className="hover:text-police-gold transition-colors focus:ring-2 focus:ring-police-gold underline underline-offset-2">Skip to Main Content</a>
                    <span className="text-white/30">|</span>
                    <a href="#" className="hover:text-police-gold transition-colors underline underline-offset-2">Screen Reader Access</a>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <span>Text Size:</span>
                        <button className="px-1.5 py-0.5 border border-white/20 hover:bg-white/10 rounded-sm">A-</button>
                        <button className="px-1.5 py-0.5 border border-white/20 bg-white/10 rounded-sm">A</button>
                        <button className="px-1.5 py-0.5 border border-white/20 hover:bg-white/10 rounded-sm">A+</button>
                    </div>
                    <span className="text-white/30">|</span>
                    <div className="flex items-center gap-2">
                        <span>Theme:</span>
                        <button className="w-4 h-4 bg-white border border-slate-300 rounded-sm" title="Light Theme"></button>
                        <button className="w-4 h-4 bg-slate-900 border border-slate-600 rounded-sm" title="Dark Theme"></button>
                    </div>
                    <span className="text-white/30">|</span>
                    <div className="flex items-center gap-2">
                        <button onClick={() => {
                            const select = document.querySelector('.goog-te-combo');
                            if (select) { select.value = 'te'; select.dispatchEvent(new Event('change')); }
                        }} className="hover:text-police-gold transition-colors font-semibold">తెలుగు</button>

                        <span className="text-white/30">/</span>

                        <button onClick={() => {
                            const select = document.querySelector('.goog-te-combo');
                            if (select) { select.value = 'en'; select.dispatchEvent(new Event('change')); }
                        }} className="hover:text-police-gold transition-colors font-semibold">English</button>

                        <span className="text-white/30">/</span>

                        <button onClick={() => {
                            const select = document.querySelector('.goog-te-combo');
                            if (select) { select.value = 'hi'; select.dispatchEvent(new Event('change')); }
                        }} className="hover:text-police-gold transition-colors font-semibold">हिंदी</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopBar;
