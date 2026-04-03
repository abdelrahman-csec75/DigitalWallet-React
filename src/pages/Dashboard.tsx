import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../Context/AuthContext';
import { Send, Banknote, Receipt, History, ArrowUpRight, ArrowDownLeft, TrendingUp, Zap, User as UserIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../components/Navigation';

const ActionButton = ({ icon: Icon, label, color, to }: any) => (
    <Link to={to} className="flex flex-col items-center gap-3 group">
        <div className={cn(
            "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg group-hover:scale-110 group-active:scale-95",
            color === 'brand' ? "bg-brand-600 shadow-brand-600/20" :
                color === 'accent' ? "bg-accent-600 shadow-accent-600/20" : "bg-dark-elevated text-white"
        )}>
            <Icon className="w-6 h-6 text-white" />
        </div>
        <span className="text-xs font-bold text-slate-400 group-hover:text-slate-200 transition-colors uppercase tracking-widest">{label}</span>
    </Link>
);

const TransactionItem = ({ transaction }: any) => {
    const isPositive = transaction.type === 'Receive';
    const Icon = isPositive ? ArrowDownLeft : ArrowUpRight;

    return (
        <div className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-colors border border-transparent hover:border-white/5">
            <div className="flex items-center gap-4">
                <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    isPositive ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
                )}>
                    <Icon className="w-5 h-5" />
                </div>
                <div>
                    <h4 className="font-bold text-sm">{transaction.counterparty}</h4>
                    <p className="text-xs text-slate-500">{transaction.date} • {transaction.time}</p>
                </div>
            </div>
            <div className="text-right">
                <p className={cn("font-bold", isPositive ? "text-success" : "text-white")}>
                    {isPositive ? '+' : '-'} ${transaction.amount.toLocaleString()}
                </p>
                <p className="text-[10px] uppercase tracking-widest text-slate-500">{transaction.status}</p>
            </div>
        </div>
    );
};

const Dashboard = () => {
    const { user, transactions } = useAuth();

    if (!user) return null;

    return (
        <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-3xl font-extrabold mb-1">
                    Welcome back, {user.name} 👋
                </h1>
                <p className="text-slate-400">Ready to manage your money today?</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Balance Card */}
                <div className="lg:col-span-2 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative overflow-hidden bg-gradient-to-br from-brand-600 to-accent-700 rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-brand-500/10"
                    >
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[80px] -mr-48 -mt-48" />
                        <div className="relative z-10">
                            <span className="text-brand-100/70 text-sm font-bold tracking-widest uppercase mb-4 block">Available Balance</span>
                            <div className="flex items-baseline gap-2 mb-12">
                                <span className="text-4xl md:text-6xl font-black text-white">$</span>
                                <span className="text-5xl md:text-7xl font-black text-white tracking-tighter">
                                    {user.balance.toLocaleString()}
                                </span>
                                <span className="text-2xl md:text-3xl font-bold text-white/60">.75</span>
                            </div>

                            <div className="flex flex-wrap gap-8 items-center border-t border-white/10 pt-8">
                                <div className="flex flex-col">
                                    <span className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Monthly Income</span>
                                    <span className="text-xl font-bold text-white flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-success" /> $4,200.00
                                    </span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Monthly Spend</span>
                                    <span className="text-xl font-bold text-white flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-danger" /> $1,150.20
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Quick Actions */}
                    <section>
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            Quick Actions <div className="h-px bg-white/10 flex-grow ml-2" />
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 bg-dark-surface/30 p-8 rounded-[2rem] border border-white/5 backdrop-blur-sm">
                            <ActionButton icon={Send} label="Send" color="brand" to="/send" />
                            <ActionButton icon={Banknote} label="Withdraw" color="accent" to="/withdraw" />
                            <ActionButton icon={Receipt} label="Bills" to="/" />
                            <ActionButton icon={History} label="History" to="/transactions" />
                        </div>
                    </section>

                    {/* Tips Section */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="glass-card flex items-center gap-4 bg-brand-500/5 border-brand-500/20">
                            <div className="bg-brand-500/20 p-3 rounded-xl">
                                <UserIcon className="w-6 h-6 text-brand-400" />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">Transfer Recommendation</h4>
                                <p className="text-xs text-slate-400">You frequently send money to Ali. <span className="text-brand-400 font-bold hover:underline cursor-pointer">Quick Send?</span></p>
                            </div>
                        </div>
                        <div className="glass-card flex items-center gap-4 bg-accent-500/5 border-accent-500/20">
                            <div className="bg-accent-500/20 p-3 rounded-xl">
                                <Zap className="w-6 h-6 text-accent-400" />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">Electricity Bill Due</h4>
                                <p className="text-xs text-slate-400">Pay your bill in one click. <span className="text-accent-400 font-bold hover:underline cursor-pointer">Pay $45.00</span></p>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Recent Transactions Column */}
                <div className="lg:col-span-1">
                    <div className="glass-card h-full flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-lg font-bold">Recent Activity</h3>
                            <Link to="/transactions" className="text-xs font-bold text-brand-500 hover:text-brand-400 transition-colors uppercase tracking-widest">See All</Link>
                        </div>

                        <div className="space-y-2 flex-grow">
                            {transactions.slice(0, 7).map(t => (
                                <TransactionItem key={t.id} transaction={t} />
                            ))}
                        </div>

                        <div className="mt-8 p-6 bg-dark/50 rounded-2xl border border-white/5 border-dashed text-center">
                            <TrendingUp className="w-8 h-8 text-slate-500 mx-auto mb-3" />
                            <h4 className="text-sm font-bold text-slate-300">Total Savings</h4>
                            <p className="text-xl font-black text-white">$2,450.00</p>
                            <p className="text-[10px] text-success font-bold mt-1 uppercase tracking-widest">+12% from last month</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
