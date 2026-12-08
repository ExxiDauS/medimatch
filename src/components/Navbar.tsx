import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, Briefcase } from 'lucide-react';
import { Logo } from './Logo';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout, role } = useAuth();
  const navigate = useNavigate();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Close menu on ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  // Focus management when mobile menu opens/closes
  useEffect(() => {
    if (isMobileMenuOpen) {
      // Focus first link in mobile menu
      const firstFocusable = mobileMenuRef.current?.querySelector<HTMLElement>('a, button');
      firstFocusable?.focus();
    }
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    closeMobileMenu();
    navigate('/');
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors duration-150 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 ${
      isActive
        ? 'text-teal-700 bg-teal-50 font-semibold'
        : 'text-slate-700 hover:text-teal-700 hover:bg-slate-50'
    }`;

  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block text-base font-medium transition-colors duration-150 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 ${
      isActive
        ? 'text-teal-700 bg-teal-50 font-semibold border-l-4 border-teal-600'
        : 'text-slate-700 hover:text-teal-700 hover:bg-slate-50'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
            <NavLink to="/" end className={navLinkClass}>
              หน้าแรก
            </NavLink>
            <NavLink to="/jobs" className={navLinkClass}>
              ค้นหางาน
            </NavLink>
            <NavLink to="/professionals" className={navLinkClass}>
              ค้นหาบุคลากร
            </NavLink>
            <NavLink to="/how-it-works" className={navLinkClass}>
              วิธีใช้งาน
            </NavLink>

            {/* Quick Demo Links for Admin & Reviewer Consoles */}
            <Link
              to="/admin-preview/dashboard"
              className="text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 px-2.5 py-1.5 rounded-lg ml-1 transition"
              title="เข้าชมระบบ Admin Console (ข้อมูลสาธิต)"
            >
              Admin
            </Link>
            <Link
              to="/association-preview/dashboard"
              className="text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-2.5 py-1.5 rounded-lg transition"
              title="เข้าชมระบบ Association Reviewer (ข้อมูลสาธิต)"
            >
              สมาคม
            </Link>
          </nav>

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  to={
                    role === 'organization'
                      ? '/organization/dashboard'
                      : role === 'family'
                      ? '/family/dashboard'
                      : '/professional/dashboard'
                  }
                  className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-teal-700 bg-slate-100 hover:bg-teal-50 rounded-lg transition-colors border border-slate-200"
                >
                  <User className="w-4 h-4 text-teal-600" />
                  <span>{user.displayName || user.email || 'ผู้ใช้งาน'}</span>
                  {role && (
                    <span className="text-xs bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full font-semibold">
                      {role === 'professional' ? 'บุคลากร' : role === 'organization' ? 'องค์กร' : 'ครอบครัว'}
                    </span>
                  )}
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                  title="ออกจากระบบ"
                  aria-label="ออกจากระบบ"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-slate-700 hover:text-teal-700 px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 px-4 py-2.5 rounded-xl shadow-xs hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                >
                  สมัครใช้งาน
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center">
            <button
              ref={menuButtonRef}
              onClick={toggleMobileMenu}
              type="button"
              className="inline-flex items-center justify-center p-2.5 rounded-xl text-slate-700 hover:text-teal-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'ปิดเมนูหลัก' : 'เปิดเมนูหลัก'}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          ref={mobileMenuRef}
          className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top-2 duration-200"
        >
          <nav className="space-y-1 pt-2" aria-label="Mobile Navigation">
            <NavLink to="/" end className={mobileNavLinkClass} onClick={closeMobileMenu}>
              หน้าแรก
            </NavLink>
            <NavLink to="/jobs" className={mobileNavLinkClass} onClick={closeMobileMenu}>
              ค้นหางาน
            </NavLink>
            <NavLink to="/professionals" className={mobileNavLinkClass} onClick={closeMobileMenu}>
              ค้นหาบุคลากร
            </NavLink>
            <NavLink to="/how-it-works" className={mobileNavLinkClass} onClick={closeMobileMenu}>
              วิธีใช้งาน
            </NavLink>
          </nav>

          <div className="pt-4 border-t border-slate-200 space-y-2">
            {user ? (
              <>
                <div className="px-4 py-2 text-sm text-slate-600 bg-slate-50 rounded-lg">
                  <p className="font-medium text-slate-900">{user.displayName || user.email}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    ประเภทบัญชี:{' '}
                    {role === 'professional' ? 'บุคลากรสุขภาพ' : role === 'organization' ? 'ผู้ว่าจ้างองค์กร' : role === 'family' ? 'บุคคลทั่วไป/ครอบครัว' : 'ยังไม่ได้ระบุ'}
                  </p>
                </div>
                <Link
                  to="/protected"
                  className="block w-full text-center text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 py-3 rounded-xl transition-colors"
                  onClick={closeMobileMenu}
                >
                  ข้อมูลบัญชีผู้ใช้
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-center text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 py-3 rounded-xl transition-colors"
                >
                  ออกจากระบบ
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link
                  to="/login"
                  className="text-center text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 py-3 rounded-xl transition-colors"
                  onClick={closeMobileMenu}
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  to="/register"
                  className="text-center text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 py-3 rounded-xl transition-colors shadow-xs"
                  onClick={closeMobileMenu}
                >
                  สมัครใช้งาน
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
