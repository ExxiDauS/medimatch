import React from 'react';
import {
  ShieldCheck,
  BarChart3,
  Users,
  FileCheck2,
  Clock,
  MapPin,
  Lock,
  Building2,
  HeartHandshake,
  TrendingUp,
} from 'lucide-react';
import { DEMO_BADGE_TEXT, DEMO_ASSOCIATION_STATS } from '../../data/demoData';

export const AssociationDashboard: React.FC = () => {
  const stats = DEMO_ASSOCIATION_STATS;

  return (
    <div className="space-y-6">
      {/* Privacy Guarantee Header Banner */}
      <div className="p-5 bg-indigo-950/80 rounded-2xl border border-indigo-700/80 space-y-2">
        <div className="flex items-center gap-2 text-indigo-300 font-bold text-sm">
          <ShieldCheck className="w-5 h-5 text-indigo-400" />
          <span>ขอบเขตสิทธิ์ผู้ตรวจสอบสมาคมวิชาชีพ (Association Reviewer Boundary):</span>
        </div>
        <p className="text-xs text-indigo-200/90 leading-relaxed">
          บัญชีประเภท Reviewer ได้รับอนุญาตให้อ่านเฉพาะ <strong className="text-white">ข้อมูลสถิติภาพรวมเชิงโครงสร้าง</strong> เพื่อการวางแผนกำลังคนและการกำกับดูแลมาตรฐานวิชาชีพ โดยระบบไม่อนุญาตให้เข้าถึงข้อมูลบัตรประชาชน ข้อมูลที่อยู่บ้านของผู้ป่วย หรือข้อมูลส่วนบุคคล (PII Isolation Guarantee)
        </p>
      </div>

      {/* Header Title */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-400" />
            รายงานสถิติและกำลังคนวิชาชีพสุขภาพ (Association Dashboard)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            สรุปข้อมูลสถิติผู้ประกอบวิชาชีพ สัดส่วนเอกสาร และความต้องการกำลังคนแยกตามพื้นที่
          </p>
        </div>
        <div className="px-3 py-1.5 bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-xs font-medium">
          {DEMO_BADGE_TEXT}
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700/80 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">ผู้ประกอบวิชาชีพรวม</span>
            <Users className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="text-2xl font-bold text-white">4,850 คน</div>
          <p className="text-[11px] text-indigo-300 font-medium">ครอบคลุม 6 สาขาวิชาชีพหลัก</p>
        </div>

        <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700/80 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">อัตราอนุมัติเอกสาร</span>
            <FileCheck2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400">79.4%</div>
          <p className="text-[11px] text-emerald-300 font-medium">ผ่านการตรวจสอบเอกสารแล้ว</p>
        </div>

        <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700/80 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">ความต้องการงานเวรเสริม</span>
            <Building2 className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-blue-300">328 ตำแหน่ง</div>
          <p className="text-[11px] text-blue-400 font-medium">เปิดรับจากสถานพยาบาล</p>
        </div>

        <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700/80 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">ความต้องการบริการโฮมแคร์</span>
            <HeartHandshake className="w-5 h-5 text-rose-400" />
          </div>
          <div className="text-2xl font-bold text-rose-300">222 คำขอ</div>
          <p className="text-[11px] text-rose-400 font-medium">คำขอจากครอบครัวผู้ป่วย</p>
        </div>
      </div>

      {/* Main Grid: Profession Distribution & Verification Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profession Distribution */}
        <div className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700/80 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-700 pb-3">
            <Users className="w-4 h-4 text-indigo-400" />
            จำนวนผู้ประกอบวิชาชีพจำแนกตามสาขาวิชาชีพ (Phase 1 Scope)
          </h2>

          <div className="space-y-3">
            {stats.totalMembersByProfession.map((p) => (
              <div key={p.profession} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">{p.titleTh}</span>
                  <span className="font-mono text-indigo-300 font-bold">{p.count} คน (อนุมัติ {p.verifiedPercent}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full transition-all"
                    style={{ width: `${(p.count / 1600) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verification Status Breakdown */}
        <div className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700/80 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-700 pb-3">
            <FileCheck2 className="w-4 h-4 text-emerald-400" />
            สัดส่วนสถานะการตรวจสอบหลักฐานวิชาชีพ
          </h2>

          <div className="space-y-3">
            {stats.documentStatusBreakdown.map((s) => (
              <div key={s.status} className="p-3 bg-slate-900/80 rounded-xl border border-slate-700/60 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">{s.labelTh}</span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-slate-300">{s.count} รายการ</span>
                  <span
                    className={`px-2.5 py-0.5 rounded font-bold text-[10px] ${
                      s.status === 'approved'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : s.status === 'pending'
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : s.status === 'changes_requested'
                        ? 'bg-sky-950 text-sky-400 border border-sky-800'
                        : 'bg-red-950 text-red-400 border border-red-800'
                    }`}
                  >
                    {s.percent}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Regional Demand & License Expiration Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Demand by Province */}
        <div className="lg:col-span-2 bg-slate-800/80 rounded-2xl p-6 border border-slate-700/80 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-700 pb-3">
            <MapPin className="w-4 h-4 text-rose-400" />
            สถิติตำแหน่งงานเปิดรับและความต้องการบริการโฮมแคร์จำแนกตามจังหวัด
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/80 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-700">
                <tr>
                  <th className="px-4 py-2.5">จังหวัด</th>
                  <th className="px-4 py-2.5">ประกาศงานองค์กร (เวรเสริม/ประจำ)</th>
                  <th className="px-4 py-2.5">คำขอครอบครัว (โฮมแคร์)</th>
                  <th className="px-4 py-2.5">รวมความต้องการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60">
                {stats.demandByProvince.map((d) => (
                  <tr key={d.province} className="hover:bg-slate-700/40 transition">
                    <td className="px-4 py-3 font-semibold text-white">{d.province}</td>
                    <td className="px-4 py-3 font-mono text-blue-300">{d.openJobs} ตำแหน่ง</td>
                    <td className="px-4 py-3 font-mono text-rose-300">{d.openHomecareRequests} คำขอ</td>
                    <td className="px-4 py-3 font-mono text-teal-400 font-bold">{d.openJobs + d.openHomecareRequests} รายการ</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* License Expiration Alerts */}
        <div className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700/80 space-y-4">
          <h2 className="text-sm font-bold text-amber-300 flex items-center gap-2 border-b border-slate-700 pb-3">
            <Clock className="w-4 h-4 text-amber-400" />
            กลุ่มใบอนุญาตใกล้หมดอายุใน 60 วัน
          </h2>

          <div className="space-y-3 text-xs">
            {stats.expiringLicenses.map((exp) => (
              <div key={exp.id} className="p-3.5 bg-amber-950/40 rounded-xl border border-amber-800/50 space-y-1">
                <div className="font-bold text-amber-200">{exp.professionTitleTh}</div>
                <div className="text-amber-300/80 text-[11px]">
                  จังหวัด: {exp.province} • หมดอายุ: {exp.expDate}
                </div>
                <div className="text-[10px] text-amber-400 font-semibold pt-1">
                  จำนวนผู้เกี่ยวข้อง: {exp.count} คน
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
