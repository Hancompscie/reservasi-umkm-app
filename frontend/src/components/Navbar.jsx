import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { HiMenu, HiX, HiUser, HiLogout } from 'react-icons/hi';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="glass fixed top-0 left-0 right-0 z-50 px-4 py-3"
        >
            <div className="container mx-auto flex justify-between items-center">
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Link to="/" className="text-2xl font-bold text-white">
                        ✨ ReservasiUMKM
                    </Link>
                </motion.div>

                <div className="hidden md:flex items-center space-x-6">
                    {isAuthenticated ? (
                        <>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="relative group"
                            >
                                <Link to="/admin" className="text-white hover:text-purple-200 transition">
                                    Dashboard
                                </Link>
                                <motion.div 
                                    initial={{ width: 0 }}
                                    whileHover={{ width: '100%' }}
                                    className="absolute bottom-0 left-0 h-0.5 bg-white"
                                />
                            </motion.div>
                            
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center">
                                    <HiUser className="text-white" />
                                </div>
                                <span className="text-white text-sm">{user?.name}</span>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleLogout}
                                    className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-full text-sm transition"
                                >
                                    Logout
                                </motion.button>
                            </div>
                        </>
                    ) : (
                        <>
                            <motion.div whileHover={{ scale: 1.05 }}>
                                <Link to="/login" className="text-white hover:text-purple-200 transition">
                                    Login
                                </Link>
                            </motion.div>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Link to="/booking" className="bg-white text-purple-600 px-5 py-2 rounded-full font-semibold hover:bg-purple-50 transition shadow-lg">
                                    Booking Now
                                </Link>
                            </motion.div>
                        </>
                    )}
                </div>

                <button className="md:hidden text-white text-2xl" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <HiX /> : <HiMenu />}
                </button>
            </div>

            <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                className="md:hidden overflow-hidden glass mt-3"
            >
                <div className="flex flex-col p-4 space-y-3">
                    {isAuthenticated ? (
                        <>
                            <Link to="/admin" className="text-white py-2" onClick={() => setIsOpen(false)}>Dashboard</Link>
                            <button onClick={handleLogout} className="text-white py-2 text-left">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-white py-2" onClick={() => setIsOpen(false)}>Login</Link>
                            <Link to="/booking" className="bg-white text-purple-600 px-4 py-2 rounded-full text-center" onClick={() => setIsOpen(false)}>Booking</Link>
                        </>
                    )}
                </div>
            </motion.div>
        </motion.nav>
    );
};

export default Navbar;