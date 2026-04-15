import React, { useState } from 'react';
import axios from 'axios';
import { Key, Lock, Unlock, Server, Terminal, ShieldCheck, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API_BASE from '../api';

const Exp2 = () => {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const fetchSecureData = async () => {
        setLoading(true);
        setError('');
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const res = await axios.get(`${API_BASE}/api/exp2/protected`, config);
            setData(res.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Verification failed. Credentials invalid or expired.');
            if (err.response?.status === 401) setTimeout(() => navigate('/login'), 2000);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-10 animate-up">
            <header className="flex justify-between items-end">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-pink-500/10 rounded-xl text-pink-500">
                            <Key size={24} />
                        </div>
                        <h2 className="text-3xl font-extrabold tracking-tight font-jakarta leading-tight">JWT Security</h2>
                    </div>
                    <p className="text-text-dim text-sm font-medium">Experiment 3.1.2: Persistent session & token verification.</p>
                </div>
                <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border ${token ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-red-500/10 border-red-500/30 text-red-500"}`}>
                    {token ? <Unlock size={14} /> : <Lock size={14} />}
                    {token ? "Authenticated" : "Unverified"}
                </div>
            </header>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="glass p-10 flex flex-col items-center justify-center text-center space-y-8 border border-white/5">
                    <div className="relative">
                        <div className="absolute inset-0 bg-pink-500/20 blur-2xl rounded-full -z-10" />
                        <Server size={56} className="text-pink-400 opacity-60" />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-xl font-bold">Secure Payload Request</h3>
                        <p className="text-xs text-text-dim max-w-xs mx-auto leading-relaxed">Validate your cryptographically signed token against the remote node server.</p>
                    </div>
                    <button onClick={fetchSecureData} disabled={loading} className="btn-primary w-full bg-pink-500 hover:shadow-pink-500/20" style={{'--primary': '#ec4899', '--secondary': '#d946ef'}}>
                        {loading ? 'Authenticating...' : 'Run Verification Sequence'}
                    </button>
                </div>

                <div className="glass h-[300px] flex flex-col relative overflow-hidden border border-white/5">
                    <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5 bg-white/5">
                        <Terminal size={12} className="text-text-dim" />
                        <span className="text-[9px] font-bold uppercase tracking-widest text-text-dim">Console Output Hub</span>
                    </div>
                    
                    <div className="p-6 flex-1 font-mono text-xs overflow-y-auto">
                        {error && (
                            <div className="text-red-500 flex flex-col items-center justify-center h-full space-y-3 text-center animate-up">
                                <AlertCircle size={32} />
                                <p className="font-bold leading-relaxed">{error}</p>
                            </div>
                        )}
                        {data ? (
                            <div className="space-y-5 animate-up">
                                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg font-bold">
                                    {data.message}
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[10px] uppercase font-bold text-text-dim">Decoded Payload Claims:</p>
                                    <pre className="bg-black/30 p-4 rounded-xl border border-white/5 text-pink-400">
                                        {JSON.stringify(data.user, null, 2)}
                                    </pre>
                                </div>
                            </div>
                        ) : !error && (
                            <div className="h-full flex items-center justify-center text-text-dim italic text-xs uppercase tracking-widest opacity-30">
                                Awaiting Transaction...
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: '01 Payloads', text: 'Data claims encoded in Base64Url format.' },
                    { label: '02 Secrets', text: 'Signed with HMAC SHA256 cryptographic keys.' },
                    { label: '03 Bearers', text: 'Transmitted securely via Authorization Headers.' }
                ].map((item, i) => (
                    <div key={i} className="p-5 glass border border-white/5">
                        <p className="text-[9px] font-bold text-pink-400 uppercase tracking-[3px] mb-2">{item.label}</p>
                        <p className="text-[10px] text-text-dim font-medium leading-relaxed">{item.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Exp2;
