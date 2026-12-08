import React, { useState } from 'react';
import { Briefcase, AlertTriangle, CheckCircle2, ShieldOff } from 'lucide-react';
import { DEMO_BADGE_TEXT, DEMO_JOBS } from '../../data/demoData';

export const AdminJobs: React.FC = () => {
  const [jobs, setJobs] = useState(DEMO_JOBS);
  const [notice, setNotice] = useState<string | null>(null);

  const handleToggleSuspend = (id: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === id
          ? { ...j, status: j.status === 'published' ? ('closed' as const) : ('published' as const) }
          : j
      )
    );
    setNotice('สลับสถานะการเปิดรับประกาศงานในระบบสาธิตเรียบร้อย');
    setTimeout(() => setNotice(null), 3000);
  };

  return (
    <div className="space-y-6">
      {notice && (
        <div className="p-4 bg-emerald-950 border border-emerald-500/50 text-emerald-200 rounded-xl text-xs font-semibold flex items-center justify-between">
          <span>{notice}</span>
          <span className="text-emerald-400">{DEMO_BADGE_TEXT}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-purple-400" />
            จัดการและกำกับดูแลประกาศงาน (Jobs Moderation)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            ระงับ ปิดประกาศ หรือตรวจสอบประกาศงานของผู้ว่าจ้างองค์กรและคำขอของครอบครัว
          </p>
        </div>
        <div className="px-3 py-1.5 bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-xs font-medium">
          {DEMO_BADGE_TEXT}
        </div>
      </div>

      <div className="space-y-3">
        {jobs.map((job) => (
          <div key={job.id} className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-purple-950 text-purple-300 border border-purple-800 rounded text-[10px] font-bold">
                  {job.professionTitleTh}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                    job.status === 'published'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-slate-900 text-slate-400 border border-slate-700'
                  }`}
                >
                  {job.status === 'published' ? 'เผยแพร่อยู่' : 'ปิดประกาศแล้ว'}
                </span>
              </div>
              <h2 className="font-bold text-white text-sm">{job.title}</h2>
              <p className="text-xs text-slate-400">
                {job.organizationName} • {job.location.province} ({job.location.district})
              </p>
              <p className="text-xs font-semibold text-teal-400">
                ค่าตอบแทน: {job.remuneration.amount.toLocaleString()} {job.remuneration.unit}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleToggleSuspend(job.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
                  job.status === 'published'
                    ? 'bg-red-900/80 hover:bg-red-800 text-red-100 border border-red-700'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                <ShieldOff className="w-3.5 h-3.5" />
                {job.status === 'published' ? 'ระงับประกาศงาน' : 'เปิดเผยแพร่อีกครั้ง'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
