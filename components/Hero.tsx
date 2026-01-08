import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
            <div className="absolute inset-0 bg-black opacity-50"></div>
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDEzNGg0djJoLTR6bTAtNGg0djJoLTR6bTAgNGg0djJoLTR6bTAtNGg0djJoLTR6bTAgNGg0djJoLTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
                <div className="text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                        <span className="block">ArtStyl</span>
                        <span className="block text-blue-400 mt-2">Umění v kameni a designu</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                        Kamenné a cihlové obklady, dlažby a podlahy pro vaše stavby, rekonstrukce a designové projekty
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a
                            href="#kontakt"
                            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                            Kontaktujte nás
                        </a>
                        <a
                            href="#sluzby"
                            className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-semibold rounded-lg transition-all duration-300"
                        >
                            Naše služby
                        </a>
                    </div>
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-6">
                            <div className="text-4xl font-bold text-blue-400 mb-2">15+</div>
                            <div className="text-gray-300">Let zkušeností</div>
                        </div>
                        <div className="p-6">
                            <div className="text-4xl font-bold text-blue-400 mb-2">500+</div>
                            <div className="text-gray-300">Spokojených zákazníků</div>
                        </div>
                        <div className="p-6">
                            <div className="text-4xl font-bold text-blue-400 mb-2">1000+</div>
                            <div className="text-gray-300">Realizovaných projektů</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
                </svg>
            </div>
        </section>
    );
};

export default Hero;
