import React from 'react';

const Gallery: React.FC = () => {
    const projects = [
        {
            title: 'Moderní obývací pokoj',
            category: 'Kamenný obklad',
            image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80'
        },
        {
            title: 'Rustikální kuchyně',
            category: 'Cihlový obklad',
            image: 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800&q=80'
        },
        {
            title: 'Elegantní koupelna',
            category: 'Dlažba',
            image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80'
        },
        {
            title: 'Venkovní terasa',
            category: 'Exteriérová dlažba',
            image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&q=80'
        },
        {
            title: 'Designový prostor',
            category: 'Kamenný obklad',
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80'
        },
        {
            title: 'Průmyslový styl',
            category: 'Cihlový obklad',
            image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80'
        }
    ];

    return (
        <section id="galerie" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Realizované projekty
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Inspirujte se našimi realizacemi a objevte možnosti, jak proměnit váš prostor
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 aspect-square"
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <div className="text-sm font-semibold text-blue-400 mb-2">
                                        {project.category}
                                    </div>
                                    <h3 className="text-2xl font-bold">
                                        {project.title}
                                    </h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-lg text-gray-600 mb-6">
                        Chcete vidět více inspirace? Navštivte náš showroom v Brně.
                    </p>
                    <a
                        href="#kontakt"
                        className="inline-block px-8 py-4 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105"
                    >
                        Domluvte si návštěvu showroomu
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
