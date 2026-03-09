import React from 'react';

const campaigns = [
    {
        title: "Fake Websites. Real Losses.",
        description: "Think. Verify. Then Act. Don't enter OTPs on unknown sites or click unknown payment links.",
        image: "/sm/page1_img2.jpg", // Using one of the provided sm images
        tag: "CYBER SAFETY"
    },
    {
        title: "Say No. Save Lives.",
        description: "Drugs may offer a moment of escape but leave a lifetime of damage.",
        image: "/sm/page1_img3.jpg",
        tag: "ANTI-DRUG"
    },
    {
        title: "Don't Overshare Online",
        description: "Your personal information is valuable to cyber criminals. Stay vigilant and protect your identity.",
        image: "/sm/page1_img9.jpg",
        tag: "ONLINE SAFETY"
    },
    {
        title: "10 KG Ganja Seized",
        description: "SOT teams successfully seized narcotics and apprehended suspects in Kandukur.",
        image: "/sm/page1_img1.jpg",
        tag: "NARCOTICS"
    }
];

const SafetyAwareness = () => {
    return (
        <section className="py-16 bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                {/* Header Section */}
                <div className="flex flex-col items-center mb-12 text-center max-w-3xl mx-auto">
                    <span className="bg-police-navy text-white text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
                        PUBLIC AWARENESS
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-police-navy mb-4 font-serif">
                        Safety & Awareness <span className="text-[#3E638D]">Campaigns</span>
                    </h2>
                    <p className="text-slate-500 font-medium text-sm md:text-base px-4 leading-relaxed">
                        The following awareness creatives have been circulated through our official social media handles to educate and alert the public on important safety issues.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {campaigns.map((campaign, idx) => (
                        <div key={idx} className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col group">

                            {/* Image Container with Tag inside */}
                            <div className="relative aspect-square overflow-hidden bg-slate-100 flex-shrink-0">
                                <span className="absolute top-4 left-4 z-10 bg-police-navy/90 text-white text-[10px] font-bold tracking-wider px-3 py-1 rounded-full shadow-md backdrop-blur-sm">
                                    {campaign.tag}
                                </span>
                                <img
                                    src={campaign.image}
                                    alt={campaign.title}
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            {/* Text Content */}
                            <div className="p-6 flex flex-col flex-grow text-left">
                                <h3 className="font-bold text-police-navy text-lg mb-2 leading-tight">
                                    {campaign.title}
                                </h3>
                                <p className="text-sm text-slate-500 font-medium leading-relaxed">
                                    {campaign.description}
                                </p>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default SafetyAwareness;
