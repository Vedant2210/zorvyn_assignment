import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { LayoutDashboard, Wallet, LogOut } from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen w-full bg-surface">
      
      {/* Sidebar - Tonal Layering: slightly off-white bg */}
      <aside className="w-64 bg-surface-container-low flex flex-col justify-between py-8 px-4 h-full border-none">
        
        {/* Brand & Nav */}
        <div>
          <div className="mb-12 px-4 flex items-center gap-2">
             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-container shadow-md shadow-primary/20 flex items-center justify-center">
                 <span className="text-white font-manrope font-bold text-lg leading-none">F</span>
             </div>
            <h1 className="text-xl font-manrope font-bold text-on-surface">Finance<span className="text-primary">Sys</span></h1>
          </div>
          
          <nav className="flex flex-col gap-2">
            <NavLink 
              to="/dashboard" 
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-md font-medium transition-colors ${
                  isActive ? 'bg-surface-container-highest text-primary font-semibold' : 'text-on-surface-variant hover:bg-surface hover:text-on-surface'
                }`
              }
            >
              <LayoutDashboard size={20} />
              Dashboard
            </NavLink>
            
            <NavLink 
              to="/records" 
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-md font-medium transition-colors ${
                  isActive ? 'bg-surface-container-highest text-primary font-semibold' : 'text-on-surface-variant hover:bg-surface hover:text-on-surface'
                }`
              }
            >
              <Wallet size={20} />
              Records
            </NavLink>
          </nav>
        </div>

        {/* User Card & Action */}
        <div className="border-t border-outline-variant/20 pt-6 mt-4">
           <div className="px-4 mb-4">
               <p className="text-sm font-medium text-on-surface">{user?.name}</p>
               <p className="text-xs text-outline-variant px-2 py-0.5 mt-1 bg-surface-container-highest inline-block rounded-md">{user?.role}</p>
           </div>
           <button 
             onClick={handleLogout}
             className="w-full flex items-center gap-3 px-4 py-2.5 text-on-error-container bg-error-container/50 hover:bg-error-container rounded-md transition-colors text-sm font-medium"
           >
             <LogOut size={18} />
             Sign Out
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Topbar (Glassmorphism effect example if needed, but keeping it clean here) */}
        <header className="h-20 w-full flex items-center justify-between px-10 bg-surface/80 backdrop-blur-md z-10 sticky top-0">
           <h2 className="text-2xl font-manrope font-semibold">Workspace</h2>
           <div className="text-sm font-inter text-on-surface-variant bg-surface-container-low px-4 py-2 rounded-full">
               Live Mode
           </div>
        </header>
        
        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto p-10 pt-4">
           {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
