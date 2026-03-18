import React, { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router';
import { Menu, X, LayoutDashboard, Package, Users, ShoppingCart, Settings, LogOut, Globe, List } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { logout } = useAuth()

    const menuLinks = [
        { label: 'Dashboard', link: "/dashboard", icon: <LayoutDashboard size={20} /> },
        { label: 'Products', link: "/dashboard/products", icon: <Package size={20} /> },
        { label: 'Categories', link: "/dashboard/categories", icon: <List size={20} /> },
        { label: 'Users', link: "/dashboard/users", icon: <Users size={20} /> },
        { label: 'Orders', link: "/dashboard/orders", icon: <ShoppingCart size={20} /> },
        { label: 'Settings', link: "/dashboard/settings", icon: <Settings size={20} /> },
    ];

    return (
        <div className="flex h-screen bg-gray-50 text-gray-900">

            {/* --- Sidebar --- */}
            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            <aside className={`
    fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transition-transform duration-300 lg:static lg:translate-x-0
    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    <div className="flex items-center h-16 px-6 font-bold text-xl border-b border-gray-100">
                        ReadMe
                    </div>

                    {/* Main Navigation */}
                    <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                        {menuLinks.map((item) => (
                            <NavLink
                                key={item.label}
                                to={item.link}
                                end={item.link === "/dashboard"}
                                onClick={() => setIsSidebarOpen(false)}
                                className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all duration-200 ${isActive
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-100'
                                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                                    }`}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </NavLink>
                        ))}
                    </nav>

                    {/* --- Bottom Actions Section --- */}
                    <div className="p-4 border-t border-gray-100 space-y-1">
                        <Link
                            to="/"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200"
                        >
                            <Globe size={20} />
                            <span>Go to Website</span>
                        </Link>

                        <button
                            onClick={logout}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-red-500 hover:bg-red-50 transition-all duration-200 cursor-pointer"
                        >
                            <LogOut size={20} />
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* --- Main Content Area --- */}
            <div className="flex flex-col flex-1 overflow-hidden">

                {/* Header */}
                <header className="flex items-center justify-between h-16 px-6 bg-white border-b border-gray-200">
                    <button
                        className="p-2 -ml-2 lg:hidden"
                        onClick={() => setIsSidebarOpen(true)}
                    >
                        <Menu size={24} />
                    </button>

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-medium">John Doe</p>
                            <p className="text-xs text-gray-500">Admin</p>
                        </div>
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                            JD
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
                    <Outlet />
                </main>

            </div>
        </div>
    );
};

export default DashboardLayout;