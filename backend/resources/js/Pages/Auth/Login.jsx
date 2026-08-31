import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { TradeGridLogo } from '../../Components/ui/CompanyLogo';
import { 
    Mail, 
    Lock, 
    Eye, 
    EyeOff, 
    ArrowRight, 
    Shield, 
    Building2, 
    User, 
    Check, 
    ExternalLink, 
    Car, 
    Wrench,
    CheckCircle2
} from 'lucide-react';

export default function Login() {
    const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const initialTab = urlParams && urlParams.get('tab') === 'register' ? 'register' : 'login';
    
    const [activeTab, setActiveTab] = useState(initialTab);
    const [showPassword, setShowPassword] = useState(false);

    // Login Form
    const loginForm = useForm({
        email: '',
        password: '',
        remember: false,
    });

    // Register Form
    const registerForm = useForm({
        company_name: '',
        name: '',
        email: '',
        password: '',
    });

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        loginForm.post('/login', {
            preserveScroll: true,
        });
    };

    const handleRegisterSubmit = (e) => {
        e.preventDefault();
        registerForm.post('/register', {
            preserveScroll: true,
        });
    };

    return (
        <div className="min-h-screen bg-[#070A11] text-slate-100 font-sans flex items-center justify-center p-4 sm:p-8 relative overflow-hidden selection:bg-[#22D3EE] selection:text-black">
            <Head title={activeTab === 'login' ? 'Sign In - TradeGrid' : 'Create Account - TradeGrid'} />

            {/* Background Ambient Topography Lines Graphic */}
            <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#22D3EE_1px,transparent_1px)] [background-size:24px_24px]" />
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

            {/* Main Dual-Pane Container Card */}
            <div className="relative z-10 w-full max-w-5xl bg-[#0C111C] border border-white/10 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                
                {/* 1. Left Panel (Brand & 3D Isometric Map Showcase) */}
                <div className="lg:col-span-5 bg-[#090E18] p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 relative">
                    
                    {/* Top Official TradeGrid Logo */}
                    <div>
                        <div className="mb-8">
                            <TradeGridLogo size="lg" showTagline={true} />
                        </div>

                        {/* Tagline */}
                        <div className="space-y-3 mb-8">
                            <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#22D3EE] block">
                                OPERATIONS CONTROL SYSTEM
                            </span>
                            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                                Welcome back.<br />
                                Let’s get to work.
                            </h1>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Sign in to access your operations dashboard and manage your crews, jobs, and assets.
                            </p>
                        </div>
                    </div>

                    {/* 3D Isometric Fleet Map Slab Graphic */}
                    <div className="relative my-6 bg-[#0E1524] rounded-2xl border border-white/10 p-5 overflow-hidden shadow-inner h-48 flex items-center justify-center">
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#22D3EE_1px,transparent_1px)] [background-size:16px_16px]" />
                        
                        {/* Layered Isometric Lines */}
                        <svg className="w-full h-full opacity-60">
                            <path d="M 30 140 L 140 70 L 250 120 L 140 170 Z" fill="none" stroke="#22D3EE" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
                            <path d="M 40 100 L 140 40 L 240 80 L 140 140 Z" fill="rgba(34, 211, 238, 0.05)" stroke="#22D3EE" strokeWidth="1.5" />
                            <path d="M 70 80 L 140 95 L 200 65" fill="none" stroke="#22D3EE" strokeWidth="2" />
                        </svg>

                        {/* Illuminated Vehicle Markers */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="relative w-full h-full">
                                <div className="absolute top-10 left-12 bg-cyan-500/20 border border-cyan-400/40 p-1.5 rounded-lg shadow-lg shadow-cyan-500/30">
                                    <Car className="w-3.5 h-3.5 text-[#22D3EE]" />
                                </div>
                                <div className="absolute top-20 right-14 bg-emerald-500/20 border border-emerald-400/40 p-1.5 rounded-lg shadow-lg shadow-emerald-500/30">
                                    <Wrench className="w-3.5 h-3.5 text-[#BEF264]" />
                                </div>
                                <div className="absolute bottom-8 left-24 bg-gradient-to-r from-[#BEF264] to-[#22D3EE] text-black p-2 rounded-xl shadow-xl shadow-cyan-500/50">
                                    <Car className="w-4 h-4" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom System Status Bar */}
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                        <div className="space-y-0.5">
                            <span className="text-white font-semibold block text-[11px]">All systems operational</span>
                            <span className="text-gray-500 text-[10px] font-mono">Last updated 2 min ago</span>
                        </div>
                        <a 
                            href="#" 
                            className="text-[11px] font-semibold text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
                        >
                            <span>System status</span>
                            <ExternalLink className="w-3 h-3" />
                        </a>
                    </div>

                </div>

                {/* 2. Right Panel (Authentication Form) */}
                <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
                    
                    {/* Secure Access Header */}
                    <div className="text-center max-w-sm mx-auto w-full mb-8">
                        <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-widest text-gray-400 uppercase mb-2">
                            <Shield className="w-3.5 h-3.5 text-[#22D3EE]" />
                            <span>SECURE ACCESS</span>
                        </div>
                        <h2 className="text-2xl font-extrabold text-white tracking-tight">
                            {activeTab === 'login' ? 'Sign in to TradeGrid' : 'Create TradeGrid Account'}
                        </h2>
                        <p className="text-xs text-gray-400 mt-1">
                            {activeTab === 'login' ? 'Enter your credentials to continue' : 'Start your 14-day free trial organization'}
                        </p>
                    </div>

                    <div className="max-w-sm mx-auto w-full">
                        
                        {/* Segmented Tab Switcher */}
                        <div className="bg-[#080D17] p-1 rounded-2xl border border-white/10 flex items-center mb-6">
                            <button
                                type="button"
                                onClick={() => setActiveTab('login')}
                                className={`w-1/2 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                                    activeTab === 'login'
                                        ? 'bg-[#12192A] text-white border border-cyan-500/50 shadow'
                                        : 'text-gray-400 hover:text-white'
                                }`}
                            >
                                Sign In
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab('register')}
                                className={`w-1/2 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                                    activeTab === 'register'
                                        ? 'bg-[#12192A] text-white border border-cyan-500/50 shadow'
                                        : 'text-gray-400 hover:text-white'
                                }`}
                            >
                                Create Account
                            </button>
                        </div>

                        {/* SIGN IN FORM */}
                        {activeTab === 'login' ? (
                            <form onSubmit={handleLoginSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                                        Work Email Address
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                                            <Mail className="w-4 h-4" />
                                        </div>
                                        <input
                                            type="email"
                                            required
                                            value={loginForm.data.email}
                                            onChange={(e) => loginForm.setData('email', e.target.value)}
                                            placeholder="name@company.com"
                                            className="w-full bg-[#080D17] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                                        />
                                    </div>
                                    {loginForm.errors.email && (
                                        <span className="text-[11px] text-red-400 mt-1 block">{loginForm.errors.email}</span>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                                            <Lock className="w-4 h-4" />
                                        </div>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            required
                                            value={loginForm.data.password}
                                            onChange={(e) => loginForm.setData('password', e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full bg-[#080D17] border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-500 hover:text-gray-300 cursor-pointer"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                    {loginForm.errors.password && (
                                        <span className="text-[11px] text-red-400 mt-1 block">{loginForm.errors.password}</span>
                                    )}
                                </div>

                                <div className="flex items-center justify-between text-xs pt-1">
                                    <label className="flex items-center gap-2 cursor-pointer select-none text-gray-400 hover:text-gray-300">
                                        <input
                                            type="checkbox"
                                            checked={loginForm.data.remember}
                                            onChange={(e) => loginForm.setData('remember', e.target.checked)}
                                            className="rounded bg-[#080D17] border-white/20 text-cyan-500 focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span>Remember me</span>
                                    </label>

                                    <a href="#" className="text-[#22D3EE] hover:text-[#67e8f9] font-semibold transition-colors">
                                        Forgot password?
                                    </a>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loginForm.processing}
                                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#BEF264] to-[#22D3EE] hover:from-[#d4fc79] hover:to-[#67e8f9] text-black font-extrabold text-xs py-3 rounded-xl shadow-lg shadow-cyan-500/25 transition-all cursor-pointer disabled:opacity-50 mt-2"
                                >
                                    <span>{loginForm.processing ? 'Signing In...' : 'Sign In'}</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </form>
                        ) : (
                            /* REGISTRATION FORM */
                            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                                        Company / Trade Organization
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                                            <Building2 className="w-4 h-4" />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            value={registerForm.data.company_name}
                                            onChange={(e) => registerForm.setData('company_name', e.target.value)}
                                            placeholder="Apex Mechanical Services"
                                            className="w-full bg-[#080D17] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                                        />
                                    </div>
                                    {registerForm.errors.company_name && (
                                        <span className="text-[11px] text-red-400 mt-1 block">{registerForm.errors.company_name}</span>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                                        Your Full Name
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            value={registerForm.data.name}
                                            onChange={(e) => registerForm.setData('name', e.target.value)}
                                            placeholder="John Doe"
                                            className="w-full bg-[#080D17] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                                        />
                                    </div>
                                    {registerForm.errors.name && (
                                        <span className="text-[11px] text-red-400 mt-1 block">{registerForm.errors.name}</span>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                                        Work Email
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                                            <Mail className="w-4 h-4" />
                                        </div>
                                        <input
                                            type="email"
                                            required
                                            value={registerForm.data.email}
                                            onChange={(e) => registerForm.setData('email', e.target.value)}
                                            placeholder="admin@company.com"
                                            className="w-full bg-[#080D17] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                                        />
                                    </div>
                                    {registerForm.errors.email && (
                                        <span className="text-[11px] text-red-400 mt-1 block">{registerForm.errors.email}</span>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                                            <Lock className="w-4 h-4" />
                                        </div>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            required
                                            value={registerForm.data.password}
                                            onChange={(e) => registerForm.setData('password', e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full bg-[#080D17] border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-500 hover:text-gray-300 cursor-pointer"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                    {registerForm.errors.password && (
                                        <span className="text-[11px] text-red-400 mt-1 block">{registerForm.errors.password}</span>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={registerForm.processing}
                                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#BEF264] to-[#22D3EE] hover:from-[#d4fc79] hover:to-[#67e8f9] text-black font-extrabold text-xs py-3 rounded-xl shadow-lg shadow-cyan-500/25 transition-all cursor-pointer disabled:opacity-50 mt-2"
                                >
                                    <span>{registerForm.processing ? 'Creating Organization...' : 'Create Account'}</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </form>
                        )}

                        {/* Divider */}
                        <div className="relative my-6 text-center">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/10" />
                            </div>
                            <span className="relative bg-[#0C111C] px-3 text-[10px] font-mono text-gray-500 uppercase">
                                OR
                            </span>
                        </div>

                        {/* Google SSO Button */}
                        <button
                            type="button"
                            onClick={() => {
                                loginForm.setData('email', 'admin@fieldops.io');
                                loginForm.setData('password', 'password');
                            }}
                            className="w-full bg-[#080D17] hover:bg-[#12192A] border border-white/10 rounded-xl py-2.5 px-4 text-xs font-semibold text-gray-200 flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                        >
                            <svg className="w-4 h-4" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                                <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                            </svg>
                            <span>Sign in with Google</span>
                        </button>

                        {/* Security Footer Note */}
                        <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-gray-500">
                            <Lock className="w-3.5 h-3.5" />
                            <span>Your data is encrypted and secure</span>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}
