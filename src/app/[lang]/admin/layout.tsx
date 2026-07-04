'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ShoppingCart, Package, Settings, LogOut, HardHat } from 'lucide-react';
import { logoutAdmin } from '@/app/actions/adminAuth';

interface AdminLayoutProps {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  
  // If it's the login page, don't show the sidebar
  if (pathname.includes('/login')) {
    return <>{children}</>;
  }

  const locale = pathname.split('/')[1] || 'id';

  const navItems = [
    { name: 'Dashboard', href: `/${locale}/admin`, icon: LayoutDashboard },
    { name: 'Orders', href: `/${locale}/admin/orders`, icon: ShoppingCart },
    { name: 'Products', href: `/${locale}/admin/products`, icon: Package },
    { name: 'Settings', href: `/${locale}/admin/settings`, icon: Settings },
  ];

  const handleLogout = async () => {
    await logoutAdmin();
  };

  return (
    <div className="min-h-screen bg-charcoal-50 dark:bg-charcoal-950 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-charcoal-900 border-r border-charcoal-200 dark:border-charcoal-800 flex flex-col hidden md:flex">
        <div className="h-20 flex items-center px-6 border-b border-charcoal-100 dark:border-charcoal-800">
          <Link href={`/${locale}/admin`} className="flex items-center gap-2 group">
            <HardHat className="h-8 w-8 text-construction-500 transition-transform group-hover:scale-110" />
            <span className="text-xl font-extrabold tracking-tight text-charcoal-900 dark:text-white">
              Admin<span className="text-construction-500">Pro</span>
            </span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium
                  ${isActive 
                    ? 'bg-construction-500 text-charcoal-950 shadow-md shadow-construction-500/20 font-bold' 
                    : 'text-charcoal-600 dark:text-charcoal-400 hover:bg-charcoal-100 dark:hover:bg-charcoal-800 hover:text-charcoal-900 dark:hover:text-white'
                  }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-charcoal-950' : ''}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-charcoal-100 dark:border-charcoal-800">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-all duration-200 font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header for mobile and generic padding */}
        <header className="h-20 bg-white dark:bg-charcoal-900 border-b border-charcoal-200 dark:border-charcoal-800 flex items-center px-8 justify-between">
          <h2 className="text-xl font-bold text-charcoal-900 dark:text-white capitalize">
            {pathname.split('/').pop() === 'admin' ? 'Dashboard' : pathname.split('/').pop()}
          </h2>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-construction-100 dark:bg-construction-900/30 flex items-center justify-center text-construction-600 dark:text-construction-400 font-bold border border-construction-200 dark:border-construction-800">
              A
            </div>
          </div>
        </header>
        
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
