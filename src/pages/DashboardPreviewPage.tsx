import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, ShieldCheck, Building2, Home, LogOut, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { DEMO_BADGE_TEXT } from '../data/demoData';

export const DashboardPreviewPage: React.FC = () => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const getRoleBadge = () => {
    switch (role) {
      case 'professional':
        return { label: 'บุคลากรสุขภาพ (Professional)', color: 'bg-teal-50 text-teal-800 border-teal-200' };
      case 'organization':
        return { label: 'ผู้ว่าจ้างองค์กร (Organization)', color: 'bg-blue-50 text-blue-800 border-blue-200' };
      case 'family':
        return { label: 'บุคคลทั่วไป/ครอบครัว (Family)', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' };
      default:
        return { label: 'ยังไม่ได้เลือกประเภทบัญชี', color: 'bg-slate-100 text-slate-800 border-slate-200' };
    }
  };

  const badgeInfo = getRoleBadge();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
            {DEMO_BADGE_TEXT}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            ข้อมูลส่วนบุคคลและภาพรวมบัญชี
          </h1>
          <p className="text-slate-600 text-sm">
            พื้นที่สาธิตระบบ Protected Route หลังผ่านการยืนยันตัวตนด้วย Firebase Authentication
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-sm transition-colors self-start sm:self-auto"
        >
          <LogOut className="w-4 h-4" />
          <span>ออกจากระบบ</span>
        </button>
      </div>

      {/* User Info Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-teal-100 text-teal-800 font-bold text-xl flex items-center justify-center shrink-0">
            {user?.displayName ? user.displayName.charAt(0) : <User className="w-8 h-8" />}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">{user?.displayName || 'ผู้ใช้งาน Medimatch'}</h2>
            <p className="text-sm text-slate-500">{user?.email || 'ยังไม่ได้ระบุอีเมล'}</p>
            <div className={`mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${badgeInfo.color}`}>
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{badgeInfo.label}</span>
            </div>
          </div>
        </div>

        {/* Status Notice */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs sm:text-sm text-slate-700">
          <p className="font-bold text-slate-900">สถานะระบบในระยะนี้ (Phase 1 Baseline)</p>
          <p className="leading-relaxed text-slate-600">
            ระบบจัดสรร Route Protection และการเชื่อม Auth Context สำหรับ Firebase เรียบร้อยแล้ว ในระยะถัดไปเมื่อเปิดใช้งานระบบประวัติส่วนตัว Dashboard ขนาดใหญ่และการยื่นเอกสารเชิงลึกจะถูกพัฒนาเพิ่มขึ้นตามแผนงาน
          </p>
        </div>

        {/* Actions */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          <Link
            to="/register"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors text-center"
          >
            สลับประเภทบัญชีผู้ใช้
          </Link>
          <Link
            to="/jobs"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-colors text-center inline-flex items-center justify-center gap-2"
          >
            <span>ไปเรียกดูงานทั้งหมด</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
