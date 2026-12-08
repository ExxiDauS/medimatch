import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2, ShieldAlert, KeyRound, Eye } from 'lucide-react';

interface AdminRouteProps {
  children: React.ReactNode;
}

export const AdminRoute: React.FC<AdminRouteProps> = ({ children }) => {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 p-4">
        <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
        <p className="text-sm font-medium text-slate-600">กำลังตรวจสอบ Firebase Custom Claim (admin)...</p>
      </div>
    );
  }

  // Strict check: Must have Firebase Custom Claim (token.admin == true)
  if (!user || !isAdmin) {
    return (
      <div className="max-w-2xl mx-auto my-12 p-8 bg-white rounded-2xl border border-red-200 shadow-sm text-center">
        <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-red-600">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">เข้าถึงเฉพาะผู้มีสิทธิ์ Admin (Firebase Custom Claim)</h2>
        <p className="text-slate-600 text-sm mb-4 leading-relaxed max-w-lg mx-auto">
          ตามมาตรการความปลอดภัย สิทธิ์ผู้ดูแลระบบ (Admin) ต้องได้รับการกำหนดผ่าน{' '}
          <code className="px-2 py-0.5 bg-slate-100 text-red-700 rounded text-xs font-mono border border-slate-200">
            Firebase Custom Claim (admin: true)
          </code>{' '}
          ด้วย Firebase Admin SDK ฝั่ง Server เท่านั้น Client ไม่สามารถสร้างหรือแก้ไขสิทธิ์เองได้
        </p>

        <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-left mb-6 text-xs text-amber-900 space-y-1">
          <div className="font-semibold flex items-center gap-1.5 text-amber-800">
            <KeyRound className="w-4 h-4" /> ข้อบังคับความปลอดภัยระบบ (Option B Security Model):
          </div>
          <p>• ห้ามใช้ Firestore Field หรือ Client State เป็นหลักฐานสิทธิ์ Admin</p>
          <p>• หากต้องการกำหนด Custom Claim ให้รัน <code className="bg-amber-100 px-1 rounded font-mono">node scripts/set-custom-claims.js &lt;uid&gt; admin</code> บน Server</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/admin-preview/dashboard"
            className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 shadow-sm"
          >
            <Eye className="w-4 h-4 text-teal-400" />
            เข้าชมตัวอย่างหน้าจอ Admin Prototype (ข้อมูลสาธิต)
          </Link>
          <Link
            to="/"
            className="w-full sm:w-auto px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition"
          >
            กลับหน้าหลัก
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
