import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../Context/AuthContext';
import { Send, User as UserIcon, DollarSign, MessageSquare, CheckCircle, ArrowRight, Wallet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SendMoney = () => {
    const { addTransaction, updateBalance } = useAuth();
    const [recipient, setRecipient] = useState('');
    const [amount, setAmount] = useState('');
    const [message, setMessage] = useState('');
    const [step, setStep] = useState(1); // 1: Form, 2: Success
    const navigate = useNavigate();

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();

        // Mock success
        const newTx = {
            id: Math.random().toString(36).substring(7),
            type: 'Send' as const,
            amount: parseFloat(amount),
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
            status: 'Completed' as const,
            counterparty: recipient
        };

        addTransaction(newTx);
        updateBalance(-parseFloat(amount));
        setStep(2);
    };

    return (
        <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto flex items-center justify-center min-h-[80vh]">
            <AnimatePresence mode="wait">
                {step === 1 ? (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="glass-card w-full max-w-xl p-8 md:p-12 relative overflow-hidden"
                    >
                        <div className="flex items-center gap-4 mb-10">
                            <div className="bg-brand-600 p-3 rounded-2xl shadow-xl shadow-brand-600/20">
                                <Send className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-black tracking-tight">Send Money</h1>
                                <p className="text-slate-400">Transfer funds instantly to any account.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSend} className="space-y-8">
                            <div className="space-y-4">
                                <div className="relative">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2 block">Recipient Username or Phone</label>
                                    <UserIcon className="absolute left-4 top-[2.4rem] w-5 h-5 text-slate-600" />
                                    <input
                                        required
                                        type="text"
                                        placeholder="@username or +1 234..."
                                        value={recipient}
                                        onChange={(e) => setRecipient(e.target.value)}
                                        className="w-full bg-dark border border-white/10 rounded-2xl py-5 pl-12 pr-6 focus:ring-2 focus:ring-brand-500/30 outline-none transition-all text-lg font-medium"
                                    />
                                </div>

                                <div className="relative">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2 block">Amount to Transfer</label>
                                    <DollarSign className="absolute left-4 top-[2.4rem] w-5 h-5 text-slate-600" />
                                    <input
                                        required
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="w-full bg-dark border border-white/10 rounded-2xl py-5 pl-12 pr-6 focus:ring-2 focus:ring-brand-500/30 outline-none transition-all text-3xl font-black tracking-tighter"
                                    />
                                </div>

                                <div className="relative">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2 block">Message (Optional)</label>
                                    <MessageSquare className="absolute left-4 top-[2.4rem] w-5 h-5 text-slate-600" />
                                    <input
                                        type="text"
                                        placeholder="What's this for?"
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        className="w-full bg-dark border border-white/10 rounded-2xl py-5 pl-12 pr-6 focus:ring-2 focus:ring-brand-500/30 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div className="bg-brand-600/5 p-6 rounded-2xl border border-brand-500/10 mb-2">
                                <div className="flex justify-between items-center text-sm font-medium mb-2">
                                    <span className="text-slate-400">Transfer Fee</span>
                                    <span className="text-success">$0.00</span>
                                </div>
                                <div className="flex justify-between items-center text-lg font-black">
                                    <span>Total Amount</span>
                                    <span className="text-brand-400">${amount || '0.00'}</span>
                                </div>
                            </div>

                            <button type="submit" className="btn-primary w-full py-5 text-lg shadow-2xl">
                                Confirm & Send Now <CheckCircle className="w-6 h-6" />
                            </button>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card w-full max-w-md p-12 text-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-success/20 rounded-full blur-[60px] -mr-32 -mt-32" />

                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
                            className="w-24 h-24 bg-success rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-success/40"
                        >
                            <CheckCircle className="w-12 h-12 text-white" />
                        </motion.div>

                        <h2 className="text-4xl font-black mb-4">Money Sent!</h2>
                        <p className="text-slate-400 mb-10 text-lg leading-relaxed">
                            You've successfully sent <span className="text-white font-bold">${amount}</span> to <span className="text-brand-400 font-bold">{recipient}</span>.
                        </p>

                        <div className="space-y-4">
                            <button onClick={() => navigate('/dashboard')} className="btn-primary w-full py-4 bg-white text-dark hover:bg-slate-200">
                                Go to Dashboard
                            </button>
                            <button onClick={() => setStep(1)} className="btn-outline w-full py-4 font-bold">
                                Send More Money
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SendMoney;
