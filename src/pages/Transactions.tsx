import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../Context/AuthContext';
import { Search, Filter, ArrowUpRight, ArrowDownLeft, Calendar, User as UserIcon, MoreVertical } from 'lucide-react';
import { cn } from '../components/Navigation';

const TransactionRow = ({ transaction }: any) => {
    const isPositive = transaction.type === 'Receive';
    const Icon = isPositive ? ArrowDownLeft : ArrowUpRight;

    return (
        <motion.tr
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="border-b border-white/5 hover:bg-dark-surface/30 transition-all duration-300 group"
        >
            <td className="py-6 px-4">
                <div className="flex items-center gap-4">
                    <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110",
                        isPositive ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
                    )}>
                        <Icon className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-100">{transaction.counterparty}</h4>
                        <p className="text-xs text-slate-500 uppercase tracking-widest">{transaction.type}</p>
                    </div>
                </div>
            </td>
            <td className="py-6 px-4">
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-200">{transaction.date}</span>
                    <span className="text-xs text-slate-500">{transaction.time}</span>
                </div>
            </td>
            <td className="py-6 px-4">
                <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border",
                    transaction.status === 'Completed' ? "bg-success/5 border-success/20 text-success" :
                        transaction.status === 'Pending' ? "bg-warning/5 border-warning/20 text-warning" :
                            "bg-danger/5 border-danger/20 text-danger"
                )}>
                    {transaction.status}
                </span>
            </td>
            <td className="py-6 px-4 text-right">
                <span className={cn("text-lg font-black tracking-tighter", isPositive ? "text-success" : "text-white")}>
                    {isPositive ? '+' : '-'} ${transaction.amount.toLocaleString()}
                </span>
            </td>
            <td className="py-6 px-4 text-right">
                <button className="p-2 text-slate-500 hover:text-white transition-colors">
                    <MoreVertical className="w-5 h-5" />
                </button>
            </td>
        </motion.tr>
    );
};

const Transactions = () => {
    const { transactions } = useAuth();
    const [filterType, setFilterType] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const filtered = transactions.filter(t => {
        const matchesSearch = t.counterparty.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'All' || t.type === filterType;
        return matchesSearch && matchesType;
    });

    return (
        <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-black mb-2 tracking-tight">Transactions</h1>
                    <p className="text-slate-400">View and manage your entire financial history.</p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    {['All', 'Send', 'Receive', 'Withdraw', 'Payment'].map(type => (
                        <button
                            key={type}
                            onClick={() => setFilterType(type)}
                            className={cn(
                                "px-4 py-2 rounded-xl text-sm font-bold transition-all border",
                                filterType === type
                                    ? "bg-brand-600 border-brand-500 text-white shadow-lg shadow-brand-600/20"
                                    : "bg-dark-surface border-white/5 text-slate-400 hover:text-slate-200 hover:border-white/10"
                            )}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            <div className="glass-card p-4 md:p-8 bg-dark-surface/50">
                <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
                    <div className="relative flex-grow w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600" />
                        <input
                            type="text"
                            placeholder="Search transactions..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-dark border border-white/5 rounded-2xl py-4 pl-12 pr-6 focus:ring-2 focus:ring-brand-500/30 outline-none transition-all"
                        />
                    </div>
                    <button className="btn-outline border-white/5 hover:border-white/20 bg-dark py-4 px-6 md:w-auto w-full">
                        <Calendar className="w-5 h-5" /> Select Date Range
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="text-left text-xs text-slate-500 font-bold uppercase tracking-widest border-b border-white/5">
                                <th className="pb-4 px-4 font-black">Transaction / Recipient</th>
                                <th className="pb-4 px-4 font-black">Date & Time</th>
                                <th className="pb-4 px-4 font-black">Status</th>
                                <th className="pb-4 px-4 text-right font-black">Amount</th>
                                <th className="pb-4 px-4 text-right font-black"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(t => (
                                <TransactionRow key={t.id} transaction={t} />
                            ))}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="py-20 text-center text-slate-500 font-medium">
                                        No transactions found for the current selection.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Transactions;
