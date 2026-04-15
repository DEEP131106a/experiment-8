import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, AlertCircle, Loader2, CheckCircle, Shield } from 'lucide-react';
import API_BASE from '../api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    // Validation helpers
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePassword = (password) => {
        return password.length >= 6;
    };

    const validateForm = () => {
        const errors = {};

        if (!email.trim()) {
            errors.email = 'Email is required';
        } else if (!validateEmail(email)) {
            errors.email = 'Invalid email format (e.g., user@example.com)';
        }

        if (!password) {
            errors.password = 'Password is required';
        } else if (!validatePassword(password)) {
            errors.password = 'Password must be at least 6 characters';
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!validateForm()) {
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post(`${API_BASE}/api/auth/login`, { email, password });
            const { token, role, user } = response.data;
            
            localStorage.setItem('token', token);
            localStorage.setItem('role', role);
            localStorage.setItem('user', JSON.stringify(user));
            
            setSuccess('Authentication successful! Redirecting...');
            setTimeout(() => navigate('/'), 1500);
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed. Please check credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
            {/* Clean background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-purple-950/10 to-slate-950/20 -z-10" />
            
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="glass p-14 w-full max-w-[520px] border border-indigo-500/20"
            >
                {/* Logo & Title - CENTERED */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center mb-12"
                >
                    <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                            <Shield size={40} className="text-white" />
                        </div>
                    </div>
                    <h1 className="text-4xl font-black text-white mb-2">ExpHub v8</h1>
                    <p className="text-indigo-300 font-semibold text-sm">Secure Authentication System</p>
                </motion.div>

                {/* Heading - CENTERED */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-center mb-10"
                >
                    <h2 className="text-3xl font-black text-white mb-2">Sign In</h2>
                    <p className="text-text-dim font-medium text-sm">Enter your credentials to continue</p>
                </motion.div>

                {/* Error Alert */}
                {error && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-red-500/20 border border-red-500/30 text-red-300 rounded-lg flex items-start gap-3 text-xs font-bold mb-6"
                    >
                        <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
                        <span>{error}</span>
                    </motion.div>
                )}

                {/* Success Alert */}
                {success && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 rounded-lg flex items-start gap-3 text-xs font-bold mb-6"
                    >
                        <CheckCircle size={18} className="mt-0.5 flex-shrink-0" />
                        <span>{success}</span>
                    </motion.div>
                )}

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-5 mb-8">
                    {/* Email */}
                    <div>
                        <label className="block text-xs font-bold text-indigo-300 uppercase mb-2">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400" size={20} />
                            <input 
                                type="email" 
                                placeholder="admin@example.com"
                                className={`input-field pl-12 h-11 ${validationErrors.email ? 'border-red-500/50 bg-red-500/10' : ''}`}
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (validationErrors.email) setValidationErrors({...validationErrors, email: ''});
                                }}
                                disabled={loading}
                            />
                        </div>
                        {validationErrors.email && <p className="text-red-400 text-xs font-bold mt-1">{validationErrors.email}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-xs font-bold text-indigo-300 uppercase mb-2">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400" size={20} />
                            <input 
                                type={showPassword ? "text" : "password"} 
                                placeholder="••••••••"
                                className={`input-field pl-12 pr-12 h-11 ${validationErrors.password ? 'border-red-500/50 bg-red-500/10' : ''}`}
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if (validationErrors.password) setValidationErrors({...validationErrors, password: ''});
                                }}
                                disabled={loading}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-400 hover:text-indigo-300 text-lg"
                            >
                                {showPassword ? '👁️' : '👁️‍🗨️'}
                            </button>
                        </div>
                        {validationErrors.password && <p className="text-red-400 text-xs font-bold mt-1">{validationErrors.password}</p>}
                    </div>

                    {/* Submit Button */}
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="btn-primary w-full h-11 group mt-6"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin" size={18} />
                                Authenticating...
                            </>
                        ) : (
                            <>
                                Sign In
                                <LogIn size={18} />
                            </>
                        )}
                    </button>
                </form>

                {/* Demo Credentials - CENTERED */}
                <div className="border-t border-indigo-500/10 pt-8">
                    <p className="text-[10px] font-bold text-text-dim uppercase text-center mb-4 tracking-wider">Demo Accounts</p>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="p-4 bg-indigo-500/15 rounded-lg border border-indigo-500/20">
                            <p className="text-[11px] font-bold text-indigo-300 uppercase mb-1">Admin</p>
                            <p className="text-[12px] font-bold text-white">admin@example.com</p>
                            <p className="text-[11px] text-indigo-300/70 font-semibold mt-1">admin123</p>
                        </div>
                        <div className="p-4 bg-cyan-500/15 rounded-lg border border-cyan-500/20">
                            <p className="text-[11px] font-bold text-cyan-300 uppercase mb-1">User</p>
                            <p className="text-[12px] font-bold text-white">user@example.com</p>
                            <p className="text-[11px] text-cyan-300/70 font-semibold mt-1">user123</p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-[10px] text-text-dim mt-8 font-medium">
                    Experiment 8 • JWT & RBAC Authentication
                </p>
            </motion.div>
        </div>
    );
};

export default Login;
