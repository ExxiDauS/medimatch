import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Building2,
  HeartHandshake,
  Briefcase,
  FileCheck2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldAlert,
  Info,
} from 'lucide-react';
import {
  DEMO_JOBS,
  DEMO_PROFESSIONALS,
  DEMO_DOCUMENT_METADATA,
  DEMO_JOB_REPORTS,
  DEMO_BADGE_TEXT,
} from '../../data/demoData';

export const AdminDashboard: React.FC = () => {
  const [docQueue, setDocQueue] = useState(DEMO_DOCUMENT_METADATA);
  const [reports, setReports] = useState(DEMO_JOB_REPORTS);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);

  const pendingDocsCount = docQueue.filter((d) => d.status === 'pending').length;

  const handleApproveDoc = (id: string) => {
    setDocQueue((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: 'approved' as const, reviewNotes: 'อนุมัติสถานะตรวจสอบโดยผู้ดูแลระบบสาธิต' } : d))
    );
    setActionSuccessMsg('อนุมัติสถานะตรวจสอบเอกสารสาธิตเรียบร้อยแล้ว');
    setTimeout(() => setActionSuccessMsg(null), 4000);
  };

  const handleRejectDoc = (id: string) => {
    setDocQueue((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: 'changes_requested' as const, reviewNotes: 'ขอให้ส่งข้อมูลเพิ่มเติม' } : d))
    );
    setActionSuccessMsg('ปรับสถานะเป็น "ขอให้แก้ไขข้อมูล" ในระบบสาธิตเรียบร้อยแล้ว');
    setTimeout(() => setActionSuccessMsg(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Message */}
      {actionSuccessMsg && (
        <div className="p-4 bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 rounded-xl text-sm flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{actionSuccessMsg}</span>
          </div>
          <span className="text-xs text-emerald-400 font-semibold">{DEMO_BADGE_TEXT}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-red-500" />
            แดชบอร์ดผู้ดูแลระบบ (Admin Prototype Console)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            สรุปข้อมูลบัญชี ประกาศงาน คิวตรวจสอบเอกสารแบบ Metadata และรายการรายงานข้อมูล
          </p>
        </div>
        <div className="px-3 py-1.5 bg-red-950/60 border border-red-700/60 text-red-300 rounded-lg text-xs font-medium">
          {DEMO_BADGE_TEXT}
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700/80 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">บัญชีบุคลากรสุขภาพ</span>
            <Users className="w-5 h-5 text-teal-400" />
          </div>
          <div className="text-2xl font-bold text-white">{DEMO_PROFESSIONALS.length + 12} คน</div>
          <p className="text-[11px] text-teal-400/90 font-medium">ยืนยันหลักฐานแล้ว 85%</p>
        </div>

        <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700/80 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">บัญชีผู้ว่าจ้างองค์กร</span>
            <Building2 className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-white">18 สถานพยาบาล</div>
          <p className="text-[11px] text-blue-400/90 font-medium">ผ่านการตรวจสถานพยาบาล 100%</p>
        </div>

        <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700/80 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">บัญชีครอบครัวโฮมแคร์</span>
            <HeartHandshake className="w-5 h-5 text-rose-400" />
          </div>
          <div className="text-2xl font-bold text-white">24 ครอบครัว</div>
          <p className="text-[11px] text-rose-400/90 font-medium">สร้างคำขอโฮมแคร์ 16 รายการ</p>
        </div>

        <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700/80 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">คิวตรวจเอกสาร (Pending)</span>
            <Clock className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-300">{pendingDocsCount} รายการ</div>
          <p className="text-[11px] text-amber-400/90 font-medium">รอผู้ดูแลระบบอนุมัติ</p>
        </div>
      </div>

      {/* Main Content Sections: Verification Queue & Job Moderation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Verification Metadata Queue */}
        <div className="lg:col-span-2 bg-slate-800/80 rounded-2xl p-6 border border-slate-700/80 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-700 pb-3">
            <div>
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-amber-400" />
                คิวตรวจสอบข้อมูลและเอกสาร (Metadata Demo Queue)
              </h2>
              <p className="text-xs text-slate-400">
                ระบบ Option B แสดงเฉพาะ Metadata (ชื่อไฟล์ ขนาดไฟล์ วันที่ยื่น) ไม่มีการเก็บไฟล์เอกสารจริงในระบบ
              </p>
            </div>
            <span className="px-2.5 py-1 bg-amber-950 border border-amber-700/60 text-amber-300 text-[10px] font-bold rounded-full">
              {pendingDocsCount} รายการค้าง
            </span>
          </div>

          <div className="space-y-3">
            {docQueue.map((doc) => (
              <div
                key={doc.id}
                className="p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-200">{doc.userDisplayName}</span>
                    <span className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded text-[10px]">
                      {doc.accountType === 'professional' ? 'บุคลากรสุขภาพ' : 'องค์กรผู้ว่าจ้าง'}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                        doc.status === 'approved'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : doc.status === 'pending'
                          ? 'bg-amber-950 text-amber-400 border border-amber-800'
                          : doc.status === 'changes_requested'
                          ? 'bg-sky-950 text-sky-400 border border-sky-800'
                          : 'bg-red-950 text-red-400 border border-red-800'
                      }`}
                    >
                      {doc.status === 'approved'
                        ? 'อนุมัติแล้ว'
                        : doc.status === 'pending'
                        ? 'รอการตรวจสอบ'
                        : doc.status === 'changes_requested'
                        ? 'ขอให้แก้ไขข้อมูล'
                        : 'หมดอายุ'}
                    </span>
                  </div>
                  <p className="text-slate-400 font-mono text-[11px]">
                    ไฟล์: {doc.fileName} ({doc.fileSize}) • {doc.uploadedAt.split('T')[0]}
                  </p>
                  <p className="text-slate-400 text-[11px] italic">{doc.reviewNotes}</p>
                </div>

                {/* Admin Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  {doc.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApproveDoc(doc.id)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition"
                      >
                        อนุมัติ
                      </button>
                      <button
                        onClick={() => handleRejectDoc(doc.id)}
                        className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold transition"
                      >
                        ขอแก้ไข
                      </button>
                    </>
                  )}
                  {doc.status !== 'pending' && (
                    <span className="text-[11px] text-slate-400">ทำการตรวจสอบแล้ว</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expiring Licenses & Reported Jobs Alert Column */}
        <div className="space-y-6">
          {/* Expiring Licenses List */}
          <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/80 space-y-3">
            <h2 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              เอกสาร/ใบอนุญาตใกล้หมดอายุ
            </h2>

            <div className="space-y-2 text-xs">
              <div className="p-3 bg-amber-950/40 rounded-xl border border-amber-800/50 space-y-1">
                <div className="font-semibold text-amber-200">คุณอารียา K. (พยาบาลวิชาชีพ)</div>
                <div className="text-amber-300/80 text-[11px]">หลักฐานรับรองหมดอายุแล้ว (2026-06-30)</div>
              </div>
              <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-700/60 space-y-1">
                <div className="font-semibold text-slate-200">คุณวรวุฒิ น. (นักกิจกรรมบำบัด)</div>
                <div className="text-slate-400 text-[11px]">เอกสารหมดอายุในอีก 14 วัน (2026-08-07)</div>
              </div>
            </div>
          </div>

          {/* Reported Jobs Section */}
          <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/80 space-y-3">
            <h2 className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              รายการงานที่ถูกรายงาน ({reports.length})
            </h2>

            {reports.map((rep) => (
              <div key={rep.id} className="p-3 bg-red-950/40 rounded-xl border border-red-800/50 space-y-2 text-xs">
                <div className="font-semibold text-red-200">{rep.jobTitle}</div>
                <p className="text-red-300/90 text-[11px]">เหตุผล: {rep.reason}</p>
                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                  <span>ผู้แจ้ง: {rep.reporterUid}</span>
                  <span className="text-amber-400 font-semibold">รอดำเนินการ</span>
                </div>
              </div>
            ))}
          </div>

          {/* Policy Compliance Reminder */}
          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700/60 text-xs text-slate-400 space-y-2">
            <div className="font-semibold text-slate-200 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-teal-400" />
              ข้อกำหนดความปลอดภัย Option B:
            </div>
            <p className="leading-relaxed text-[11px]">
              • การตรวจสอบเอกสารใช้คำว่า <strong className="text-teal-300">"ตรวจสอบความถูกต้องของข้อมูลและเอกสาร"</strong> เท่านั้น
            </p>
            <p className="leading-relaxed text-[11px]">
              • ห้ามใช้คำแอบอ้างระบบประมวลผลอัตโนมัติหรืออ้างการเชื่อมต่อฐานข้อมูลภายนอกที่ไม่ได้รับอนุญาต
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
