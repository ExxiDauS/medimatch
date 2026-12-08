import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData, getApplicationStatusLabel, getInvitationStatusLabel } from '../../context/DataContext';
import { DEMO_BADGE_TEXT } from '../../data/demoData';
import {
  UserCheck,
  Briefcase,
  Send,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MapPin,
  ChevronRight,
  Search,
  Bell,
  Settings,
  LogOut,
} from 'lucide-react';

export const ProfessionalDashboard: React.FC = () => {
  const { user, setRole, logout } = useAuth();
  const { applications, invitations, jobs, updateInvitationStatus } = useData();

  const proApps = applications.filter((a) => a.applicantUid === 'pro-001' || !a.applicantUid);
  const proInvitations = invitations.filter((i) => i.recipientUid === 'pro-001');

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Demo Banner */}
      <div className="bg-teal-700 text-white px-4 py-1.5 text-xs font-semibold flex items-center justify-between shadow-inner">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full">
          <span className="bg-slate-950 text-teal-300 px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase">
            {DEMO_BADGE_TEXT}
          </span>
          <span className="truncate">
            แดชบอร์ดบุคลากรสุขภาพ (Healthcare Professional Stream) - ข้อมูลและหลักฐานจำลองเพื่อการสาธิต
          </span>
        </div>
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            onClick={() => setRole('organization')}
            className="text-[11px] underline hover:text-teal-100 transition"
          >
            สลับเป็นมุมมององค์กร (Hospital)
          </button>
        </div>
      </div>

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Header Profile Summary */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-teal-50 border border-teal-200 rounded-2xl flex items-center justify-center text-teal-700 font-bold text-xl shrink-0">
              <UserCheck className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                {user?.displayName || 'คุณนิภาวรรณ ส.'}
                <ShieldCheck className="w-5 h-5 text-teal-600" title="ผ่านการยืนยันหลักฐานรับรองวิชาชีพแล้ว" />
              </h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                พยาบาลวิชาชีพ (Registered Nurse) | ใบอนุญาตประกอบวิชาชีพ: ยืนยันแล้ว
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Link
              to="/jobs"
              className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition"
            >
              <Search className="w-4 h-4" />
              <span>ค้นหางานเวร/โฮมแคร์</span>
            </Link>

            <button
              onClick={() => setRole('organization')}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
            >
              สลับบทบาทองค์กร
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                การสมัครงานที่ยื่นแล้ว
              </p>
              <h3 className="text-2xl font-bold text-slate-900">{proApps.length}</h3>
            </div>
            <div className="w-12 h-12 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center">
              <Briefcase className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                คำเชิญงานที่ได้รับ
              </p>
              <h3 className="text-2xl font-bold text-slate-900">{proInvitations.length}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center">
              <Send className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                สถานะการยืนยันเอกสาร
              </p>
              <h3 className="text-sm font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> สมบูรณ์
              </h3>
            </div>
            <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Invitations Stream */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Send className="w-5 h-5 text-teal-600" />
            <span>คำเชิญงานจากองค์กรและครอบครัว ({proInvitations.length})</span>
          </h2>

          {proInvitations.length === 0 ? (
            <p className="text-xs text-slate-500 py-4 text-center">ยังไม่มีคำเชิญงานในขณะนี้</p>
          ) : (
            <div className="space-y-3">
              {proInvitations.map((inv) => (
                <div
                  key={inv.id}
                  className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-900 text-sm">{inv.title}</h3>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                        {getInvitationStatusLabel(inv.status)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">จาก: {inv.senderName}</p>
                    {inv.message && <p className="text-xs text-slate-500 italic">"{inv.message}"</p>}
                  </div>

                  {inv.status === 'pending' && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => updateInvitationStatus(inv.id, 'accepted')}
                        className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold"
                      >
                        ตอบรับคำเชิญ
                      </button>
                      <button
                        onClick={() => updateInvitationStatus(inv.id, 'declined')}
                        className="px-3 py-2 bg-slate-200 text-slate-700 hover:bg-slate-300 rounded-xl text-xs font-semibold"
                      >
                        ปฏิเสธ
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Applications List */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Briefcase className="w-5 h-5 text-teal-600" />
            <span>ประวัติการยื่นสมัครงาน ({proApps.length})</span>
          </h2>

          <div className="space-y-3">
            {proApps.map((app) => (
              <div
                key={app.id}
                className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between gap-4 text-xs"
              >
                <div>
                  <h3 className="font-bold text-slate-900">{app.professionTitleTh}</h3>
                  <p className="text-slate-500">ยื่นสมัครเมื่อ: {new Date(app.submittedAt).toLocaleDateString('th-TH')}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    app.status === 'accepted'
                      ? 'bg-emerald-100 text-emerald-800'
                      : app.status === 'interview'
                      ? 'bg-purple-100 text-purple-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {getApplicationStatusLabel(app.status)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
