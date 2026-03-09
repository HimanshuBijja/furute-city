import React, { useState } from 'react';
import { ChevronDown, ChevronRight, ShieldCheck, FileText, Phone } from 'lucide-react';

const zonesData = [
    {
        id: "zone-maheshwaram",
        name: "Maheshwaram Zone",
        dcp: { name: "K. NARAYANA REDDY, IPS", phone: "8712662004" },
        divisions: [
            {
                name: "Maheshwaram Division",
                acp: { name: "S. Janaki Reddy", phone: "8712662042" },
                stations: [
                    { name: "Maheshwaram PS", sho: "G. Raghavender Reddy", phone: "8712662684" },
                    { name: "Kandukur PS", sho: "H.Venkateshwarlu", phone: "8712662687" }
                ]
            },
            {
                name: "Ibrahimpatnam Division",
                acp: { name: "K.P.V. Raju", phone: "" },
                stations: [
                    { name: "Ibrahimpatnam PS", sho: "M.Mahendar Reddy", phone: "8712662419" },
                    { name: "Manchal PS", sho: "A.Madhu", phone: "8712662654" },
                    { name: "Yacharam PS", sho: "A.Nandheeshwar Reddy", phone: "8712662657" },
                    { name: "Hyd. Green Pharma City PS", sho: "B.Sathyanarayana", phone: "8712662726" }
                ]
            },
            {
                name: "Amangal Division",
                acp: { name: "S. Janaki Reddy / Incharge", phone: "8712680422" },
                stations: [
                    { name: "Amangal PS", sho: "B. Venkatesh", phone: "8712663339" },
                    { name: "Madgul PS", sho: "T.Venu Gopal", phone: "8712662674" },
                    { name: "Thalakonda Pally PS", sho: "A. Srikanth", phone: "8712663341" },
                    { name: "Kadthal PS", sho: "Chanda Gangadhar", phone: "8712680425" }
                ]
            }
        ]
    },
    {
        id: "zone-shadnagar",
        name: "Shadnagar Zone",
        dcp: { name: "CH SHIREESHA", phone: "8712663444" },
        divisions: [
            {
                name: "Shadnagar Division",
                acp: { name: "S.Laxminarayana", phone: "8712680302" },
                stations: [
                    { name: "Shadnagar PS", sho: "P. Vijay Kumar", phone: "8712663329" },
                    { name: "Kondurg PS", sho: "L. Ravinder Naik", phone: "8712663626" },
                    { name: "Choudarigudem PS", sho: "K Vijay", phone: "8712663360" }
                ]
            },
            {
                name: "Kothuru Division",
                acp: { name: "Kothuru ACP", phone: "" },
                stations: [
                    { name: "Nandigama PS", sho: "P Prasad", phone: "8712663359" },
                    { name: "Kothuru PS", sho: "G Narsaiah", phone: "8712680427" },
                    { name: "Keshampet PS", sho: "B. Narahari", phone: "8712680421" }
                ]
            }
        ]
    },
    {
        id: "zone-chevella",
        name: "Chevella Zone",
        dcp: { name: "YOGESH GOWTHAM IPS", phone: "8712663029" },
        divisions: [
            {
                name: "Chevella Division",
                acp: { name: "B. Kishan", phone: "8712680304" },
                stations: [
                    { name: "Chevella PS", sho: "M Bhoopal Sridhar", phone: "8712663449" },
                    { name: "Mokilla PS", sho: "B Veera Babu", phone: "8712663499" },
                    { name: "Shankar Pally PS", sho: "K. Srinivas Goud", phone: "8712663466" }
                ]
            },
            {
                name: "Moinabad Division",
                acp: { name: "Moinabad ACP", phone: "" },
                stations: [
                    { name: "Moinabad PS", sho: "G Pavan Kumar Reddy", phone: "8712680399" },
                    { name: "Shabad PS", sho: "B. Kantha Reddy", phone: "8712663456" },
                    { name: "Shamshabad/Pedda Shapur PS", sho: "K. Narendar Reddy", phone: "8712663308" }
                ]
            }
        ]
    },
    {
        id: "zone-traffic",
        name: "Traffic Zone",
        dcp: { name: "Shivam Upadhyaya, IPS", phone: "8712665326" },
        divisions: [
            {
                name: "Shadnagar Traffic",
                acp: { name: "Shadnagar Traffic ACP", phone: "" },
                stations: [
                    { name: "Shadnagar Traffic PS", sho: "S CHANDRA SHEKAR", phone: "8712663629" }
                ]
            },
            {
                name: "Chevella Traffic",
                acp: { name: "Chevella Traffic ACP", phone: "" },
                stations: [
                    { name: "Chevella Traffic PS", sho: "B SATHEESH", phone: "8712680396" }
                ]
            },
            {
                name: "Ibrahimpatnam Traffic",
                acp: { name: "A. Chandra Shekar", phone: "8712662820" },
                stations: [
                    { name: "Ibrahimpatnam Traffic PS", sho: "Ch.Jithender Reddy", phone: "8712662775" }
                ]
            },
            {
                name: "Maheshwaram Traffic",
                acp: { name: "Maheshwaram Traffic ACP", phone: "" },
                stations: [
                    { name: "Maheshwaram Traffic PS", sho: "G.Venkateshwar Rao", phone: "8712662776" }
                ]
            }
        ]
    }
];

