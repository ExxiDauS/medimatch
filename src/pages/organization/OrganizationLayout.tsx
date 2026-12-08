import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { DEMO_BADGE_TEXT } from '../../data/demoData';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Search,
  Send,
  Bell,
  Settings,
  PlusCircle,
  Menu,
  X,
  Building2,
  LogOut,
  ChevronRight,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

interface OrganizationLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  actionButton?: React.ReactNode;
}

export const OrganizationLayout: React.FC<OrganizationLayoutProps> = ({
  children,
  title,
  subtitle,
  actionButton,
}) => {
  const { user, logout, setRole } = useAuth();
  const { notifications } = useData();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const userNotifs = notifications.filter((n) => n.uid === (user?.uid || 'org-demo-01'));
  const unreadCount = userNotifs.filter((n) => !n.read).length;

  const menuItems = [
    { label: 'ภาพรวมองค์กร', path: '/organization/dashboard', icon: LayoutDashboard },
    { label: 'ประกาศงานทั้งหมด', path: '/organization/jobs', icon: Briefcase },
    { label: 'ผู้สมัครงาน', path: '/organization/applicants', icon: Users },
    { label: 'ค้นหาบุคลากร', path: '/organization/professionals', icon: Search },
    { label: 'คำเชิญงาน', path: '/organization/invitations', icon: Send },
    {
      label: 'การแจ้งเตือน',
      path: '/organization/notifications',
      icon: Bell,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    { label: 'โปรไฟล์และการตั้งค่า', path: '/organization/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Demo Banner */}
      <div className="bg-amber-500 text-slate-950 px-4 py-1.5 text-xs font-semibold flex items-center justify-between shadow-inner">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full">
          <span className="bg-slate-950 text-amber-300 px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase">
            {DEMO_BADGE_TEXT}
          </span>
          <span className="truncate">
            ระบบผู้ว่าจ้างองค์กร (Hospital & Healthcare Employer View) - ข้อมูลและเอกสารทั้งหมดถูกจำลองเพื่อการสาธิต
          </span>
        </div>
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            onClick={() => setRole('family')}
            className="text-[11px] underline hover:text-slate-900 transition"
          >
            สลับเป็นมุมมองครอบครัว (Family)
          </button>
        </div>
      </div>

      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-6">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm sticky top-6">
            {/* Organization Identity Header */}
            <div className="flex items-center gap-3 pb-5 mb-5 border-b border-slate-100">
              <div className="w-12 h-12 bg-teal-50 border border-teal-200 rounded-xl flex items-center justify-center text-teal-700 shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-slate-900 text-sm truncate">
                  {user?.orgName || user?.displayName || 'ศูนย์ฟื้นฟูผู้สูงอายุสุขใจ'}
                </h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                  องค์กรที่ยืนยันแล้ว
                </p>
              </div>
            </div>

            {/* Quick Action */}
            <Link
              to="/organization/jobs/new"
              className="w-full mb-5 flex items-center justify-center gap-2 px-4 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-medium text-sm transition shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>สร้างประกาศงานใหม่</span>
            </Link>

            {/* Navigation Menu */}
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                      isActive
                        ? 'bg-teal-50 text-teal-800 font-semibold border border-teal-200/60'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span className="ml-2 px-2 py-0.5 bg-rose-500 text-white text-xs font-bold rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Account Switcher & Logout Footer */}
            <div className="mt-8 pt-5 border-t border-slate-100 space-y-2">
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-1">
                สลับสิทธิ์การทดสอบ
              </div>
              <button
                onClick={() => {
                  setRole('family');
                  navigate('/family/dashboard');
                }}
                className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 flex items-center justify-between transition"
              >
                <span>เปลี่ยนเป็น ครอบครัวผู้รับบริการ</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <button
                onClick={() => {
                  setRole('professional');
                  navigate('/professional/dashboard');
                }}
                className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 flex items-center justify-between transition"
              >
                <span>เปลี่ยนเป็น บุคลากรสุขภาพ</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Navigation Drawer Trigger */}
        <div className="lg:hidden fixed bottom-4 right-4 z-40">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="flex items-center gap-2 px-4 py-3 bg-teal-800 text-white rounded-full shadow-lg font-medium text-sm border border-teal-600"
          >
            <Menu className="w-5 h-5" />
            <span>เมนูองค์กร</span>
          </button>
        </div>

        {/* Mobile Slide-over Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="fixed inset-y-0 left-0 w-4/5 max-w-xs bg-white shadow-xl p-5 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-teal-600" />
                    <span className="font-bold text-slate-900 text-sm">เมนูผู้ว่าจ้างองค์กร</span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <Link
                  to="/organization/jobs/new"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full mb-4 flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-600 text-white rounded-xl font-medium text-sm"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>สร้างประกาศงานใหม่</span>
                </Link>

                <nav className="space-y-1">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                          isActive
                            ? 'bg-teal-50 text-teal-800 font-semibold'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                          <span>{item.label}</span>
                        </div>
                        {item.badge !== undefined && (
                          <span className="px-2 py-0.5 bg-rose-500 text-white text-xs font-bold rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    setRole('family');
                    setMobileMenuOpen(false);
                    navigate('/family/dashboard');
                  }}
                  className="w-full text-left px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg mb-1"
                >
                  เปลี่ยนเป็น ครอบครัวผู้รับบริการ
                </button>
                <button
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  className="w-full text-left px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>ออกจากระบบ</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{title}</h1>
              {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
            </div>
            {actionButton && <div>{actionButton}</div>}
          </div>

          <div>{children}</div>
        </main>
      </div>
    </div>
  );
};
