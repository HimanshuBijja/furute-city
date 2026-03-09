import React from 'react';

const CommissionerMessage = () => {
    return (
        <section className="py-16 bg-white border-b border-police-border">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col md:flex-row gap-10 bg-police-light border border-police-border p-6 md:p-10 shadow-sm relative">

                    <div className="absolute top-0 left-0 w-1 h-full bg-police-navy"></div>

                    {/* Portrait Side */}
                    <div className="md:w-1/3 flex flex-col items-center">
                        {/* Official Portrait */}
                        <div className="w-full aspect-[3/4] border-4 border-white shadow-md relative overflow-hidden mb-4 bg-center bg-cover bg-[#F4F6F8] bg-[url('/sudheer_babu.jpeg')]">
                            {/* Empty container relying on background image */}
                            <div className="absolute bottom-0 w-full bg-police-navy/80 text-white text-center py-2 backdrop-blur-sm z-10">
                                <p className="font-bold text-sm tracking-widest uppercase">Official Portrait</p>
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-police-navy text-center mb-1">Shri G. Sudheer Babu, IPS</h3>
                        <p className="text-sm font-semibold text-police-gold uppercase tracking-wider text-center">Commissioner of Police</p>
                        <p className="text-xs text-slate-500 uppercase tracking-widest text-center">Future City</p>
                    </div>

                    {/* Content Side */}
                    <div className="md:w-2/3 flex flex-col justify-center">
                        <div className="border-b-2 border-police-gold pb-4 mb-6">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#1A365D] uppercase tracking-tight font-serif flex items-center gap-3">
                                <span className="w-8 h-8 flex items-center justify-center bg-police-navy text-white text-sm rounded-sm">❝</span>
                                Message from the Commissioner
                            </h2>
                        </div>

                        <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed font-serif text-justify">
                            <p className="mb-4">
                                <strong>Citizens of Future City,</strong>
                            </p>
                            <p className="mb-4">
                                Welcome to the official portal of the Future City Police Commissionerate. Our vision is aligned with maintaining robust law and order, ensuring the safety of women and children, and pioneering transparent, proactive, and citizen-centric policing methodologies.
                            </p>
                            <p className="mb-4">
                                In a rapidly expanding metropolis, the challenges we face are dynamic. The Future City Police is leveraging advanced technological infrastructure, intelligence-led policing, and community participation to curb crime effectively. We emphasize zero tolerance towards anti-social elements while remaining highly accessible to the common person.
                            </p>
                            <p>
                                I urge all citizens to utilize our online portals for grievance redressal and partner with us in our community policing initiatives. Together, we can ensure that Future City remains a secure, prosperous, and peaceful environment for everyone.
                            </p>
                        </div>

                        <div className="mt-8 flex justify-end">
                            <div className="text-right">
                                <div className="font-[cursive] text-4xl text-police-navy mb-2 opacity-80">
                                    G. Sudheer Babu
                                </div>
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Signed</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default CommissionerMessage;
