import React, { useState } from 'react';
import { UserCheck, CheckCircle2, ShieldAlert, RefreshCw } from 'lucide-react';
import { DEMO_BADGE_TEXT, DEMO_PROFESSIONALS } from '../../data/demoData';

export const AdminProfessionals: React.FC = () => {
  const [pros, setPros] = useState(DEMO_PROFESSIONALS);
  const [notice, setNotice] = useState<string | null>(null);

  const handleToggleVerification = (id: string) => {
    setPros((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              credentialStatus: p.credentialStatus === 'verified' ? ('pending' as const) : ('verified' as const),
            }
          : p
      )
    );
    setNotice('อัปเดตสถานะการตรวจสอบบุคลากรในระบบสาธิตเรียบร้อย');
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
            <UserCheck className="w-6 h-6 text-teal-400" />
            ตรวจสอบบุคลากรสุขภาพ (Healthcare Professionals Review)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            ตรวจสอบหลักฐานรับรองวิชาชีพ รายการทักษะ ประสบการณ์ และพื้นที่ให้บริการ
          </p>
        </div>
        <div className="px-3 py-1.5 bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-xs font-medium">
          {DEMO_BADGE_TEXT}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pros.map((p) => (
          <div key={p.id} className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/80 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 bg-teal-950 text-teal-300 border border-teal-800 rounded text-[10px] font-bold">
                  {p.professionTitleTh}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    p.credentialStatus === 'verified'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}
                >
                  {p.credentialStatus === 'verified' ? 'ยืนยันวิชาชีพแล้ว' : 'รอยืนยัน'}
                </span>
              </div>

              <h2 className="font-bold text-white text-sm">{p.displayName}</h2>
              <p className="text-xs text-slate-400">ประสบการณ์: {p.yearsOfExperience} ปี</p>
              <p className="text-xs text-slate-400">วุฒิการศึกษา: {p.education}</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {p.skills.slice(0, 3).map((sk, i) => (
                  <span key={i} className="px-2 py-0.5 bg-slate-900 text-slate-300 rounded text-[10px]">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[10px] text-slate-500 font-mono">ID: {p.id}</span>
              <button
                onClick={() => handleToggleVerification(p.id)}
                className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs font-semibold transition flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3 text-slate-400" />
                สลับสถานะ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
