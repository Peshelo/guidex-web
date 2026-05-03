// src/app/dashboard/layout.js
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Library,
  Bell,
  LogOut,
  Menu,
  X,
  HelpCircle,
  Activity,
  Newspaper
} from 'lucide-react';

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogout = () => {
    router.push('/');
  };

  const navItems = [
    { path: '/dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { path: '/dashboard/chat', name: 'AI Medical Assistant', icon: MessageSquare },
    { path: '/dashboard/documents', name: 'Document Management', icon: FileText },
    { path: '/dashboard/library', name: 'Knowledge Library', icon: Library },
    { path: '/dashboard/notices', name: 'Health Notices', icon: Newspaper },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6F9]">
      {/* Dark Blue Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 ${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-[#001D3D] shadow-lg`}
      >
        <div className="flex flex-col h-full">
          {/* Logo Area */}
          <div className="h-16 flex items-center px-6 border-b border-[#003366]">
            {isSidebarOpen ? (
              <div className="flex items-center space-x-2">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 2L2 9L16 16L30 9L16 2Z" stroke="#60A5FA" strokeWidth="2" fill="none"/>
                  <path d="M2 16L16 23L30 16" stroke="#60A5FA" strokeWidth="2" fill="none"/>
                  <path d="M2 23L16 30L30 23" stroke="#60A5FA" strokeWidth="2" fill="none"/>
                </svg>
                <span className="text-xl font-semibold text-white tracking-tight">GuideX</span>
              </div>
            ) : (
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2L2 9L16 16L30 9L16 2Z" stroke="#60A5FA" strokeWidth="2" fill="none"/>
                <path d="M2 16L16 23L30 16" stroke="#60A5FA" strokeWidth="2" fill="none"/>
                <path d="M2 23L16 30L30 23" stroke="#60A5FA" strokeWidth="2" fill="none"/>
              </svg>
            )}
          </div>

          {/* User Profile */}
          <div className={`p-6 border-b border-[#003366] ${!isSidebarOpen && 'px-2'}`}>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-[#003366] flex items-center justify-center">
                <span className="text-[#60A5FA] font-medium text-sm">JD</span>
              </div>
              {isSidebarOpen && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">M.O.H</p>
                  <p className="text-xs text-[#93C5FD] truncate">admin@guidex.com</p>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-4">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center ${isSidebarOpen ? 'px-6' : 'justify-center px-2'} py-3 mb-1 transition-colors ${
                    isActive
                      ? 'text-[#60A5FA] bg-[#003366] border-r-2 border-[#60A5FA]'
                      : 'text-[#93C5FD] hover:bg-[#002B54] hover:text-white'
                  }`}
                >
                  <Icon size={20} />
                  {isSidebarOpen && <span className="ml-3 text-sm font-medium">{item.name}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="p-6 border-t border-[#003366]">
            <button
              onClick={handleLogout}
              className={`flex items-center ${isSidebarOpen ? 'px-0' : 'justify-center'} w-full text-[#FCA5A5] hover:bg-[#002B54] hover:text-white rounded-lg transition-colors ${isSidebarOpen ? 'py-2' : 'py-3'}`}
            >
              <LogOut size={20} />
              {isSidebarOpen && <span className="ml-3 text-sm font-medium">Sign out</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* IBM-style Header */}
        <header 
          className="h-16 bg-[#FFFFFF] border-b border-[#E0E4E8] fixed top-0 right-0 left-0 z-30 transition-all duration-300 shadow-sm"
          style={{ left: isSidebarOpen ? '16rem' : '5rem' }}
        >
          <div className="flex items-center justify-between h-full px-6">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-[#525252] hover:text-[#161616] focus:outline-none"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            
            <div className="flex items-center space-x-6">
              {/* Status Indicator */}
              <div className="flex items-center space-x-2">
                <Activity size={14} className="text-[#24A148]" />
                <span className="text-xs text-[#525252]">API Connected</span>
              </div>
              
              {/* Notifications */}
              <button className="text-[#525252] hover:text-[#161616] relative">
                <Bell size={18} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#DA1E28] rounded-full"></span>
              </button>
              
              {/* Help */}
              <button className="text-[#525252] hover:text-[#161616]">
                <HelpCircle size={18} />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="mt-16 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}