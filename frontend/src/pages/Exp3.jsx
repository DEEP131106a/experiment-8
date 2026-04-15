import React, { useState } from 'react';
import axios from 'axios';
import { Database, ShieldCheck, ShieldAlert, Users, Terminal, Crown, UserCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API_BASE from '../api';

const Exp3 = () => {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    const fetchResource = async (ep) => {
        setLoading(true);
        setError('');
        setData(null);
        try {
            const res = await axios.get(`${API_BASE}${ep}`, { headers: { Authorization: `Bearer ${token}` } });
            setData(res.data);
        } catch (err) {
            if (err.response?.status === 403) setError("Forbidden: Your current identity lacks the clearance for this node.");
            else if (err.response?.status === 401) {
                setError("Unauthorized: Access token invalid.");
                setTimeout(() => navigate('/login'), 2000);
            } else setError("Resource Unavailable: Critical server communication error.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-12 animate-up">
            <header className="flex justify-between items-end pb-8 border-b border-white/5">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-500">
                            <Database size={24} />
                        </div>
                        <h2 className="text-3xl font-extrabold tracking-tight font-jakarta leading-tight">RBAC Identity Console</h2>
                    </div>
                    <p className="text-text-dim text-sm font-medium">Experiment 3.1.3: Role-Based Access Control and Node isolation.</p>
                </div>
                <div className="glass p-4 min-w-[200px] border-l-2 border-primary">
                    <p className="text-[9px] text-text-dim uppercase font-bold tracking-[2px] mb-1">Current Protocol</p>
                    <div className="flex items-center gap-2">
                        {role === 'admin' ? <Crown className="text-primary" size={20} /> : <UserCircle className="text-emerald-400" size={20} />}
                        <span className="text-sm font-extrabold uppercase">{role || 'Unidentified'}</span>
                    </div>
                </div>
            </header>

            <div className="grid lg:grid-cols-2 gap-10">
                <div className="space-y-6">
                    <button onClick={() => fetchResource('/api/exp3/user-data')} className="w-full glass p-8 flex items-center justify-between group hover:border-emerald-500/30 transition-all text-left">
                        <div className="flex gap-5 items-center">
                            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform"><Users size={24} /></div>
                            <div>
                                <h4 className="font-bold text-lg">Public Registry</h4>
                                <p className="text-[10px] text-text-dim font-bold uppercase tracking-widest mt-0.5">Cleansed: [User, Admin]</p>
                            </div>
                        </div>
                        <ShieldCheck className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-400" size={18} />
                    </button>

                    <button onClick={() => fetchResource('/api/exp3/admin-data')} className="w-full glass p-8 flex items-center justify-between group hover:border-primary/30 transition-all text-left">
                        <div className="flex gap-5 items-center">
                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform"><Crown size={24} /></div>
                            <div>
                                <h4 className="font-bold text-lg">Admin Oversight</h4>
                                <p className="text-[10px] text-text-dim font-bold uppercase tracking-widest mt-0.5">Restricted: [Admin Only]</p>
                            </div>
                        </div>
                        <ShieldAlert className="opacity-0 group-hover:opacity-100 transition-opacity text-primary" size={18} />
                    </button>

                    {error && (
                        <div className="p-6 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl flex items-center gap-4 text-xs font-bold leading-relaxed animate-up italic">
                            <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center shrink-0"><ShieldAlert size={20} /></div>
                            {error}
                        </div>
                    )}
                </div>

                <div className="glass overflow-hidden h-[460px] flex flex-col border border-white/5">
                    <div className="bg-white/5 px-6 py-4 border-b border-white/5 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Terminal size={14} className="text-text-dim" />
                            <span className="text-[9px] font-bold uppercase tracking-[2px] text-text-dim">DB Node Output Stream</span>
                        </div>
                    </div>
                    
                    <div className="p-8 flex-1 font-mono text-xs overflow-y-auto">
                        {data ? (
                            <div className="space-y-6 animate-up">
                                <p className="text-emerald-400 font-bold uppercase tracking-widest text-[10px] border-b border-white/5 pb-2">{data.message}</p>
                                {data.users ? (
                                    <div className="space-y-3">
                                        {data.users.map((u, i) => (
                                            <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/5 flex justify-between items-center group">
                                                <div>
                                                    <p className="font-bold text-white text-sm">{u.name}</p>
                                                    <p className="text-text-dim opacity-60">{u.email}</p>
                                                </div>
                                                <span className={`px-2 py-0.5 rounded-[4px] text-[8px] font-bold uppercase ${u.role === 'admin' ? 'bg-primary/20 text-primary' : 'bg-emerald-500/20 text-emerald-400'}`}>{u.role}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <pre className="p-5 bg-black/40 rounded-xl border border-white/5 text-emerald-400">
                                        {JSON.stringify(data, null, 4)}
                                    </pre>
                                )}
                            </div>
                        ) : !error && (
                            <div className="h-full flex flex-col items-center justify-center gap-4 opacity-30 italic uppercase tracking-widest text-[10px]">
                                <Database size={40} />
                                Awaiting Permission Node...
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Exp3;
