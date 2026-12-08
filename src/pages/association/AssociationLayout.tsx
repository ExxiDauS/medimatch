import React from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  BarChart3,
  Users,
  FileCheck2,
  MapPin,
  Clock,
  LogOut,
  ChevronRight,
  Sparkles,
  Lock,
} from 'lucide-react';
import { DEMO_BADGE_TEXT } from '../../data/demoData';
import { useAuth } from '../../context/AuthContext';

interface AssociationLayoutProps {
  isDemoPreview?: boolean;
}

export const AssociationLayout: React.FC<AssociationLayoutProps> = ({ isDemoPreview = false }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navPrefix = isDemoPreview ? '/association-preview' : '/association';

  const navItems = [
    { to: `${navPrefix}/dashboard`, label: 'ภาพรวมสถิติวิชาชีพ (Dashboard)', icon: BarChart3 },
    { to: `${navPrefix}/members`, label: 'สถิติจำนวนสมาชิกวิชาชีพ', icon: Users },
    { to: `${navPrefix}/documents`, label: 'สัดส่วนสถานะเอกสาร', icon: FileCheck2 },
    { to: `${navPrefix}/expiring`, label: 'รายการใบอนุญาตใกล้หมดอายุ', icon: Clock },
    { to: `${navPrefix}/regions`, label: 'ความต้องการแยกตามจังหวัด', icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 text-white text-xs py-2 px-4 border-b border-indigo-700/50 flex flex-wrap items-center justify-between gap-2 shadow-inner">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 bg-indigo-600 text-white rounded font-bold uppercase tracking-wider text-[10px]">
            Association Reviewer Scope
          </span>
          <span className="font-medium text-indigo-200">{DEMO_BADGE_TEXT}</span>
        </div>
        <div className="text-[11px] text-indigo-200/90 flex items-center gap-2">
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3 text-indigo-300" />
            เข้าถึงเฉพาะข้อมูลสถิติภาพรวม • ไม่สามารถดู PII บัตรประชาชนหรือที่อยู่ผู้รับบริการได้
          </span>
          <Link to="/" className="underline hover:text-white font-medium ml-2">
            กลับหน้าแรก Medimatch
          </Link>
        </div>
      </div>

      {/* Reviewer Header */}
      <header className="bg-slate-800/90 backdrop-blur border-b border-slate-700/80 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to={`${navPrefix}/dashboard`} className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md shadow-indigo-900/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-lg text-white tracking-tight">Medimatch</span>
                <span className="text-xs text-indigo-400 font-semibold block -mt-1">Association Reviewer</span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-400 hidden sm:inline-block">
              เข้าสู่ระบบด้วย: <span className="text-slate-200 font-medium">{user?.email || 'reviewer.association@medimatch.th'}</span>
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

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row gap-6">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 shrink-0 bg-slate-800/60 rounded-2xl p-4 border border-slate-700/60 h-fit space-y-1">
          <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>เมนูสมาคม/วิชาชีพ</span>
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          </div>

          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition ${
                  isActive
                    ? 'bg-indigo-600 text-white font-semibold shadow-sm'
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

        {/* Content Outlet */}
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
