import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../Context/AuthContext';
import { Banknote, Building2, Smartphone, MapPin, CheckCircle, ArrowRight, DollarSign } from 'lucide-react';
import { cn } from '../components/Navigation';

const OptionCard = ({ icon: Icon, title, description, active, onClick }: any) => (
    <button
        onClick={onClick}
        className={cn(
            "w-full text-left p-6 rounded-2xl border transition-all duration-300",
            active
                ? "bg-brand-600 border-brand-500 shadow-xl shadow-brand-600/20"
                : "bg-dark border-white/5 hover:border-white/20 hover:bg-dark-surface/50"
        )}
    >
        <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors",
            active ? "bg-white/20" : "bg-dark-elevated text-white"
        )}>
            <Icon className="w-6 h-6 text-white" />
        </div>
        <h4 className="font-bold text-lg mb-2">{title}</h4>
        <p className={cn("text-xs leading-relaxed", active ? "text-white/70" : "text-slate-500")}>
            {description}
        </p>
    </button>
);


const Withdraw = () => {
    const { updateBalance, addTransaction } = useAuth();
    const [method, setMethod] = useState('bank');
    const [amount, setAmount] = useState('');
    const [success, setSuccess] = useState(false);

    const handleWithdraw = (e: React.FormEvent) => {
        e.preventDefault();

        const newTx = {
            id: Math.random().toString(36).substring(7),
            type: 'Withdraw' as const,
            amount: parseFloat(amount),
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
            status: 'Completed' as const,
            counterparty: method === 'bank' ? 'Bank Withdrawal' : method === 'atm' ? 'ATM Code Withdrawal' : 'Cash Pickup'
        };

        addTransaction(newTx);
        updateBalance(-parseFloat(amount));
        setSuccess(true);
    };

    return (
        <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto flex items-center justify-center min-h-[80vh]">
            <AnimatePresence mode="wait">
                {!success ? (
                    <motion.div
                        key="withdraw-form"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card w-full max-w-4xl p-8 md:p-12 relative overflow-hidden"
                    >
                        <h1 className="text-3xl font-black mb-8 tracking-tight">Withdraw Money</h1>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-6">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6 block">Select Withdrawal Method</h3>
                                <div className="space-y-4">
                                    <OptionCard
                                        icon={Building2}
                                        title="Bank Transfer"
                                        description="Withdraw directly to your verified bank account. 1-2 business days."
                                        active={method === 'bank'}
                                        onClick={() => setMethod('bank')}
                                    />
                                    <OptionCard
                                        icon={Smartphone}
                                        title="ATM Code"
                                        description="Get a digital code to withdraw cash from any partner ATM instantly."
                                        active={method === 'atm'}
                                        onClick={() => setMethod('atm')}
                                    />
                                    <OptionCard
                                        icon={MapPin}
                                        title="Cash Pickup"
                                        description="Withdraw cash from any of our 5,000+ AURAPAY pickup points."
                                        active={method === 'cash'}
                                        onClick={() => setMethod('cash')}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col h-full">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6 block">Withdrawal Details</h3>

                                <form onSubmit={handleWithdraw} className="flex-grow flex flex-col gap-8">
                                    <div className="relative">
                                        <DollarSign className="absolute left-4 top-[2.4rem] w-5 h-5 text-slate-600" />
                                        <label className="text-xs font-medium text-slate-400 mb-2 block">Amount to Withdraw</label>
                                        <input
                                            required
                                            type="number"
                                            step="0.01"
                                            placeholder="0.00"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            className="w-full bg-dark border border-white/10 rounded-2xl py-6 pl-12 pr-6 focus:ring-2 focus:ring-brand-500/30 outline-none transition-all text-4xl font-black tracking-tighter"
                                        />
                                    </div>

                                    <div className="bg-dark/50 p-6 rounded-2xl border border-white/5 border-dashed">
                                        <div className="flex justify-between items-center text-sm mb-4">
                                            <span className="text-slate-400">Withdrawal Fee (0.5%)</span>
                                            <span className="text-slate-200">${(parseFloat(amount || '0') * 0.005).toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xl font-black">
                                            <span>Total Deducted</span>
                                            <span className="text-brand-400">${(parseFloat(amount || '0') * 1.005).toFixed(2)}</span>
                                        </div>
                                    </div>

                                    <button type="submit" className="mt-auto btn-primary w-full py-5 text-lg">
                                        Confirm Withdrawal <Banknote className="w-6 h-6" />
                                    </button>
                                </form>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="withdraw-success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card w-full max-w-md p-12 text-center relative overflow-hidden"
                    >
                        <div className="w-24 h-24 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-brand-600/40">
                            <CheckCircle className="w-12 h-12 text-white" />
                        </div>

                        <h2 className="text-4xl font-black mb-4">Request Successful!</h2>
                        <p className="text-slate-400 mb-8 leading-relaxed">
                            Your withdrawal of <span className="text-white font-bold">${amount}</span> has been initiated via <span className="text-brand-400 font-bold">{method === 'bank' ? 'Bank Transfer' : method === 'atm' ? 'ATM Code' : 'Cash Pickup'}</span>.
                        </p>

                        {method === 'atm' && (
                            <div className="bg-dark/80 p-6 rounded-2xl border border-brand-500/20 mb-10">
                                <p className="text-[10px] uppercase font-bold text-slate-500 mb-2 tracking-widest">Your ATM Withdrawal Code</p>
                                <div className="text-4xl font-black tracking-[1rem] text-brand-400">749201</div>
                            </div>
                        )}

                        <button
                            onClick={() => {
                                setSuccess(false);
                                setAmount('');
                            }}
                            className="btn-primary w-full py-4 bg-white text-dark hover:bg-slate-200"
                        >
                            Back to Wallet
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Withdraw;
