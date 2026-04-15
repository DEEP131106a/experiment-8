import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Key, Database, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const cards = [
    { title: 'Validation', icon: ShieldCheck, path: '/exp1', color: 'from-blue-500/20 to-indigo-500/20', accent: 'text-blue-400', desc: 'Client-side sanitization and security checks.' },
    { title: 'JWT Security', icon: Key, path: '/exp2', color: 'from-pink-500/20 to-purple-500/20', accent: 'text-pink-400', desc: 'Secure token-based authentication session management.' },
    { title: 'RBAC Console', icon: Database, path: '/exp3', color: 'from-emerald-500/20 to-teal-500/20', accent: 'text-emerald-400', desc: 'Role-Based Access Control and DB encryption.' },
  ];

  return (
    <div className="max-w-6xl mx-auto py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 mb-16 px-4">
        <h1 className="text-6xl font-extrabold tracking-tight leading-tight">
          System <span className="gradient-text">Portfolio v8</span>
        </h1>
        <p className="text-text-dim text-xl max-w-2xl font-medium leading-relaxed">
          The unified environment for security researchers and developers. 
          Manage your validation layers and access privileges from one dashboard.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        {cards.map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${card.color} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            <div className="glass-card relative p-8 h-full flex flex-col border border-white/5 hover:border-white/10 transition-colors">
              <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${card.accent}`}>
                <card.icon size={30} />
              </div>
              <h3 className="text-2xl font-bold mb-3">{card.title}</h3>
              <p className="text-text-dim text-sm mb-8 leading-relaxed flex-1">{card.desc}</p>
              <Link 
                to={card.path} 
                className="flex items-center justify-between p-4 bg-white/5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all"
              >
                Launch Console
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-20 p-8 glass border-white/5 text-center flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="text-left">
          <h4 className="text-lg font-bold mb-1">System Health</h4>
          <p className="text-sm text-text-dim">Unified workspace successfully integrated and running.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-full text-[10px] font-bold uppercase border border-emerald-500/20">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Backend Online
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 text-indigo-400 rounded-full text-[10px] font-bold uppercase border border-indigo-500/20">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            Vite Active
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
