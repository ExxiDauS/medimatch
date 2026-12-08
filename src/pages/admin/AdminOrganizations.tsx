import React, { useState } from 'react';
import { Building2, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { DEMO_BADGE_TEXT } from '../../data/demoData';

export const AdminOrganizations: React.FC = () => {
  const [orgs, setOrgs] = useState([
    {
      id: 'org-001',
      name: 'ศูนย์ฟื้นฟูผู้สูงอายุสุขใจ',
      type: 'care_center',
      typeTh: 'ศูนย์ฟื้นฟูผู้สูงอายุ / สถานดูแลผู้สูงอายุ',
      province: 'กรุงเทพมหานคร',
      licenseNo: 'สพ.กท. 10293/2565',
      status: 'approved' as const,
      openJobsCount: 4,
    },
    {
      id: 'org-002',
      name: 'โรงพยาบาลส่งเสริมสุขภาพตำบลบางใหญ่',
      type: 'hospital',
      typeTh: 'โรงพยาบาลรัฐ / รพ.สต.',
      province: 'นนทบุรี',
      licenseNo: 'รพ.นน. 00482/2560',
      status: 'approved' as const,
      openJobsCount: 2,
    },
    {
      id: 'org-003',
      name: 'คลินิกกายภาพสุขกาย (สาธิต)',
      type: 'clinic',
      typeTh: 'คลินิก / ศูนย์บริการกายภาพบำบัด',
      province: 'กรุงเทพมหานคร',
      licenseNo: 'สพ.กท. 50192/2567',
      status: 'pending' as const,
      openJobsCount: 1,
    },
  ]);

  const [message, setMessage] = useState<string | null>(null);

  const handleToggleStatus = (id: string) => {
    setOrgs((prev) =>
      prev.map((o) =>
        o.id === id
          ? { ...o, status: o.status === 'approved' ? ('changes_requested' as const) : ('approved' as const) }
          : o
      )
    );
    setMessage('ปรับสถานะการตรวจสอบผู้ว่าจ้างองค์กรสำเร็จ (ระบบสาธิต)');
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <div className="space-y-6">
      {message && (
        <div className="p-4 bg-emerald-950 border border-emerald-500/50 text-emerald-200 rounded-xl text-xs font-semibold flex items-center justify-between">
          <span>{message}</span>
          <span className="text-emerald-400">{DEMO_BADGE_TEXT}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Building2 className="w-6 h-6 text-blue-400" />
            ตรวจสอบและอนุมัติผู้ว่าจ้างองค์กร (Organizations Review)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            ตรวจสอบข้อมูลใบอนุญาตประกอบกิจการสถานพยาบาล / ศูนย์ดูแลผู้สูงอายุ (Flow A)
          </p>
        </div>
        <div className="px-3 py-1.5 bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-xs font-medium">
          {DEMO_BADGE_TEXT}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {orgs.map((org) => (
          <div key={org.id} className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/80 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 bg-blue-950 text-blue-300 border border-blue-800 rounded text-[10px] font-bold">
                  {org.typeTh}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    org.status === 'approved'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}
                >
                  {org.status === 'approved' ? 'อนุมัติแล้ว' : 'รอตรวจสอบ'}
                </span>
              </div>

              <h2 className="font-bold text-white text-sm">{org.name}</h2>
              <p className="text-xs text-slate-400">จังหวัด: {org.province}</p>
              <p className="text-xs text-slate-400 font-mono">ใบอนุญาต: {org.licenseNo}</p>
              <p className="text-xs text-teal-400 font-medium">ประกาศงานเปิดรับ: {org.openJobsCount} รายการ</p>
            </div>

            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[10px] text-slate-500 font-mono">ID: {org.id}</span>
              <button
                onClick={() => handleToggleStatus(org.id)}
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
