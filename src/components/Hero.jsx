import React from 'react';

const Hero = () => {
    return (
        <section className="w-full min-h-[calc(100vh-140px)] flex flex-col justify-center relative bg-[#0B1521] overflow-hidden border-b-4 border-police-gold">
            {/* Subdued pattern denoting technology/infrastructure without looking like a "startup" */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #ffffff 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 relative z-10 flex flex-col md:flex-row items-center justify-between py-12 md:py-0 mt-8 md:mt-0">

                <div className="w-full md:w-[55%] text-left pr-0">
                    <div className="mb-6 inline-block px-3 py-1.5 bg-[#1F2937]/50 border border-white/10 rounded-sm">
                        <span className="text-[#C9A227] font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]"></span> OFFICIAL PUBLIC SERVICE PORTAL
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-extrabold text-white leading-[1.05] uppercase tracking-tight font-sans mb-6">
                        ADVANCING <br />
                        <span className="text-[#E9C46A]">PUBLIC SAFETY</span>
                    </h1>

                    <div className="pl-4 border-l-4 border-[#C9A227] bg-[#111C2A]/50 py-3 pr-4 mb-10 max-w-xl">
                        <p className="text-[15px] md:text-base text-slate-300 font-medium leading-relaxed">
                            Ensuring safety, enforcing the law, and delivering citizen-centric policing with transparency, technological integration, and unwavering dedication.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <a href="#" className="px-8 py-3.5 bg-[#C9A227] hover:bg-[#E9C46A] text-[#0A1A2A] font-bold uppercase tracking-widest transition-all text-center rounded-sm text-xs md:text-sm shadow-md">
                            FILE E-PETITION
                        </a>
                        <a href="#officers-directory" className="px-8 py-3.5 bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold uppercase tracking-widest transition-all text-center rounded-sm text-xs md:text-sm">
                            VIEW DIRECTORY
                        </a>
                    </div>
                </div>

                {/* Freeform Enlarged Graphic */}
                <div className="w-full md:w-[45%] mt-16 md:mt-0 flex justify-center md:justify-end relative">
                    <div className="relative flex items-center justify-center group">
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-police-gold/20 rounded-full filter blur-[80px] opacity-20 md:opacity-40 animate-pulse transition-opacity duration-1000"></div>

                        {/* Enlarged TS Police Logo with professional hover/float animation */}
                        <div className="relative w-80 h-80 md:w-[450px] md:h-[450px] flex flex-col items-center justify-center animate-[float_6s_ease-in-out_infinite] hover:scale-[1.02] transition-transform duration-500 ease-out z-10">
                            <img
                                src="/ts_police_logo.png"
                                alt="Telangana State Police"
                                className="w-full h-full object-contain drop-shadow-2xl"
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
