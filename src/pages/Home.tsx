import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, TrendingUp, Smartphone, Send, Banknote, History, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../components/Navigation';

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }: any) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        className="glass-card flex flex-col items-start gap-4 hover:border-brand-500/50 transition-colors group"
    >
        <div className="bg-brand-600/10 p-4 rounded-2xl group-hover:bg-brand-600/20 transition-colors">
            <Icon className="w-8 h-8 text-brand-500" />
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
);

const Features = () => {
    const steps = [
        { icon: Send, title: 'Send Money', description: 'Transfer funds instantly to anyone, anywhere in the world with zero fees.' },
        { icon: Banknote, title: 'Pay Bills', description: 'Manage and pay your electricity, water, and internet bills with a single tap.' },
        { icon: History, title: 'Track Transactions', description: 'Keep a detailed record of every penny spent with smart categorization.' },
        { icon: Smartphone, title: 'Withdraw Cash', description: 'Withdraw money at any ATM using a secure code or at pickup points.' },
    ];

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-brand-500 font-bold tracking-widest uppercase text-xs mb-4 block"
                    >
                        Digital Wallet Experience
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-extrabold mb-6"
                    >
                        Manage your money <br /><span className="text-slate-400">effortlessly in real-time.</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <FeatureCard key={step.title} {...step} delay={index * 0.1} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const SecuritySection = () => (
    <section className="py-24 bg-dark-surface/30">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
            >
                <div className="absolute -inset-4 bg-gradient-to-r from-brand-600/20 to-purple-600/20 blur-3xl opacity-50" />
                <div className="glass-card relative border-brand-500/20 p-8">
                    <Shield className="w-16 h-16 text-brand-500 mb-6" />
                    <h3 className="text-2xl font-bold mb-4">Bank-Grade Security</h3>
                    <p className="text-slate-400 mb-6 leading-relaxed">
                        Your data is protected by AES-256 encryption. We use multi-factor authentication and real-time fraud monitoring to ensure your funds are always safe.
                    </p>
                    <div className="space-y-4">
                        {['End-to-end encryption', 'Biometric login', 'Dispute protection'].map(item => (
                            <div key={item} className="flex items-center gap-3 text-slate-200">
                                <div className="w-5 h-5 rounded-full bg-brand-600/20 flex items-center justify-center">
                                    <div className="w-2 h-2 rounded-full bg-brand-500" />
                                </div>
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl font-bold mb-6">Designed for Security & Speed.</h2>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                    We've built AURAPAY with a "security-first" mindset. Every transaction is monitored by our AI system to detect unusual patterns instantly.
                </p>
                <button className="btn-outline border-slate-700">
                    Learn about security <ArrowRight className="w-4 h-4" />
                </button>
            </motion.div>
        </div>
    </section>
);

const Home = () => {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="min-h-[90vh] flex items-center relative overflow-hidden px-6">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-brand-600/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[600px] h-[600px] bg-accent-600/10 rounded-full blur-[120px] pointer-events-none" />

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 bg-brand-600/10 border border-brand-500/20 px-4 py-2 rounded-full mb-8"
                        >
                            <TrendingUp className="w-4 h-4 text-brand-500" />
                            <span className="text-sm font-semibold text-brand-400 uppercase tracking-wider">Trusted by 2M+ Users</span>
                        </motion.div>

                        <h1 className="text-6xl md:text-7xl font-extrabold mb-8 leading-tight tracking-tight">
                            The Digital Wallet <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-indigo-400 to-accent-400">
                                Redefined.
                            </span>
                        </h1>

                        <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-xl">
                            AURAPAY offers a seamless, secure, and lightning-fast way to manage your digital assets. Send, spend, and save like never before.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/login" className="btn-primary py-4 px-10 text-lg">
                                Get Started Now <Zap className="w-5 h-5 fill-current" />
                            </Link>
                            <button className="btn-outline py-4 px-10 text-lg">
                                Explore Features
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative lg:block hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/20 to-accent-600/20 rounded-full blur-3xl animate-subtle-float" />
                        <div className="relative glass-card border-white/5 p-4 rounded-[3rem] overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-700 shadow-2xl">
                            <img
                                src="/aurapay_hero.png" // We will copy the generated image here
                                alt="AuraPay Experience"
                                className="rounded-[2rem] w-full h-auto object-cover"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            <Features />
            <SecuritySection />

            {/* Stats Section */}
            <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                {[
                    { label: 'Total Volume', value: '$12.5B+' },
                    { label: 'Active Users', value: '2.4M' },
                    { label: 'Security Score', value: '100%' },
                    { label: 'Fee Rate', value: '0.05%' },
                ].map(stat => (
                    <motion.div key={stat.label} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
                        <div className="text-4xl font-extrabold mb-2 text-white">{stat.value}</div>
                        <div className="text-slate-500 font-medium">{stat.label}</div>
                    </motion.div>
                ))}
            </section>

            {/* CTA section */}
            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto bg-gradient-to-r from-brand-700 to-accent-700 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -mr-48 -mt-48" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/20 rounded-full blur-[100px] -ml-48 -mb-48" />

                    <h2 className="text-4xl md:text-5xl font-extrabold mb-8 relative z-10 text-white leading-tight">
                        Ready to experience the future <br /> of digital banking?
                    </h2>
                    <Link to="/login" className="btn-primary bg-white text-brand-700 hover:bg-slate-100 py-4 px-12 text-lg relative z-10 mx-auto w-fit">
                        Create Free Account
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
