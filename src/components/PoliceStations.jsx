import React from 'react';
import { Phone, MapPin, Building, User } from 'lucide-react';

const stations = [
    { name: "Maheshwaram PS", sho: "G. Raghavender Reddy", area: "Maheshwaram Division", phone: "8712662684" },
    { name: "Kandukur PS", sho: "H.Venkateshwarlu", area: "Maheshwaram Division", phone: "8712662687" },
    { name: "Ibrahimpatnam PS", sho: "M.Mahendar Reddy", area: "Ibrahimpatnam Division", phone: "8712662419" },
    { name: "Manchal PS", sho: "A.Madhu", area: "Ibrahimpatnam Division", phone: "8712662654" },
    { name: "Yacharam PS", sho: "A.Nandheeshwar Reddy", area: "Ibrahimpatnam Division", phone: "8712662657" },
    { name: "Hyd. Green Pharma City PS", sho: "B.Sathyanarayana", area: "Ibrahimpatnam Division", phone: "8712662726" },
    { name: "Amangal PS", sho: "B. Venkatesh", area: "Amangal Division", phone: "8712663339" },
    { name: "Madgul PS", sho: "T.Venu Gopal", area: "Amangal Division", phone: "8712662674" },
    { name: "Thalakonda Pally PS", sho: "A. Srikanth", area: "Amangal Division", phone: "8712663341" },
    { name: "Kadthal PS", sho: "Chanda Gangadhar", area: "Amangal Division", phone: "8712680425" },
    { name: "Shadnagar PS", sho: "P. Vijay Kumar", area: "Shadnagar Division", phone: "8712663329" },
    { name: "Kondurg PS", sho: "L. Ravinder Naik", area: "Shadnagar Division", phone: "8712663626" },
    { name: "Choudarigudem PS", sho: "K Vijay", area: "Shadnagar Division", phone: "8712663360" },
    { name: "Nandigama PS", sho: "P Prasad", area: "Kothuru Division", phone: "8712663359" },
    { name: "Kothuru PS", sho: "G Narsaiah", area: "Kothuru Division", phone: "8712680427" },
    { name: "Keshampet PS", sho: "B. Narahari", area: "Kothuru Division", phone: "8712680421" },
    { name: "Chevella PS", sho: "M Bhoopal Sridhar", area: "Chevella Division", phone: "8712663449" },
    { name: "Mokilla PS", sho: "B Veera Babu", area: "Chevella Division", phone: "8712663499" },
    { name: "Shankar Pally PS", sho: "K. Srinivas Goud", area: "Chevella Division", phone: "8712663466" },
    { name: "Moinabad PS", sho: "G Pavan Kumar Reddy", area: "Moinabad Division", phone: "8712680399" },
    { name: "Shabad PS", sho: "B. Kantha Reddy", area: "Moinabad Division", phone: "8712663456" },
    { name: "Shamshabad PS", sho: "K. Narendar Reddy", area: "Moinabad Division", phone: "8712663308" }
];

const PoliceStations = () => {
    return (
        <section className="py-16 bg-white border-b border-police-border">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col items-center mb-10 relative pb-4">
                    <h2 className="text-3xl font-bold text-police-navy uppercase tracking-wider font-serif text-center">Police Stations Directory</h2>
                    <div className="w-24 h-1 bg-police-gold mt-4"></div>
                </div>

                {/* Directory Header Bar */}
                <div className="bg-police-navy text-white px-6 py-4 flex items-center justify-between shadow-sm mb-6 flex-wrap gap-4">
                    <h3 className="font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                        <Building className="w-5 h-5 text-police-gold" /> Official Directory List
                    </h3>
                    <div className="flex gap-4">
                        <span className="text-xs bg-white/10 px-3 py-1.5 rounded-sm font-semibold text-white uppercase flex items-center gap-2">
                            Total Stations: <span className="bg-police-gold text-police-navy px-1.5 rounded-sm">{stations.length}</span>
                        </span>
                        <button className="bg-white text-police-navy text-xs font-bold uppercase py-1.5 px-4 rounded-sm border border-transparent hover:bg-transparent hover:text-white hover:border-white transition-colors">
                            Download PDF
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stations.map((station, idx) => (
                        <div key={idx} className="bg-[#F8FAFC] border border-slate-200 p-5 hover:border-police-navy transition-colors hover:shadow-md group flex flex-col relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-2 opacity-5">
                                <Building className="w-16 h-16" />
                            </div>

                            <h3 className="text-[1.1rem] font-bold text-[#1A365D] uppercase mb-1 truncate group-hover:text-police-gold transition-colors z-10" title={station.name}>
                                {station.name}
                            </h3>
                            <div className="w-12 h-0.5 bg-police-gold mb-4 z-10"></div>

                            <div className="space-y-3 mt-auto z-10">
                                <div className="flex items-center gap-2 text-xs text-slate-600 bg-white p-2 border border-slate-100 rounded-sm">
                                    <User className="w-3.5 h-3.5 text-police-navy shrink-0" />
                                    <span className="truncate">SHO: <strong>{station.sho}</strong></span>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 border-t border-slate-200 pt-3">
                                    <div className="flex items-center gap-2 text-xs text-slate-500 w-full sm:w-1/2">
                                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                        <span className="truncate" title={station.area}>{station.area}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm font-bold text-police-navy w-full sm:w-1/2">
                                        <Phone className="w-3.5 h-3.5 text-police-gold shrink-0" />
                                        <span>{station.phone}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default PoliceStations;
