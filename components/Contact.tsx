import React from 'react';

const Contact: React.FC = () => {
    const openingHours = [
        { day: 'Pondělí', hours: '8:00 - 17:00' },
        { day: 'Úterý', hours: '8:00 - 18:00' },
        { day: 'Středa', hours: '8:00 - 16:00' },
        { day: 'Čtvrtek', hours: '8:00 - 16:00' },
        { day: 'Pátek', hours: '8:00 - 14:00' },
        { day: 'Sobota', hours: 'ZAVŘENO' },
        { day: 'Neděle', hours: 'ZAVŘENO' }
    ];

    return (
        <section id="kontakt" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Kontaktujte nás
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Jsme tu pro vás. Navštivte náš showroom nebo nás kontaktujte.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <div className="space-y-8">
                        <div className="bg-white rounded-xl shadow-lg p-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Kontaktní informace</h3>

                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-semibold text-gray-900">Adresa</p>
                                        <p className="mt-1 text-gray-600">
                                            Obřanská 1019/103A<br />
                                            614 00 Brno - Maloměřice a Obřany
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-semibold text-gray-900">Telefon</p>
                                        <a href="tel:+420602536105" className="mt-1 text-blue-600 hover:text-blue-700 font-medium">
                                            +420 602 536 105
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-semibold text-gray-900">Email</p>
                                        <a href="mailto:artstyl@artstyl.cz" className="mt-1 text-blue-600 hover:text-blue-700 font-medium">
                                            artstyl@artstyl.cz
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-semibold text-gray-900">IČO / DIČ</p>
                                        <p className="mt-1 text-gray-600">
                                            IČO: 44072562<br />
                                            DIČ: CZ6509250077
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-blue-600 rounded-xl shadow-lg p-8 text-white">
                            <h3 className="text-2xl font-bold mb-4">Parkování</h3>
                            <p className="text-blue-100">
                                K dispozici parkování přímo u areálu firmy. Po telefonické domluvě je možné otevření i mimo provozní dobu včetně víkendů.
                            </p>
                        </div>
                    </div>

                    {/* Opening Hours */}
                    <div className="space-y-8">
                        <div className="bg-white rounded-xl shadow-lg p-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Otevírací doba</h3>
                            <div className="space-y-4">
                                {openingHours.map((item, index) => (
                                    <div
                                        key={index}
                                        className={`flex justify-between items-center py-3 border-b border-gray-200 last:border-0 ${
                                            item.hours === 'ZAVŘENO' ? 'opacity-50' : ''
                                        }`}
                                    >
                                        <span className="font-medium text-gray-900">{item.day}</span>
                                        <span className={`font-semibold ${
                                            item.hours === 'ZAVŘENO' ? 'text-red-600' : 'text-green-600'
                                        }`}>
                                            {item.hours}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                                <p className="text-sm text-gray-700">
                                    <span className="font-semibold text-blue-600">Tip:</span> Doporučujeme si předem domluvit schůzku pro individuální konzultaci a prohlídku showroomu.
                                </p>
                            </div>
                        </div>

                        {/* Map placeholder */}
                        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                            <div className="aspect-video bg-gray-200 relative">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2605.7846785937397!2d16.636147!3d49.234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4712944e23e3d5f1%3A0x8b5e5c7d5e8a6f5c!2sOb%C5%99ansk%C3%A1%201019%2F103A%2C%20614%2000%20Brno-Malo%C5%99ice!5e0!3m2!1scs!2scz!4v1234567890"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="absolute inset-0"
                                ></iframe>
                            </div>
                            <div className="p-4 bg-gray-50">
                                <a
                                    href="https://www.google.com/maps/dir//Obřanská+1019/103A,+614+00+Brno-Maloměřice"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center text-blue-600 hover:text-blue-700 font-medium"
                                >
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                                    </svg>
                                    Zobrazit trasu na Google Maps
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
