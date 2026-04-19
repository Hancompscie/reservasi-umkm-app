import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const API_URL = 'http://localhost:5000/api';

const BookingPage = () => {
    const navigate = useNavigate();
    const [services, setServices] = useState([]);
    const [selectedService, setSelectedService] = useState('');
    const [formData, setFormData] = useState({
        customer_name: '',
        customer_phone: '',
        date: '',
        time: '',
        notes: ''
    });
    const [availableSlots, setAvailableSlots] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchServices();
    }, []);

    useEffect(() => {
        if (formData.date && selectedService) {
            fetchAvailableSlots();
        }
    }, [formData.date, selectedService]);

    const fetchServices = async () => {
        try {
            const res = await axios.get(`${API_URL}/services/public`);
            setServices(res.data.services);
            if (res.data.services.length > 0) {
                setSelectedService(res.data.services[0].id);
            }
        } catch (error) {
            toast.error('Failed to fetch service catalog');
        }
    };

    const fetchAvailableSlots = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_URL}/reservations/available-slots`, {
                params: { date: formData.date, service_id: selectedService }
            });
            setAvailableSlots(res.data.slots);
        } catch (error) {
            toast.error('Failed to query availability');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!selectedService) {
            toast.error('Please select a service');
            return;
        }
        if (!formData.time) {
            toast.error('Please select a time slot');
            return;
        }
        
        setSubmitting(true);
        
        try {
            await axios.post(`${API_URL}/reservations`, {
                customer_name: formData.customer_name,
                customer_phone: formData.customer_phone,
                service_id: parseInt(selectedService),
                date: formData.date,
                time: formData.time,
                notes: formData.notes || ''
            });
            toast.success('Reservation confirmed');
            setTimeout(() => navigate('/'), 2000);
        } catch (error) {
            toast.error('Reservation failed');
        } finally {
            setSubmitting(false);
        }
    };

    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 relative overflow-hidden">
            <div className="absolute top-20 left-10 w-64 h-64 bg-blue-600 rounded-full blur-[120px] opacity-20 animate-float-slow"></div>
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-600 rounded-full blur-[120px] opacity-15 animate-float-slow" style={{ animationDelay: '3s' }}></div>

            <nav className="relative z-20 container mx-auto px-6 py-6 animate-nav">
                <div className="flex justify-between items-center">
                    <div onClick={() => navigate('/')} className="text-2xl font-bold cursor-pointer">
                        <span className="text-white">Reservasi</span>
                        <span className="text-white">UMKM</span>
                    </div>
                    <button onClick={() => navigate('/login')} className="px-5 py-2 rounded-xl text-white border border-gray-700 hover:bg-gray-800 transition-all duration-300 hover:scale-105">
                        Sign In
                    </button>
                </div>
            </nav>

            <div className="relative z-10 container mx-auto px-6 py-12">
                <div className="max-w-2xl mx-auto animate-fade-up-slow">
                    <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-800">
                        <h1 className="text-2xl font-bold text-white mb-2">Schedule a Reservation</h1>
                        <p className="text-white/70 mb-6">Complete the form below to initialize a booking request</p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                value={formData.customer_name}
                                onChange={(e) => setFormData({...formData, customer_name: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300"
                                placeholder="Full name"
                                required
                            />
                            <input
                                type="tel"
                                value={formData.customer_phone}
                                onChange={(e) => setFormData({...formData, customer_phone: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300"
                                placeholder="WhatsApp number international format"
                                required
                            />
                            <select
                                value={selectedService}
                                onChange={(e) => {
                                    setSelectedService(e.target.value);
                                    setFormData({...formData, time: ''});
                                }}
                                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300"
                                required
                            >
                                {services.map(s => (
                                    <option key={s.id} value={s.id}>
                                        {s.name} — IDR {s.price.toLocaleString()}
                                    </option>
                                ))}
                            </select>
                            <input
                                type="date"
                                value={formData.date}
                                min={today}
                                onChange={(e) => setFormData({...formData, date: e.target.value, time: ''})}
                                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300"
                                required
                            />
                            {formData.date && selectedService && (
                                <div className="animate-fade-up-slow">
                                    <label className="text-white/80 text-sm mb-2 block">Select a time slot</label>
                                    {loading ? (
                                        <div className="text-center py-4 text-white/70">
                                            <svg className="animate-spin h-6 w-6 mx-auto text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            <span className="mt-2 block">Querying availability...</span>
                                        </div>
                                    ) : availableSlots.length > 0 ? (
                                        <div className="grid grid-cols-4 gap-2">
                                            {availableSlots.map(slot => (
                                                <button
                                                    key={slot}
                                                    type="button"
                                                    onClick={() => setFormData({...formData, time: slot})}
                                                    className={`py-2 rounded-xl transition-all duration-300 hover:scale-105 ${
                                                        formData.time === slot 
                                                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                                                            : 'bg-gray-800 text-white/80 hover:bg-gray-700 hover:text-white'
                                                    }`}
                                                >
                                                    {slot}
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-4 text-white/60">No availability for this date</div>
                                    )}
                                </div>
                            )}
                            <textarea
                                value={formData.notes}
                                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300"
                                rows="3"
                                placeholder="Additional notes optional"
                            />
                            <button
                                type="submit"
                                disabled={submitting || !formData.time}
                                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-600/30 disabled:opacity-50 disabled:hover:scale-100"
                            >
                                {submitting ? (
                                    <span className="inline-flex items-center gap-2 justify-center">
                                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Processing...
                                    </span>
                                ) : 'Confirm Reservation'}
                            </button>
                        </form>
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
                @keyframes navSlide {
                    from { opacity: 0; transform: translateY(-30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-float-slow { animation: floatSlow 12s ease-in-out infinite; }
                .animate-fade-up-slow { animation: fadeUpSlow 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards; opacity: 0; }
                .animate-nav { animation: navSlide 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards; }
            `}</style>
        </div>
    );
};

export default BookingPage;