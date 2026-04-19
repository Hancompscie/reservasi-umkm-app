import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import {
    LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    RadialBarChart, RadialBar, ComposedChart
} from 'recharts';

const API_URL = 'http://localhost:5000/api';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [reservations, setReservations] = useState([]);
    const [services, setServices] = useState([]);
    const [stats, setStats] = useState({
        today: { total: 0, pending: 0, confirmed: 0, completed: 0, cancelled: 0 },
        monthly: { total_revenue: 0, total_bookings: 0 },
        popular_services: [],
        recent_reservations: [],
        weekly: [
            { day: 'Mon', total: 12 },
            { day: 'Tue', total: 19 },
            { day: 'Wed', total: 15 },
            { day: 'Thu', total: 22 },
            { day: 'Fri', total: 28 },
            { day: 'Sat', total: 35 },
            { day: 'Sun', total: 30 }
        ]
    });
    const [activeTab, setActiveTab] = useState('overview');
    const [showModal, setShowModal] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [serviceForm, setServiceForm] = useState({ name: '', description: '', duration: 60, price: 0 });
    const [loading, setLoading] = useState(true);
    const [hoveredData, setHoveredData] = useState(null);

    const COLORS = ['#3B82F6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

    useEffect(() => {
        fetchData();
        fetchStats();
    }, []);

    const fetchData = async () => {
        try {
            const [res, ser] = await Promise.all([
                axios.get(`${API_URL}/reservations`),
                axios.get(`${API_URL}/services`)
            ]);
            setReservations(res.data.reservations);
            setServices(ser.data.services);
        } catch (error) {
            toast.error('Failed to fetch data');
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await axios.get(`${API_URL}/dashboard/stats`);
            if (response.data.stats) {
                setStats(response.data.stats);
            }
        } catch (error) {
            console.error('Failed to fetch stats', error);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.put(`${API_URL}/reservations/${id}/status`, { status });
            toast.success('Status updated');
            fetchData();
            fetchStats();
        } catch (error) {
            toast.error('Update failed');
        }
    };

    const deleteReservation = async (id) => {
        if (window.confirm('Permanently delete this reservation?')) {
            try {
                await axios.delete(`${API_URL}/reservations/${id}`);
                toast.success('Reservation deleted');
                fetchData();
                fetchStats();
            } catch (error) {
                toast.error('Deletion failed');
            }
        }
    };

    const saveService = async (e) => {
        e.preventDefault();
        try {
            if (editingService) {
                await axios.put(`${API_URL}/services/${editingService.id}`, serviceForm);
                toast.success('Service updated');
            } else {
                await axios.post(`${API_URL}/services`, serviceForm);
                toast.success('Service created');
            }
            setShowModal(false);
            setEditingService(null);
            setServiceForm({ name: '', description: '', duration: 60, price: 0 });
            fetchData();
        } catch (error) {
            toast.error('Operation failed');
        }
    };

    const deleteService = async (id) => {
        if (window.confirm('Permanently delete this service?')) {
            try {
                await axios.delete(`${API_URL}/services/${id}`);
                toast.success('Service deleted');
                fetchData();
            } catch (error) {
                toast.error('Deletion failed');
            }
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const getStatusBadge = (status) => {
        const config = {
            pending: { class: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30', label: 'PENDING' },
            confirmed: { class: 'bg-green-500/20 text-green-400 border border-green-500/30', label: 'CONFIRMED' },
            completed: { class: 'bg-blue-500/20 text-blue-400 border border-blue-500/30', label: 'COMPLETED' },
            cancelled: { class: 'bg-red-500/20 text-red-400 border border-red-500/30', label: 'CANCELLED' }
        };
        const { class: className, label } = config[status] || config.pending;
        return <span className={`px-2 py-1 rounded-lg text-xs font-mono font-medium ${className}`}>{label}</span>;
    };

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-gray-900/95 backdrop-blur-xl rounded-xl p-3 border border-gray-700 shadow-2xl animate-fade-in">
                    <p className="text-white/60 text-xs font-mono mb-1">{label}</p>
                    <p className="text-white font-semibold text-lg">{payload[0].value} reservations</p>
                    <div className="w-full h-px bg-gray-700 my-2"></div>
                    <p className="text-blue-400 text-xs">Click for details</p>
                </div>
            );
        }
        return null;
    };

    const StatCard = ({ title, value, icon, color, trend, trendValue }) => (
        <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-5 border border-gray-800 hover:border-blue-500/50 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-2xl group animate-fade-up-slow">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-white/50 text-xs font-mono tracking-wide uppercase">{title}</p>
                    <p className="text-3xl font-bold text-white mt-2 tracking-tight">{value}</p>
                    {trend && (
                        <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                            {trend === 'up' ? '↑' : '↓'} {trendValue} from last week
                        </div>
                    )}
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform duration-500 ease-out`}>
                    {icon}
                </div>
            </div>
        </div>
    );

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin-slow"></div>
                    <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-cyan-500 rounded-full animate-spin-slow" style={{ animationDelay: '0.2s' }}></div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
            <nav className="bg-gray-900/80 backdrop-blur-xl border-b border-gray-800 px-6 py-4 animate-nav-smooth sticky top-0 z-50">
                <div className="flex justify-between items-center">
                    <div className="text-2xl font-bold tracking-tight">
                        <span className="text-white">Reservasi</span>
                        <span className="text-white">UMKM</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-2 bg-gray-800/50 rounded-full px-3 py-1">
                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow"></div>
                            <span className="text-white/60 text-xs font-mono">System Online</span>
                        </div>
                        <span className="text-white/70 text-sm hidden md:block">Authenticated as <span className="text-blue-400 font-medium">{user?.name}</span></span>
                        <button onClick={handleLogout} className="px-4 py-2 rounded-xl text-white/80 border border-gray-700 hover:bg-gray-800 hover:text-white transition-all duration-500 ease-out hover:scale-105 hover:shadow-lg">
                            Terminate Session
                        </button>
                    </div>
                </div>
            </nav>

            <div className="container mx-auto px-6 py-8">
                <div className="flex gap-4 mb-8 animate-fade-up-slow">
                    {[
                        { id: 'overview', label: 'Overview', icon: '📊' },
                        { id: 'reservations', label: 'Reservations', icon: '📋' },
                        { id: 'services', label: 'Services', icon: '⚙️' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-500 ease-out hover:scale-105 ${
                                activeTab === tab.id 
                                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-600/30' 
                                    : 'text-white/60 hover:text-white hover:bg-gray-800/50'
                            }`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                {activeTab === 'overview' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-up-slow delay-100">
                            <StatCard title="TODAY'S RESERVATIONS" value={stats.today?.total || 0} icon="📅" color="from-blue-600 to-blue-500" />
                            <StatCard title="PENDING" value={stats.today?.pending || 0} icon="⏳" color="from-yellow-600 to-yellow-500" />
                            <StatCard title="COMPLETED" value={stats.today?.completed || 0} icon="✅" color="from-green-600 to-green-500" />
                            <StatCard title="REVENUE" value={`IDR ${(stats.monthly?.total_revenue || 0).toLocaleString()}`} icon="💰" color="from-cyan-600 to-cyan-500" trend="up" trendValue="12%" />
                        </div>

                        <div className="grid lg:grid-cols-2 gap-6">
                            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-800 animate-fade-up-slow delay-200 hover:border-blue-500/30 transition-all duration-500">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-white font-semibold text-lg">Weekly Reservation Trend</h3>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse-slow"></div>
                                        <span className="text-white/40 text-xs font-mono">Live Data</span>
                                    </div>
                                </div>
                                <ResponsiveContainer width="100%" height={320}>
                                    <AreaChart data={stats.weekly} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                                                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                                            </linearGradient>
                                            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                                                <stop offset="0%" stopColor="#3B82F6"/>
                                                <stop offset="100%" stopColor="#06B6D4"/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                                        <XAxis dataKey="day" stroke="#6b7280" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={{ stroke: '#374151' }} />
                                        <YAxis stroke="#6b7280" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={{ stroke: '#374151' }} />
                                        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#3B82F6', strokeWidth: 1, strokeDasharray: '4 4' }} />
                                        <Area type="monotone" dataKey="total" stroke="url(#lineGradient)" strokeWidth={3} fill="url(#areaGradient)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-800 animate-fade-up-slow delay-300 hover:border-blue-500/30 transition-all duration-500">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-white font-semibold text-lg">Popular Services</h3>
                                    <span className="text-white/40 text-xs font-mono">By booking count</span>
                                </div>
                                <ResponsiveContainer width="100%" height={320}>
                                    <PieChart>
                                        <Pie
                                            data={stats.popular_services}
                                            dataKey="booking_count"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={100}
                                            paddingAngle={2}
                                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                            labelLine={{ stroke: '#4b5563', strokeWidth: 1 }}
                                        >
                                            {stats.popular_services.map((entry, index) => (
                                                <Cell 
                                                    key={`cell-${index}`} 
                                                    fill={COLORS[index % COLORS.length]} 
                                                    className="cursor-pointer transition-all duration-300 hover:opacity-80 hover:scale-105"
                                                />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '12px', color: '#fff' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-800 animate-fade-up-slow delay-400">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-white font-semibold text-lg">Recent Reservations</h3>
                                <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-all duration-300 hover:scale-105">
                                    View All →
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-800">
                                            <th className="text-left py-3 text-white/40 text-xs font-mono font-medium tracking-wide">CUSTOMER</th>
                                            <th className="text-left py-3 text-white/40 text-xs font-mono font-medium tracking-wide">SERVICE</th>
                                            <th className="text-left py-3 text-white/40 text-xs font-mono font-medium tracking-wide">DATE</th>
                                            <th className="text-left py-3 text-white/40 text-xs font-mono font-medium tracking-wide">TIME</th>
                                            <th className="text-left py-3 text-white/40 text-xs font-mono font-medium tracking-wide">STATUS</th>
                                            <th className="text-left py-3 text-white/40 text-xs font-mono font-medium tracking-wide">ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.recent_reservations?.slice(0, 5).map((res, idx) => (
                                            <tr key={res.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-all duration-300 group animate-fade-up-slow" style={{ animationDelay: `${0.4 + idx * 0.05}s` }}>
                                                <td className="py-3 text-white font-medium">{res.customer_name}</td>
                                                <td className="py-3 text-white/60">{res.service_name || '—'}</td>
                                                <td className="py-3 text-white/60 font-mono text-sm">{res.date}</td>
                                                <td className="py-3 text-white/60 font-mono text-sm">{res.time}</td>
                                                <td className="py-3">{getStatusBadge(res.status)}</td>
                                                <td className="py-3">
                                                    <div className="flex gap-2">
                                                        <select
                                                            value={res.status}
                                                            onChange={(e) => updateStatus(res.id, e.target.value)}
                                                            className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-white text-sm font-mono focus:outline-none focus:border-blue-500 transition-all duration-300 hover:border-blue-500"
                                                        >
                                                            <option value="pending">pending</option>
                                                            <option value="confirmed">confirmed</option>
                                                            <option value="completed">completed</option>
                                                            <option value="cancelled">cancelled</option>
                                                        </select>
                                                        <button onClick={() => deleteReservation(res.id)} className="text-red-400 hover:text-red-300 transition-all duration-300 hover:scale-110 px-2">
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'reservations' && (
                    <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-800 overflow-hidden animate-fade-up-slow">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-800/50">
                                    <tr className="text-left text-white/40 text-xs font-mono font-medium tracking-wide">
                                        <th className="px-4 py-3">CUSTOMER</th>
                                        <th className="px-4 py-3">CONTACT</th>
                                        <th className="px-4 py-3">SERVICE</th>
                                        <th className="px-4 py-3">DATE</th>
                                        <th className="px-4 py-3">TIME</th>
                                        <th className="px-4 py-3">STATUS</th>
                                        <th className="px-4 py-3">ACTIONS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reservations.map((res, idx) => (
                                        <tr key={res.id} className="border-t border-gray-800/50 hover:bg-gray-800/30 transition-all duration-300 group animate-fade-up-slow" style={{ animationDelay: `${idx * 0.02}s` }}>
                                            <td className="px-4 py-3 text-white font-medium">{res.customer_name}</td>
                                            <td className="px-4 py-3 text-white/60 font-mono text-sm">{res.customer_phone}</td>
                                            <td className="px-4 py-3 text-white/60">{res.service_name || '—'}</td>
                                            <td className="px-4 py-3 text-white/60 font-mono text-sm">{res.date}</td>
                                            <td className="px-4 py-3 text-white/60 font-mono text-sm">{res.time}</td>
                                            <td className="px-4 py-3">{getStatusBadge(res.status)}</td>
                                            <td className="px-4 py-3">
                                                <div className="flex gap-2">
                                                    <select
                                                        value={res.status}
                                                        onChange={(e) => updateStatus(res.id, e.target.value)}
                                                        className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-white text-sm font-mono focus:outline-none focus:border-blue-500 transition-all duration-300"
                                                    >
                                                        <option value="pending">pending</option>
                                                        <option value="confirmed">confirmed</option>
                                                        <option value="completed">completed</option>
                                                        <option value="cancelled">cancelled</option>
                                                    </select>
                                                    <button onClick={() => deleteReservation(res.id)} className="text-red-400 hover:text-red-300 transition-all duration-300 hover:scale-110 px-2">
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'services' && (
                    <div className="animate-fade-up-slow">
                        <div className="flex justify-end mb-4">
                            <button onClick={() => { setEditingService(null); setServiceForm({ name: '', description: '', duration: 60, price: 0 }); setShowModal(true); }} className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold transition-all duration-500 ease-out hover:scale-105 hover:shadow-lg hover:shadow-blue-600/30 flex items-center gap-2">
                                + New Service
                            </button>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {services.map((service, idx) => (
                                <div key={service.id} className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-5 border border-gray-800 hover:border-blue-500/50 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-2xl animate-fade-up-slow" style={{ animationDelay: `${idx * 0.05}s` }}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-white font-semibold text-lg">{service.name}</h3>
                                            <p className="text-white/50 text-sm mt-1">{service.description || 'No description'}</p>
                                            <div className="flex gap-2 mt-3">
                                                <span className="text-xs bg-gray-800 text-white/70 px-2 py-1 rounded-lg font-mono">{service.duration} minutes</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">IDR {service.price.toLocaleString()}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 mt-4 pt-3 border-t border-gray-800">
                                        <button onClick={() => { setEditingService(service); setServiceForm(service); setShowModal(true); }} className="flex-1 text-cyan-400 hover:text-cyan-300 transition-all duration-300 hover:scale-105 text-sm py-1 rounded-lg flex items-center justify-center gap-1">
                                            Edit
                                        </button>
                                        <button onClick={() => deleteService(service.id)} className="flex-1 text-red-400 hover:text-red-300 transition-all duration-300 hover:scale-105 text-sm py-1 rounded-lg flex items-center justify-center gap-1">
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-md border border-gray-800 shadow-2xl animate-scale-in">
                        <h3 className="text-white text-xl font-bold mb-4">{editingService ? 'Edit Service' : 'Create Service'}</h3>
                        <form onSubmit={saveService} className="space-y-4">
                            <div>
                                <label className="block text-white/60 text-sm mb-1 font-mono">Service name</label>
                                <input type="text" value={serviceForm.name} onChange={e => setServiceForm({...serviceForm, name: e.target.value})} className="w-full px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300" required />
                            </div>
                            <div>
                                <label className="block text-white/60 text-sm mb-1 font-mono">Description</label>
                                <textarea value={serviceForm.description} onChange={e => setServiceForm({...serviceForm, description: e.target.value})} className="w-full px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300" rows="3" />
                            </div>
                            <div>
                                <label className="block text-white/60 text-sm mb-1 font-mono">Duration (minutes)</label>
                                <input type="number" value={serviceForm.duration} onChange={e => setServiceForm({...serviceForm, duration: parseInt(e.target.value)})} className="w-full px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300" required />
                            </div>
                            <div>
                                <label className="block text-white/60 text-sm mb-1 font-mono">Price (IDR)</label>
                                <input type="number" value={serviceForm.price} onChange={e => setServiceForm({...serviceForm, price: parseInt(e.target.value)})} className="w-full px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300" required />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2 rounded-xl border border-gray-700 text-white/70 hover:text-white hover:bg-gray-800 transition-all duration-300 hover:scale-105">
                                    Cancel
                                </button>
                                <button type="submit" className="flex-1 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-600/30">
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes floatUltraSlow {
                    0%, 100% { transform: translateY(0px) translateX(0px); }
                    33% { transform: translateY(-20px) translateX(15px); }
                    66% { transform: translateY(15px) translateX(-10px); }
                }
                @keyframes fadeUpUltraSlow {
                    from { opacity: 0; transform: translateY(40px); filter: blur(12px); }
                    to { opacity: 1; transform: translateY(0); filter: blur(0); }
                }
                @keyframes navSmooth {
                    from { opacity: 0; transform: translateY(-40px); filter: blur(8px); }
                    to { opacity: 1; transform: translateY(0); filter: blur(0); }
                }
                @keyframes scaleIn {
                    from { opacity: 0; transform: scale(0.95); filter: blur(8px); }
                    to { opacity: 1; transform: scale(1); filter: blur(0); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes spinSlow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes pulseSlow {
                    0%, 100% { opacity: 0.5; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.2); }
                }
                .animate-float-ultra-slow { animation: floatUltraSlow 15s ease-in-out infinite; }
                .animate-fade-up-ultra-slow { animation: fadeUpUltraSlow 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
                .animate-nav-smooth { animation: navSmooth 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
                .animate-scale-in { animation: scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
                .animate-fade-in { animation: fadeIn 0.3s ease-out forwards; }
                .animate-spin-slow { animation: spinSlow 1.5s linear infinite; }
                .animate-pulse-slow { animation: pulseSlow 2s ease-in-out infinite; }
                .animate-fade-up-slow { animation: fadeUpUltraSlow 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
                .delay-100 { animation-delay: 0.1s; }
                .delay-200 { animation-delay: 0.2s; }
                .delay-300 { animation-delay: 0.3s; }
                .delay-400 { animation-delay: 0.4s; }
                .tracking-wide { letter-spacing: 0.05em; }
                .tracking-tight { letter-spacing: -0.02em; }
            `}</style>
        </div>
    );
};

export default AdminDashboard;