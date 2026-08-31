import React from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { 
    LayoutDashboard, 
    Calendar, 
    CalendarCheck, 
    MapPin, 
    FileText, 
    Clock, 
    Package, 
    Users, 
    Contact, 
    CreditCard, 
    Building2, 
    LogOut, 
    CheckCircle2, 
    AlertCircle,
    ReceiptText
} from 'lucide-react';
import BackgroundImageTexture from '../Components/ui/BackgroundImageTexture';
import DynamicIsland from '../Components/ui/DynamicIsland';
import CompanyLogo from '../Components/ui/CompanyLogo';
import Avatar from '../Components/ui/Avatar';

export default function AppLayout({ title, headerAction, children }) {
    const page = usePage();
    const url = page.url || '';
    const { auth, flash, plan_usage } = page.props || {};
    const user = auth?.user;
    const isTech = user?.role === 'technician';

    const handleLogout = (e) => {
        e.preventDefault();
        router.post('/logout');
    };

    // Role-tailored navigation
    const operationsNav = isTech ? [
        { name: 'My Dashboard', href: '/dashboard', icon: LayoutDashboard, current: url === '/dashboard' },
        { name: 'My Work Orders', href: '/jobs', icon: CalendarCheck, current: url.startsWith('/jobs') },
        { name: 'My Schedule', href: '/schedule', icon: Calendar, current: url.startsWith('/schedule') },
        { name: 'GPS Fleet Map', href: '/map', icon: MapPin, current: url.startsWith('/map') },
    ] : [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, current: url === '/dashboard' },
        { name: 'Schedule Timeline', href: '/schedule', icon: Calendar, current: url.startsWith('/schedule') },
        { name: 'Dispatch Board', href: '/jobs', icon: CalendarCheck, current: url.startsWith('/jobs') },
        { name: 'Fleet GPS Map', href: '/map', icon: MapPin, current: url.startsWith('/map') },
    ];

    const managementNav = isTech ? [
        { name: 'Job Invoices & Billing', href: '/payments', icon: ReceiptText, current: url.startsWith('/payments') },
        { name: 'My Timesheets & Wages', href: '/timesheets', icon: Clock, current: url.startsWith('/timesheets') },
        { name: 'My Van Inventory', href: '/inventory', icon: Package, current: url.startsWith('/inventory') },
    ] : [
        { name: 'Invoices & Payments', href: '/payments', icon: ReceiptText, current: url.startsWith('/payments') },
        { name: 'Quotes & Estimates', href: '/quotes', icon: FileText, current: url.startsWith('/quotes') },
        { name: 'Timesheets & Payroll', href: '/timesheets', icon: Clock, current: url.startsWith('/timesheets') },
        { name: 'Van Inventory', href: '/inventory', icon: Package, current: url.startsWith('/inventory') },
        { name: 'Technicians Fleet', href: '/technicians', icon: Users, current: url.startsWith('/technicians') },
        { name: 'Customers CRM', href: '/customers', icon: Contact, current: url.startsWith('/customers') },
        { name: 'Billing & Plans', href: '/billing', icon: CreditCard, current: url.startsWith('/billing') },
    ];

    return (
        <BackgroundImageTexture variant="grid-noise" opacity={0.05}>
            <div className="flex min-h-screen">
                {/* Sidebar Navigation */}
                <aside className="w-64 bg-[#090D15]/95 backdrop-blur-2xl border-r border-white/10 flex flex-col p-5 shrink-0 sticky top-0 h-screen z-20 overflow-y-auto no-scrollbar">
                    {/* Brand Header with CompanyLogo Library */}
                    <div className="flex items-center gap-3 pb-5 border-b border-white/10 mb-4">
                        <CompanyLogo 
                            name={user?.company?.name || 'TradeGrid'} 
                            src={user?.company?.logo_url} 
                            size="md" 
                        />
                        <div className="overflow-hidden">
                            <h1 className="text-sm font-bold tracking-tight text-white truncate">
                                {user?.company?.name || 'TradeGrid'}
                            </h1>
                            <span className="text-[10px] text-gray-400 block truncate">
                                {isTech ? 'Field Technician Portal' : (user?.company?.industry || 'Operations Workspace')}
                            </span>
                        </div>
                    </div>

                    {/* Navigation Menu */}
                    <nav className="flex flex-col gap-1 flex-grow">
                        <span className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest px-3 py-1.5">
                            {isTech ? 'FIELD DISPATCH' : 'DISPATCH & SCHEDULE'}
                        </span>
                        {operationsNav.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`relative flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                                        item.current
                                            ? 'bg-white/10 text-white shadow-sm ring-1 ring-white/15'
                                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    <Icon className={`w-4 h-4 transition-colors ${item.current ? 'text-amber-400' : 'text-gray-400'}`} />
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}

                        <span className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest px-3 pt-4 pb-1.5">
                            {isTech ? 'MY LOGS & PARTS' : 'OPERATIONS MANAGEMENT'}
                        </span>
                        {managementNav.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`relative flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                                        item.current
                                            ? 'bg-white/10 text-white shadow-sm ring-1 ring-white/15'
                                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    <Icon className={`w-4 h-4 transition-colors ${item.current ? 'text-amber-400' : 'text-gray-400'}`} />
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Organization Settings positioned at bottom only for Owners/Dispatchers */}
                    {!isTech && (
                        <div className="mt-auto pt-4 border-t border-white/10 pb-2">
                            <Link
                                href="/organization"
                                className={`relative flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                                    url.startsWith('/organization')
                                        ? 'bg-white/10 text-white shadow-sm ring-1 ring-white/15'
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                <Building2 className={`w-4 h-4 transition-colors ${url.startsWith('/organization') ? 'text-amber-400' : 'text-gray-400'}`} />
                                <span>Organization Settings</span>
                            </Link>
                        </div>
                    )}

                    {/* User Profile & Sign Out Footer with Avatar Library */}
                    <div className={`${isTech ? 'mt-auto' : ''} pt-3 border-t border-white/10 flex items-center justify-between text-xs`}>
                        <div className="flex items-center gap-2.5 overflow-hidden">
                            <Avatar 
                                name={user?.name || 'User'} 
                                size="sm" 
                                variant="initials" 
                            />
                            <div className="overflow-hidden">
                                <div className="text-xs font-bold text-white truncate">{user?.name}</div>
                                <div className="text-[10px] text-gray-500 truncate capitalize">{user?.role || 'Staff'}</div>
                            </div>
                        </div>

                        <button 
                            type="button"
                            onClick={handleLogout}
                            title="Sign Out"
                            className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                </aside>

                {/* Main Content Viewport */}
                <main className="flex-1 flex flex-col min-w-0 bg-[#0B0F19]/90">
                    {/* Top Floating Glass Header */}
                    <header className="sticky top-0 z-10 backdrop-blur-xl bg-[#090D15]/80 border-b border-white/10 px-8 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <h2 className="text-lg font-bold tracking-tight text-white">{title}</h2>
                        </div>

                        {/* Top Bar Actions & Dynamic Context */}
                        <div className="flex items-center gap-4">
                            {/* Dynamic Island Operational State */}
                            <DynamicIsland 
                                activeJobs={plan_usage?.active_jobs || 0} 
                                planName={isTech ? 'FIELD TECHNICIAN' : (user?.company?.plan ? `${user.company.plan.toUpperCase()} PLAN` : 'STARTER')} 
                            />

                            {headerAction}
                        </div>
                    </header>

                    {/* Flash Notifications */}
                    {flash?.success && (
                        <div className="mx-8 mt-4 p-3.5 bg-zinc-800/80 border border-zinc-700/60 rounded-2xl text-zinc-200 text-xs flex items-center gap-2 shadow-lg shadow-black/40">
                            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                            <span>{flash.success}</span>
                        </div>
                    )}

                    {flash?.error && (
                        <div className="mx-8 mt-4 p-3.5 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400 text-xs flex items-center gap-2 shadow-lg shadow-red-950/20">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{flash.error}</span>
                        </div>
                    )}

                    {/* Page Content Body */}
                    <div className="p-8 flex-1">
                        {children}
                    </div>
                </main>
            </div>
        </BackgroundImageTexture>
    );
}
