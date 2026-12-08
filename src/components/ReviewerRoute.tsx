import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2, ShieldCheck, KeyRound, Eye } from 'lucide-react';

interface ReviewerRouteProps {
  children: React.ReactNode;
}

export const ReviewerRoute: React.FC<ReviewerRouteProps> = ({ children }) => {
  const { user, isReviewer, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 p-4">
        <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
        <p className="text-sm font-medium text-slate-600">กำลังตรวจสอบ Firebase Custom Claim (reviewer)...</p>
      </div>
    );
  }

  // Strict check: Must have Firebase Custom Claim (token.reviewer == true)
  if (!user || !isReviewer) {
    return (
      <div className="max-w-2xl mx-auto my-12 p-8 bg-white rounded-2xl border border-indigo-200 shadow-sm text-center">
        <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-indigo-600">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">เข้าถึงเฉพาะผู้ตรวจสอบสมาคมวิชาชีพ (Reviewer Claim)</h2>
        <p className="text-slate-600 text-sm mb-4 leading-relaxed max-w-lg mx-auto">
          สิทธิ์ผู้ตรวจสอบวิชาชีพ/สมาคม (Reviewer) ต้องได้รับการตรวจสอบผ่าน{' '}
          <code className="px-2 py-0.5 bg-slate-100 text-indigo-700 rounded text-xs font-mono border border-slate-200">
            Firebase Custom Claim (reviewer: true)
          </code>{' '}
          สิทธิ์นี้จะอ่านได้เฉพาะข้อมูลภาพรวมเชิงสถิติ และไม่สามารถดู PII หรือบัตรประชาชนได้
        </p>

        <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-200 text-left mb-6 text-xs text-indigo-900 space-y-1">
          <div className="font-semibold flex items-center gap-1.5 text-indigo-800">
            <KeyRound className="w-4 h-4" /> ขอบเขตสิทธิ์ Reviewer (Association Reviewer Scope):
          </div>
          <p>• อ่านเฉพาะข้อมูลรวม สัดส่วนวิชาชีพ และสถานะเอกสารภาพรวม</p>
          <p>• ห้ามเห็นเลขบัตรประชาชน ห้ามเห็นเอกสารฉบับจริง ห้ามเห็นข้อมูลส่วนตัวผู้ป่วย/ครอบครัว</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/association-preview/dashboard"
            className="w-full sm:w-auto px-6 py-3 bg-indigo-900 hover:bg-indigo-800 text-white rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 shadow-sm"
          >
            <Eye className="w-4 h-4 text-teal-300" />
            เข้าชมตัวอย่างหน้าจอ Association Reviewer (ข้อมูลสาธิต)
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
