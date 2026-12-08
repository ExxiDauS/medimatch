import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldOff } from 'lucide-react';
import { DEMO_BADGE_TEXT, DEMO_JOB_REPORTS } from '../../data/demoData';

export const AdminReports: React.FC = () => {
  const [reports, setReports] = useState(DEMO_JOB_REPORTS);
  const [toast, setToast] = useState<string | null>(null);

  const handleResolve = (id: string, action: string) => {
    setReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'resolved' as const } : r))
    );
    setToast(`ดำเนินการจัดการรายงาน (${action}) เรียบร้อยแล้ว`);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="p-4 bg-emerald-950 border border-emerald-500/50 text-emerald-200 rounded-xl text-xs font-semibold flex items-center justify-between">
          <span>{toast}</span>
          <span className="text-emerald-400">{DEMO_BADGE_TEXT}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-red-400" />
            รายงานเนื้อหาและประกาศงานไม่เหมาะสม (Content Reports)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            คิวตรวจสอบรายการร้องเรียนและรายงานความไม่เหมาะสมจากผู้ใช้งาน
          </p>
        </div>
        <div className="px-3 py-1.5 bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-xs font-medium">
          {DEMO_BADGE_TEXT}
        </div>
      </div>

      <div className="space-y-4">
        {reports.map((rep) => (
          <div key={rep.id} className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-red-950 text-red-300 border border-red-800 rounded text-[10px] font-bold">
                รายงานจากบุคลากร
              </span>
              <span
                className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                  rep.status === 'resolved'
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    : 'bg-amber-950 text-amber-400 border border-amber-800'
                }`}
              >
                {rep.status === 'resolved' ? 'จัดการแล้ว' : 'รอดำเนินการ'}
              </span>
            </div>

            <h2 className="font-bold text-white text-sm">{rep.jobTitle}</h2>
            <p className="text-xs text-slate-400">องค์กรผู้ว่าจ้าง: {rep.organizationName}</p>
            <p className="text-xs text-red-300 font-medium">เหตุผล: {rep.reason}</p>
            <p className="text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-700/40">
              รายละเอียดเพิ่มเติม: {rep.details}
            </p>

            {rep.status === 'pending' && (
              <div className="flex items-center gap-2 pt-2 border-t border-slate-700/60">
                <button
                  onClick={() => handleResolve(rep.id, 'ระงับประกาศงาน')}
                  className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold transition"
                >
                  ระงับประกาศงานนี้
                </button>
                <button
                  onClick={() => handleResolve(rep.id, 'ยกเลิกรายงาน')}
                  className="px-3.5 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs font-semibold transition"
                >
                  รายงานไม่เข้าข่าย (ยกเลิก)
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
