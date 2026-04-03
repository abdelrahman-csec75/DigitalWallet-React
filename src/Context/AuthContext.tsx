import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Transaction } from './types';

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    transactions: Transaction[];
    addTransaction: (t: Transaction) => void;
    updateBalance: (amount: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const dummyTransactions: Transaction[] = [
    { id: '1', type: 'Receive', amount: 2500, date: 'Mar 05, 2026', time: '14:20', status: 'Completed', counterparty: 'Salary - Global Tech' },
    { id: '2', type: 'Payment', amount: 80, date: 'Mar 04, 2026', time: '10:15', status: 'Completed', counterparty: 'Electricity - Bill' },
    { id: '3', type: 'Send', amount: 500, date: 'Mar 02, 2026', time: '18:10', status: 'Completed', counterparty: 'Ali Ahmed' },
    { id: '4', type: 'Withdraw', amount: 200, date: 'Feb 28, 2026', time: '09:45', status: 'Completed', counterparty: 'ATM Withdrawal' },
    { id: '5', type: 'Send', amount: 120, date: 'Feb 26, 2026', time: '21:30', status: 'Completed', counterparty: 'Grocery Mall' },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [transactions, setTransactions] = useState<Transaction[]>(dummyTransactions);

    const login = async (email: string, _password: string) => {
        // Simulating login
        setUser({
            id: 'u1',
            name: email.split('@')[0],
            email: email,
            balance: 12450.75,
        });
    };

    const logout = () => {
        setUser(null);
    };

    const addTransaction = (t: Transaction) => {
        setTransactions([t, ...transactions]);
    };

    const updateBalance = (amount: number) => {
        if (user) {
            setUser({ ...user, balance: user.balance + amount });
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, transactions, addTransaction, updateBalance }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
