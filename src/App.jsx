import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CommissionerMessage from './components/CommissionerMessage';
import About from './components/About';
import SafetyAwareness from './components/SafetyAwareness';
import Zones from './components/Zones';
import MapSection from './components/MapSection';
import PoliceStations from './components/PoliceStations';
import CitizenServices from './components/CitizenServices';
import SocialMedia from './components/SocialMedia';
import Footer from './components/Footer';

function App() {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-800 selection:bg-police-navy selection:text-police-gold">
            <Navbar />
            <main>
                <Hero />
                <CommissionerMessage />
                <About />
                <SafetyAwareness />
                <Zones />
                <MapSection />
                <PoliceStations />
                <CitizenServices />
                <SocialMedia />
            </main>
            <Footer />
        </div>
    );
}

export default App;
