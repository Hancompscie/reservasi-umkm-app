import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 relative overflow-hidden">
            <div className="absolute top-20 left-10 w-64 h-64 bg-blue-600 rounded-full blur-[120px] opacity-20 animate-float-slow"></div>
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-600 rounded-full blur-[120px] opacity-15 animate-float-slow" style={{ animationDelay: '3s' }}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500 rounded-full blur-[120px] opacity-10 animate-float-slow" style={{ animationDelay: '6s' }}></div>

            <nav className="relative z-20 container mx-auto px-6 py-6 animate-nav">
                <div className="flex justify-between items-center">
                    <div className="text-2xl font-bold cursor-pointer">
                        <span className="text-white">Reservasi</span>
                        <span className="text-white">UMKM</span>
                    </div>
                    <div className="hidden md:flex gap-8">
                        <button onClick={() => navigate('/booking')} className="text-white hover:text-gray-300 transition-all duration-300">Book</button>
                    </div>
                    <div className="flex gap-4">
                        <button onClick={() => navigate('/login')} className="px-5 py-2 rounded-xl text-white border border-gray-700 hover:bg-gray-800 transition-all duration-300 hover:scale-105">
                            Sign In
                        </button>
                        <button onClick={() => navigate('/booking')} className="px-5 py-2 rounded-xl bg-transparent border border-white text-white font-semibold hover:bg-white/10 transition-all duration-300 hover:scale-105">
                            Get Started
                        </button>
                    </div>
                </div>
            </nav>

            <div className="relative z-10 container mx-auto px-6 py-20">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="inline-block mb-4 animate-fade-up-slow">
                        <span className="px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700 text-white text-sm">Enterprise Grade Reservation Infrastructure</span>
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-up-slow delay-150">
                        Reservation Management
                        <br />
                        <span className="text-white">Engineered for Efficiency</span>
                    </h1>
                    
                    <p className="text-white text-lg md:text-xl mb-10 max-w-2xl mx-auto animate-fade-up-slow delay-300">
                        A comprehensive real time scheduling infrastructure with native WhatsApp integration.
                        <br />
                        Deploy in minutes. Scale effortlessly.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up-slow delay-450">
                        <button onClick={() => navigate('/booking')} className="px-8 py-4 rounded-xl bg-transparent border border-white text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-white/10">
                            Initialize Booking
                        </button>
                        <button onClick={() => navigate('/login')} className="px-8 py-4 rounded-xl border border-gray-700 text-white font-semibold text-lg hover:bg-gray-800 transition-all duration-300 hover:scale-105">
                            Access Dashboard
                        </button>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-24">
                    {[
                        { icon: '📅', title: 'Asynchronous Scheduling', desc: 'Twenty four seven availability with zero latency confirmation and automated conflict resolution.', nav: '/booking' },
                        { icon: '📊', title: 'Analytics Dashboard', desc: 'Comprehensive telemetry with real time metrics, revenue tracking, and predictive insights.', nav: '/login' },
                        { icon: '💬', title: 'WhatsApp Webhook', desc: 'Event driven push notifications with guaranteed delivery and read receipts.', nav: '/booking' }
                    ].map((item, idx) => (
                        <div key={idx} onClick={() => navigate(item.nav)} className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-800 hover:border-blue-500/50 transition-all duration-400 cursor-pointer group hover:-translate-y-2 hover:shadow-2xl animate-fade-up-slow" style={{ animationDelay: `${0.5 + idx * 0.1}s` }}>
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                            <h3 className="text-white text-xl font-semibold mb-2">{item.title}</h3>
                            <p className="text-white/70 group-hover:text-white transition-all duration-300">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-24 text-center animate-fade-up-slow delay-600">
                    <div className="inline-flex flex-wrap justify-center gap-8 p-6 rounded-2xl bg-gray-900/50 backdrop-blur-xl border border-gray-800">
                        {[
                            { icon: '⚡', title: 'Low Latency', desc: 'Sub one hundred millisecond response time' },
                            { icon: '🔒', title: 'Zero Trust Security', desc: 'End to end encryption' },
                            { icon: '📈', title: 'Infinite Scale', desc: 'Horizontally scalable architecture' }
                        ].map((item, idx) => (
                            <div key={idx} className="text-center px-6 hover:scale-105 transition-transform duration-300">
                                <div className="text-2xl text-white mb-2 animate-pulse-glow" style={{ animationDelay: `${idx * 1}s` }}>{item.icon}</div>
                                <div className="text-white font-medium">{item.title}</div>
                                <div className="text-white/60 text-sm">{item.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes floatSlow {
                    0%, 100% { transform: translateY(0px) translateX(0px); }
                    33% { transform: translateY(-15px) translateX(10px); }
                    66% { transform: translateY(10px) translateX(-5px); }
                }
                @keyframes fadeUpSlow {
                    from { opacity: 0; transform: translateY(40px); filter: blur(8px); }
                    to { opacity: 1; transform: translateY(0); filter: blur(0); }
                }
                @keyframes navSlide {
                    from { opacity: 0; transform: translateY(-30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes pulseGlow {
                    0%, 100% { opacity: 0.6; text-shadow: 0 0 0px rgba(255,255,255,0); }
                    50% { opacity: 1; text-shadow: 0 0 20px rgba(255,255,255,0.3); }
                }
                .animate-float-slow { animation: floatSlow 12s ease-in-out infinite; }
                .animate-fade-up-slow { animation: fadeUpSlow 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards; opacity: 0; }
                .animate-nav { animation: navSlide 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards; }
                .animate-pulse-glow { animation: pulseGlow 3s ease-in-out infinite; }
                .transition-all-duration-400 { transition: all 0.4s cubic-bezier(0.2, 0.9, 0.4, 1.1); }
                .delay-150 { animation-delay: 0.15s; }
                .delay-300 { animation-delay: 0.3s; }
                .delay-450 { animation-delay: 0.45s; }
                .delay-600 { animation-delay: 0.6s; }
            `}</style>
        </div>
    );
};

export default LandingPage;