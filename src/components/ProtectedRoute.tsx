import React from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AccountType } from '../types';
import { Loader2, ShieldAlert } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireRole?: boolean;
  allowedRoles?: AccountType[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireRole = true,
  allowedRoles,
}) => {
  const { user, loading, role, setRole } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 p-4">
        <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
        <p className="text-sm font-medium text-slate-600">กำลังตรวจสอบสถานะสิทธิ์การใช้งาน...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireRole && !role) {
    return <Navigate to="/register" replace />;
  }

  if (allowedRoles && allowedRoles.length > 0 && role && !allowedRoles.includes(role)) {
    return (
      <div className="max-w-xl mx-auto my-12 p-6 bg-white rounded-2xl border border-amber-200 shadow-sm text-center">
        <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-700">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">สิทธิ์การเข้าถึงไม่ตรงกับประเภทบัญชีของคุณ</h2>
        <p className="text-slate-600 text-sm mb-6">
          หน้านี้สำหรับบัญชีประเภท{' '}
          <strong className="text-slate-800">
            {allowedRoles.map((r) => (r === 'organization' ? 'ผู้ว่าจ้างองค์กร' : r === 'family' ? 'ครอบครัวผู้รับบริการ' : 'บุคลากรสุขภาพ')).join(', ')}
          </strong>{' '}
          แต่บทบาทปัจจุบันของคุณคือ{' '}
          <strong className="text-teal-700">
            {role === 'organization' ? 'ผู้ว่าจ้างองค์กร' : role === 'family' ? 'ครอบครัวผู้รับบริการ' : 'บุคลากรสุขภาพ'}
          </strong>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to={
              role === 'organization'
                ? '/organization/dashboard'
                : role === 'family'
                ? '/family/dashboard'
                : '/professional/dashboard'
            }
            className="w-full sm:w-auto px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-medium transition"
          >
            ไปที่แดชบอร์ดของคุณ
          </Link>

          {/* Quick Demo Role Switcher for Testing */}
          <div className="w-full sm:w-auto border-t sm:border-t-0 sm:border-l border-slate-200 pt-3 sm:pt-0 sm:pl-3">
            <button
              onClick={() => {
                const targetRole = allowedRoles[0];
                setRole(targetRole);
              }}
              className="w-full sm:w-auto px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold transition"
            >
              สลับเป็นบทบาท {allowedRoles[0]} (สาธิต)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

