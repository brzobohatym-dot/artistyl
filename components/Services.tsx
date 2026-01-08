import React from 'react';

const Services: React.FC = () => {
    const services = [
        {
            title: 'Kamenné obklady',
            description: 'Prémiové přírodní a umělé kameny pro interiéry i exteriéry. Vytvořte jedinečnou atmosféru s nadčasovým designem.',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            ),
            features: ['Přírodní kámen', 'Dekorativní obklady', 'Odolné materiály']
        },
        {
            title: 'Cihlové obklady',
            description: 'Autentické cihlové prvky dodávající prostoru rustikální charakter a moderní eleganci současně.',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM14 13a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1h-4a1 1 0 01-1-1v-6z" />
                </svg>
            ),
            features: ['Rustikální design', 'Moderní styly', 'Dlouhá životnost']
        },
        {
            title: 'Dlažby',
            description: 'Široká škála kvalitních dlaždic pro každý prostor - od obývacích pokojů po terasy.',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM14 13a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1h-4a1 1 0 01-1-1v-6z" />
                </svg>
            ),
            features: ['Interiérové dlažby', 'Exteriérové dlažby', 'Protiskluzové povrchy']
        },
        {
            title: 'Podlahy',
            description: 'Designové podlahové krytiny, které spojují funkčnost s estetikou pro váš domov či komerční prostor.',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            ),
            features: ['Dřevěné podlahy', 'Laminátové podlahy', 'Vinylové podlahy']
        },
        {
            title: 'Maloobchod & Velkoobchod',
            description: 'Kompletní servis pro individuální zákazníky i stavební firmy s výhodnými cenami.',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
            ),
            features: ['Osobní přístup', 'Velkoobchodní slevy', 'Rychlé dodání']
        },
        {
            title: 'Poradenství',
            description: 'Odborné poradenství při výběru materiálů a designových řešení pro váš projekt.',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
            ),
            features: ['Návrhy designu', 'Výběr materiálů', 'Technické konzultace']
        }
    ];

    return (
        <section id="sluzby" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Naše služby a produkty
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Kvalitní a unikátní produkty pro stavby, rekonstrukce a designové projekty
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 transform hover:-translate-y-2"
                        >
                            <div className="text-blue-600 mb-4">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 mb-6">
                                {service.description}
                            </p>
                            <ul className="space-y-2">
                                {service.features.map((feature, fIndex) => (
                                    <li key={fIndex} className="flex items-center text-gray-700">
                                        <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-16 bg-blue-600 rounded-2xl p-8 md:p-12 text-white text-center">
                    <h3 className="text-3xl font-bold mb-4">Showroom plný inspirace</h3>
                    <p className="text-xl mb-6 opacity-90">
                        Navštivte naši prodejnu v Brně a prohlédněte si širokou nabídku kvalitních materiálů
                    </p>
                    <a
                        href="#kontakt"
                        className="inline-block px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                    >
                        Domluvte si návštěvu
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Services;