const Zones = () => {
    const [expandedZone, setExpandedZone] = useState("zone-maheshwaram");

    const toggleZone = (id) => {
        setExpandedZone(expandedZone === id ? null : id);
    };

    return (
        <section className="py-16 bg-white border-b border-police-border">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col items-center mb-10 relative pb-4">
                    <h2 className="text-3xl font-bold text-police-navy uppercase tracking-wider font-serif">Jurisdictional Hierarchy</h2>
                    <div className="w-24 h-1 bg-police-gold mt-4"></div>
                    <p className="text-sm text-center text-slate-500 mt-4 max-w-2xl">
                        The structural breakdown of the Future City Police mechanism across varied Zones, Divisions, and Police Stations detailing commanding officers.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto border border-police-border shadow-sm bg-white">
                    {zonesData.map((zone, zIdx) => (
                        <div key={zone.id} className={`${zIdx !== 0 ? 'border-t border-police-border' : ''}`}>
                            <button
                                onClick={() => toggleZone(zone.id)}
                                className={`w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none transition-colors ${expandedZone === zone.id ? 'bg-[#0f2c42] text-white' : 'bg-slate-50 text-police-navy hover:bg-slate-100'}`}
                            >
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-3">
                                        {expandedZone === zone.id ? <ChevronDown className="w-5 h-5 text-police-gold" /> : <ChevronRight className="w-5 h-5 text-slate-400" />}
                                        <h3 className="text-lg font-bold uppercase tracking-wide">
                                            {zone.name}
                                        </h3>
                                    </div>
                                    <div className={`pl-8 text-xs font-medium ${expandedZone === zone.id ? 'text-slate-300' : 'text-slate-500'}`}>
                                        DCP: <strong>{zone.dcp.name}</strong> {zone.dcp.phone && <span>(Ph: {zone.dcp.phone})</span>}
                                    </div>
                                </div>

                                <div className="text-xs font-semibold px-2 py-1 bg-white/20 rounded-sm uppercase tracking-widest hidden sm:block">
                                    DCP Office
                                </div>
                            </button>

                            {expandedZone === zone.id && (
                                <div className="bg-white p-6 md:p-8">
                                    <div className="grid grid-cols-1 gap-6">
                                        {zone.divisions.map((div, dIdx) => (
                                            <div key={dIdx} className="border border-slate-200 rounded-sm overflow-hidden">
                                                <div className="bg-police-light border-b border-slate-200 px-4 py-3 flex items-center justify-between flex-wrap gap-2">
                                                    <h4 className="text-sm font-bold text-police-navy uppercase flex items-center gap-2 w-full md:w-auto">
                                                        <ShieldCheck className="w-4 h-4 text-police-gold" />
                                                        {div.name}
                                                    </h4>
                                                    <div className="flex items-center gap-3 w-full md:w-auto text-xs">
                                                        <span className="text-slate-600">ACP: <strong className="text-police-navy">{div.acp.name}</strong></span>
                                                        {div.acp.phone && <span className="text-slate-500 flex items-center gap-1"><Phone className="w-3 h-3" /> {div.acp.phone}</span>}
                                                        <span className="text-[10px] bg-slate-200 px-1.5 py-0.5 uppercase font-bold text-slate-600 rounded-sm ml-auto md:ml-0">HQ</span>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                                                    {div.stations.map((station, sIdx) => (
                                                        <div key={sIdx} className="p-4 border-b border-r border-slate-100 hover:bg-slate-50 transition-colors last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0 group">
                                                            <div className="flex items-start gap-2">
                                                                <FileText className="w-4 h-4 text-slate-400 mt-0.5" />
                                                                <div>
                                                                    <h5 className="text-sm font-bold text-slate-700 group-hover:text-police-navy mb-1">{station.name}</h5>
                                                                    <div className="text-xs text-slate-500 space-y-0.5">
                                                                        <p>SHO: <strong className="text-slate-600">{station.sho}</strong></p>
                                                                        <p className="flex items-center gap-1 text-police-navy font-semibold"><Phone className="w-3 h-3 text-police-gold" /> {station.phone}</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Zones;
