import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Wallet, Menu, X, User as UserIcon, LogOut, LayoutDashboard, Send, ArrowDownCircle, Banknote, History, Twitter, Linkedin, Github } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const navigate = useNavigate();

    // Mock user for testing UI logic
    const [user] = useState({ name: 'Ahmed', loggedIn: false });

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Home', path: '/', icon: Wallet },
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Transactions', path: '/transactions', icon: History },
        { name: 'Send Money', path: '/send', icon: Send },
        { name: 'Withdraw', path: '/withdraw', icon: Banknote },
    ];

    return (
        <nav className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
            isScrolled ? "bg-dark/80 backdrop-blur-lg border-white/10 py-3" : "bg-transparent border-transparent py-5"
        )}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-brand-600 p-2 rounded-lg group-hover:bg-brand-500 transition-colors">
                        <Wallet className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        AURAPAY
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) => cn(
                                "nav-link flex items-center gap-2",
                                isActive && "text-brand-400"
                            )}
                        >
                            <span>{item.name}</span>
                        </NavLink>
                    ))}

                    <div className="flex items-center gap-4 ml-4">
                        {user.loggedIn ? (
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="flex items-center gap-2 bg-dark-elevated hover:bg-slate-700 px-4 py-2 rounded-xl border border-white/5 transition-colors"
                            >
                                <UserIcon className="w-4 h-4 text-brand-400" />
                                <span className="text-sm font-medium">{user.name}</span>
                            </button>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login" className="text-slate-400 hover:text-white transition-colors font-medium">
                                    Login
                                </Link>
                                <Link to="/login" className="btn-primary py-2 px-5 text-sm">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-slate-300 hover:text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-dark-surface border-b border-white/10 overflow-hidden"
                    >
                        <div className="flex flex-col gap-4 p-6">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.name}
                                    to={item.path}
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) => cn(
                                        "nav-link flex items-center gap-3 text-lg",
                                        isActive && "text-brand-400"
                                    )}
                                >
                                    <item.icon className="w-5 h-5" />
                                    <span>{item.name}</span>
                                </NavLink>
                            ))}
                            <hr className="border-white/5" />
                            <div className="flex flex-col gap-3">
                                <Link to="/login" onClick={() => setIsOpen(false)} className="text-center py-2 text-slate-400 hover:text-white">
                                    Login
                                </Link>
                                <Link to="/login" onClick={() => setIsOpen(false)} className="btn-primary w-full text-center">
                                    Get Started
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

const Footer = () => {
    return (
        <footer className="bg-dark/50 border-t border-white/5 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <Link to="/" className="flex items-center gap-2 mb-6">
                        <div className="bg-brand-600 p-1.5 rounded-lg">
                            <Wallet className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">AURAPAY</span>
                    </Link>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        Secure, fast, and modern digital money management for the next generation of digital nomads and finance enthusiasts.
                    </p>
                    <div className="flex gap-4">
                        {[
                            { name: 'Twitter', icon: Twitter },
                            { name: 'LinkedIn', icon: Linkedin },
                            { name: 'Github', icon: Github }
                        ].map(social => (
                            <a key={social.name} href="#" className="w-10 h-10 rounded-full bg-dark-surface flex items-center justify-center text-slate-400 hover:text-brand-400 hover:bg-dark-elevated transition-all">
                                <span className="sr-only">{social.name}</span>
                                <social.icon className="w-5 h-5" />
                            </a>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Product</h4>
                    <ul className="space-y-4 text-slate-400 text-sm">
                        <li><Link to="/dashboard" className="hover:text-brand-400 transition-colors">Digital Wallet</Link></li>
                        <li><Link to="/send" className="hover:text-brand-400 transition-colors">Fast Transfers</Link></li>
                        <li><Link to="/withdraw" className="hover:text-brand-400 transition-colors">Cash Pickup</Link></li>
                        <li><Link to="/login" className="hover:text-brand-400 transition-colors">Security</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Company</h4>
                    <ul className="space-y-4 text-slate-400 text-sm">
                        <li><a href="#" className="hover:text-brand-400 transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-brand-400 transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-brand-400 transition-colors">Terms of Service</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Contact</h4>
                    <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                        Support is available 24/7 for our premium members.
                    </p>
                    <p className="text-brand-400 font-medium text-sm">support@aurapay.io</p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
                <p>© 2026 AURAPAY Digital Wallet. All rights reserved.</p>
                <div className="flex gap-8">
                    <a href="#" className="hover:text-slate-300">Terms</a>
                    <a href="#" className="hover:text-slate-300">Privacy</a>
                    <a href="#" className="hover:text-slate-300">Cookies</a>
                </div>
            </div>
        </footer>
    );
};

export { Navbar, Footer, cn };
export default Navbar;
