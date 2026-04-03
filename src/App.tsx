import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider, useAuth } from './Context/AuthContext';
import Navbar, { Footer } from './components/Navigation';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import SendMoney from './pages/SendMoney';
import Withdraw from './pages/Withdraw';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" replace />;
    return <>{children}</>;
};

const AppContent = () => {
    const location = useLocation();
    const { user } = useAuth();

    return (
        <div className="flex flex-col min-h-screen bg-dark overflow-x-hidden">
            <Navbar />

            <main className="flex-grow">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                        <Routes location={location}>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />

                            <Route path="/dashboard" element={
                                <ProtectedRoute>
                                    <Dashboard />
                                </ProtectedRoute>
                            } />

                            <Route path="/transactions" element={
                                <ProtectedRoute>
                                    <Transactions />
                                </ProtectedRoute>
                            } />

                            <Route path="/send" element={
                                <ProtectedRoute>
                                    <SendMoney />
                                </ProtectedRoute>
                            } />

                            <Route path="/withdraw" element={
                                <ProtectedRoute>
                                    <Withdraw />
                                </ProtectedRoute>
                            } />

                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </motion.div>
                </AnimatePresence>
            </main>

            <Footer />
        </div>
    );
};

const App = () => {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
};

export default App;
