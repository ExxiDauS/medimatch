import React from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  LayoutDashboard,
  Users,
  Building2,
  HeartHandshake,
  UserCheck,
  FileCheck2,
  Briefcase,
  AlertTriangle,
  History,
  LogOut,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { DEMO_BADGE_TEXT } from '../../data/demoData';
import { useAuth } from '../../context/AuthContext';

interface AdminLayoutProps {
  isDemoPreview?: boolean;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ isDemoPreview = false }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navPrefix = isDemoPreview ? '/admin-preview' : '/admin';

  const navItems = [
    { to: `${navPrefix}/dashboard`, label: 'ภาพรวมระบบ (Dashboard)', icon: LayoutDashboard },
    { to: `${navPrefix}/users`, label: 'บัญชีผู้ใช้ทั้งหมด', icon: Users },
    { to: `${navPrefix}/organizations`, label: 'ตรวจสอบผู้ว่าจ้างองค์กร', icon: Building2 },
    { to: `${navPrefix}/families`, label: 'ตรวจสอบบัญชีครอบครัว', icon: HeartHandshake },
    { to: `${navPrefix}/professionals`, label: 'ตรวจสอบบุคลากรสุขภาพ', icon: UserCheck },
    { to: `${navPrefix}/verifications`, label: 'คิวตรวจเอกสาร (Metadata)', icon: FileCheck2 },
    { to: `${navPrefix}/jobs`, label: 'จัดการประกาศงาน', icon: Briefcase },
    { to: `${navPrefix}/reports`, label: 'รายงานงานไม่เหมาะสม', icon: AlertTriangle },
    { to: `${navPrefix}/audit-logs`, label: 'ประวัติ Audit Logs (Option B)', icon: History },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Top Banner for Demo Prototype */}
      <div className="bg-gradient-to-r from-red-900 via-amber-900 to-slate-900 text-white text-xs py-2 px-4 border-b border-red-700/50 flex flex-wrap items-center justify-between gap-2 shadow-inner">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 bg-red-600 text-white rounded font-bold uppercase tracking-wider text-[10px]">
            Admin Prototype Mode
          </span>
          <span className="font-medium text-red-200">{DEMO_BADGE_TEXT}</span>
        </div>
        <div className="text-[11px] text-amber-200/90 flex items-center gap-2">
          <span>สิทธิ์แอดมินสาธิต • ไม่มีไฟล์เอกสารจริงในระบบ Option B</span>
          <Link
            to="/"
            className="underline hover:text-white font-medium ml-2"
          >
            กลับหน้าแรก Medimatch
          </Link>
        </div>
      </div>

      {/* Admin Navbar */}
      <header className="bg-slate-800/90 backdrop-blur border-b border-slate-700/80 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to={`${navPrefix}/dashboard`} className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md shadow-red-900/30">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-lg text-white tracking-tight">Medimatch</span>
                <span className="text-xs text-red-400 font-semibold block -mt-1">Admin Console</span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-400 hidden sm:inline-block">
              เข้าสู่ระบบด้วย: <span className="text-slate-200 font-medium">{user?.email || 'admin.demo@medimatch.th'}</span>
            </span>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 bg-slate-700/80 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-medium transition flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5 text-slate-400" />
              ออกจากระบบ
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Dashboard Body */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row gap-6">
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 shrink-0 bg-slate-800/60 rounded-2xl p-4 border border-slate-700/60 h-fit space-y-1">
          <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>เมนูการดูแลระบบ</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          </div>

          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition ${
                  isActive
                    ? 'bg-red-600/90 text-white font-semibold shadow-sm'
                    : 'text-slate-300 hover:bg-slate-700/60 hover:text-white'
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </NavLink>
          ))}
        </aside>

        {/* Content Outlet Area */}
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
