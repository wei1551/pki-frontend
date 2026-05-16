import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard, FileKey, FilePlus, ShieldCheck, ScrollText,
  Settings, LogOut, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

const NAV_ITEMS = [
  { to: '/',            icon: LayoutDashboard, label: '仪表盘' },
  { to: '/certificates', icon: FileKey,         label: '证书管理' },
  { to: '/request',      icon: FilePlus,        label: '证书申请' },
  { to: '/verify',       icon: ShieldCheck,     label: '证书验证' },
  { to: '/audit',        icon: ScrollText,      label: '审计日志' },
  { to: '/settings',     icon: Settings,        label: '系统设置' },
];

export default function MainLayout() {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside
        className={`flex flex-col bg-slate-900 text-slate-300 transition-all duration-300 ${
          collapsed ? 'w-[72px]' : 'w-[256px]'
        }`}
      >
        <div className="flex h-16 items-center gap-3 border-b border-slate-800 px-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 text-white font-bold">
            PK
          </div>
          {!collapsed && <span className="text-lg font-semibold text-white">PKI 管理中心</span>}
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `mx-3 mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600/20 text-blue-400'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`
              }
            >
              <item.icon size={20} />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-slate-800 p-3">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="mx-auto flex w-full items-center justify-center rounded-lg py-2 text-slate-500 hover:bg-slate-800 hover:text-slate-300"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
          <div>
            <h2 className="text-sm font-medium text-slate-500">欢迎回来</h2>
            <p className="text-lg font-semibold text-slate-800">{user?.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-xs text-slate-500">连接正常</span>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            >
              <LogOut size={16} />
              退出
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
