import React from 'react';
import { AlertCircle } from 'lucide-react';

const NewsTicker = () => {
    return (
        <div className="w-full bg-[#0A1A2A] text-white flex items-center shadow-md relative z-40 border-b border-police-gold/30">
            <div className="bg-police-navy py-2 px-6 flex items-center gap-2 font-bold whitespace-nowrap z-10 shadow-r-md uppercase tracking-wider text-sm flex-shrink-0">
                Welcome Message
            </div>
            <div className="ticker-wrap flex-grow overflow-hidden bg-[#0A1A2A] h-full flex items-center">
                <div className="ticker font-medium text-sm flex items-center space-x-12 whitespace-nowrap text-[#E9C46A]">
                    <span>Welcome to the Official Portal of the Future City Police Commissionerate. Dedicated to transparency, technological integration, and citizen-centric safety protocols. We stand committed to serving and protecting the public.</span>
                    <span>For emergencies, always dial 100 or 112. Together we can build a safer, stronger community. Explore our E-Services for quick assistance and grievance redressal.</span>
                </div>
            </div>
        </div>
    );
};

export default NewsTicker;
