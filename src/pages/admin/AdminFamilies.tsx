import React from 'react';
import { HeartHandshake, CheckCircle2, ShieldCheck } from 'lucide-react';
import { DEMO_BADGE_TEXT } from '../../data/demoData';

export const AdminFamilies: React.FC = () => {
  const families = [
    {
      id: 'fam-001',
      name: 'คุณสมศักดิ์ (ครอบครัวผู้รับบริการ)',
      location: 'จตุจักร, กรุงเทพมหานคร',
      contactPhone: '081-987-XXXX (คุ้มครองข้อมูล)',
      verificationStatus: 'approved',
      activeRequestsCount: 2,
    },
    {
      id: 'fam-002',
      name: 'คุณสิริมนต์ (ครอบครัวผู้ป่วยพักฟื้น)',
      location: 'ปากเกร็ด, นนทบุรี',
      contactPhone: '089-123-XXXX (คุ้มครองข้อมูล)',
      verificationStatus: 'approved',
      activeRequestsCount: 1,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <HeartHandshake className="w-6 h-6 text-rose-400" />
            ตรวจสอบบัญชีครอบครัวผู้รับบริการ (Families Review)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            คำขอรับบริการดูแลสุขภาพที่บ้าน (Flow B) พร้อมระบบคุ้มครองข้อมูลส่วนบุคคล (PII Masking)
          </p>
        </div>
        <div className="px-3 py-1.5 bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-xs font-medium">
          {DEMO_BADGE_TEXT}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {families.map((fam) => (
          <div key={fam.id} className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 bg-rose-950 text-rose-300 border border-rose-800 rounded text-[10px] font-bold">
                บัญชีครอบครัวโฮมแคร์
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold text-[10px]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                อนุมัติใช้งาน
              </span>
            </div>

            <h2 className="font-bold text-white text-sm">{fam.name}</h2>
            <p className="text-xs text-slate-400">พื้นที่: {fam.location}</p>
            <p className="text-xs text-slate-400 font-mono">ติดต่อ: {fam.contactPhone}</p>
            <p className="text-xs text-rose-300 font-medium">คำขอรับบริการคงอยู่: {fam.activeRequestsCount} รายการ</p>
          </div>
        ))}
      </div>
    </div>
  );
};
