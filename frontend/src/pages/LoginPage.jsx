import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const LoginPage = () => {
    const [email, setEmail] = useState('admin@saloon.com');
    const [password, setPassword] = useState('admin123');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const success = await login(email, password);
        setLoading(false);
        if (success) navigate('/admin');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 relative overflow-hidden flex items-center justify-center px-4">
            <div className="absolute top-20 left-10 w-64 h-64 bg-blue-600 rounded-full blur-[120px] opacity-20 animate-float-slow"></div>
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-600 rounded-full blur-[120px] opacity-15 animate-float-slow" style={{ animationDelay: '3s' }}></div>
            
            <div className="relative z-10 w-full max-w-md animate-fade-up-slow">
                <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-800">
                    <div className="text-center mb-8">
                        <div className="text-3xl font-bold mb-2">
                            <span className="text-white">Reservasi</span>
                            <span className="text-white">UMKM</span>
                        </div>
                        <p className="text-white/80">Authenticate to access the management console</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300"
                                placeholder="Email address"
                                required
                            />
                        </div>
                        <div className="mb-6">
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300"
                                placeholder="Password"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-600/30 disabled:opacity-50 disabled:hover:scale-100"
                        >
                            {loading ? (
                                <span className="inline-flex items-center gap-2">
                                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Authenticating...
                                </span>
                            ) : 'Sign In'}
                        </button>
                    </form>

                    <div className="mt-6 text-center text-white/50 text-sm animate-fade-up-slow delay-300">
                        Sandbox credentials: admin@saloon.com / admin123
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
                    from { opacity: 0; transform: translateY(30px); filter: blur(8px); }
                    to { opacity: 1; transform: translateY(0); filter: blur(0); }
                }
                .animate-float-slow { animation: floatSlow 12s ease-in-out infinite; }
                .animate-fade-up-slow { animation: fadeUpSlow 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards; opacity: 0; }
                .delay-300 { animation-delay: 0.3s; }
            `}</style>
        </div>
    );
};

export default LoginPage;