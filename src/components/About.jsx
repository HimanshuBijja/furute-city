import React from 'react';
import { Shield, BookOpen, Target, Scale } from 'lucide-react';

const values = [
    {
        icon: <Target className="w-8 h-8" />,
        title: "Our Mission",
        desc: "To uphold the law fairly and firmly; to prevent crime; to pursue and bring to justice those who break the law; and to keep the Peace in partnership with the community."
    },
    {
        icon: <Scale className="w-8 h-8" />,
        title: "Core Values",
        desc: "Integrity, Courage, Fairness, and Dedication. We pledge to protect the constitutional rights of all citizens while maintaining strict discipline."
    },
    {
        icon: <Shield className="w-8 h-8" />,
        title: "Public Safety",
        desc: "Deployment of rapid response teams, 24x7 surveillance, and strategic presence to deter crime and respond swiftly to any emergencies."
    },
    {
        icon: <BookOpen className="w-8 h-8" />,
        title: "Governance",
        desc: "Transparent administration leveraging digital D-Gov platforms for efficient resource management and accountability at every operational tier."
    }
];

const About = () => {
    return (
        <section className="py-16 bg-[#F9FAFB] border-b border-police-border">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col items-center mb-12 relative pb-4">
                    <h2 className="text-3xl font-bold text-police-navy uppercase tracking-wider font-serif">About The Commissionerate</h2>
                    <div className="w-24 h-1 bg-police-gold mt-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    <div className="bg-white p-8 border-t-4 border-police-navy shadow-sm">
                        <h3 className="text-xl font-bold text-[#1A365D] uppercase tracking-wide mb-4">Overview</h3>
                        <p className="text-slate-600 leading-relaxed text-justify text-sm">
                            The Future City Police Commissionerate was established to address the unique administrative and law-enforcement requirements of a burgeoning megapolis. Structurally designed to provide decentralized and prompt service, the Commissionerate is divided into highly functional Zones, Divisions, and Police Stations.
                            <br /><br />
                            We act as an integrated mechanism integrating traffic management, cyber security, women's safety, and law & order into a singular cohesive force. Our mandate is to execute policies stipulated by the Government of Telangana with absolute impartiality and vigor.
                        </p>
                        <button className="mt-6 text-police-navy font-bold text-sm uppercase flex items-center gap-2 hover:text-police-gold transition-colors">
                            Read Full History <span>&rarr;</span>
                        </button>
                    </div>

                    <div className="flex flex-col h-full bg-white border border-slate-200 shadow-sm p-2">
                        <div className="w-full h-full relative overflow-hidden bg-slate-100 flex items-center justify-center min-h-[300px]">
                            {/* The user should place press_talk.jpeg in their public folder */}
                            <img
                                src="/press_talk.jpeg"
                                alt="Press Talk"
                                className="object-cover w-full h-full absolute inset-0"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                }}
                            />
                            {/* Fallback if the image is missing */}
                            <div className="hidden flex-col items-center justify-center text-slate-400 p-6 text-center z-10">
                                <span className="text-xl font-bold mb-2">IMAGE PLACEHOLDER</span>
                                <span className="text-sm">Please add <strong className="text-police-navy">press_talk.jpeg</strong> to the public folder.</span>
                            </div>
                        </div>
                        <div className="bg-police-navy text-white text-xs font-bold uppercase tracking-widest py-2 px-4 text-center mt-2">
                            Press Talk
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
