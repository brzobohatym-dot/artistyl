import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />
            <main>
                <Hero />
                <Services />
                <Gallery />
                <Contact />
            </main>
            <Footer />
        </div>
    );
};

export default App;