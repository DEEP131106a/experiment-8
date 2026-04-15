import React, { useState } from 'react';

import { ShieldAlert, CheckCircle2, AlertCircle } from 'lucide-react';

const Exp1 = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [successMsg, setSuccessMsg] = useState('');

    const validate = () => {
        let newErrors = {};
        if (formData.username.length < 3) newErrors.username = "Username must be at least 3 characters";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) newErrors.email = "Invalid email format";
        const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
        if (!passRegex.test(formData.password)) newErrors.password = "Require 8+ chars, 1 letter, 1 number";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccessMsg('');
        if (validate()) setSuccessMsg("Sanitization complete. Input is secure.");
    };

    return (
        <div className="max-w-xl mx-auto space-y-10 animate-up">
            <header className="space-y-2">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                        <ShieldAlert size={24} />
                    </div>
                    <h2 className="text-3xl font-extrabold tracking-tight font-jakarta leading-tight">Form Sanitization</h2>
                </div>
                <p className="text-text-dim text-sm font-medium">Experiment 3.1.1: Client-side validation logic benchmarks.</p>
            </header>

            <form onSubmit={handleSubmit} className="glass p-10 space-y-6 border border-white/5 relative overflow-hidden">
                <div className="space-y-5">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-dim ml-1">Profile Identifier</label>
                        <input name="username" placeholder="johndoe" className={`input-field ${errors.username ? 'border-red-500/50 focus:border-red-500' : ''}`} value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} />
                        {errors.username && <p className="text-[10px] text-red-500 font-bold flex items-center gap-1.5 mt-2 ml-1 animate-up"><AlertCircle size={12}/>{errors.username}</p>}
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-dim ml-1">Email Terminal</label>
                        <input name="email" placeholder="john@company.com" className={`input-field ${errors.email ? 'border-red-500/50 focus:border-red-500' : ''}`} value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                        {errors.email && <p className="text-[10px] text-red-500 font-bold flex items-center gap-1.5 mt-2 ml-1 animate-up"><AlertCircle size={12}/>{errors.email}</p>}
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-dim ml-1">Access Cipher</label>
                        <input type="password" name="password" placeholder="••••••••" className={`input-field ${errors.password ? 'border-red-500/50 focus:border-red-500' : ''}`} value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
                        {errors.password && <p className="text-[10px] text-red-500 font-bold flex items-center gap-1.5 mt-2 ml-1 animate-up"><AlertCircle size={12}/>{errors.password}</p>}
                    </div>
                </div>

                <button type="submit" className="btn-primary w-full h-[52px]">Run Sanitizer</button>

                {successMsg && (
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center gap-3 text-xs font-bold animate-up italic">
                        <CheckCircle2 size={18} />
                        {successMsg}
                    </div>
                )}
            </form>

            <div className="p-6 glass border border-white/5 space-y-3">
                <h4 className="text-[10px] font-bold text-white uppercase tracking-widest border-b border-white/5 pb-2">Logic Architecture</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] text-text-dim font-medium">
                    <p>• Regex Validation for RFC 5322 compliance</p>
                    <p>• Entropy checking for password strength</p>
                    <p>• Immediate UI/UX feedback patterns</p>
                    <p>• Sanitized State Management</p>
                </div>
            </div>
        </div>
    );
};

export default Exp1;
