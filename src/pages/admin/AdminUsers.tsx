import React, { useState } from 'react';
import { Users, Search, Filter, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { DEMO_BADGE_TEXT, DEMO_PROFESSIONALS } from '../../data/demoData';

export const AdminUsers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'professional' | 'organization' | 'family'>('all');

  const demoUsers = [
    ...DEMO_PROFESSIONALS.map((p) => ({
      uid: p.id,
      displayName: p.displayName,
      email: `${p.id}@demo.medimatch.th`,
      accountType: 'professional' as const,
      status: p.credentialStatus,
      joinedAt: '2026-07-15',
    })),
    {
      uid: 'org-001',
      displayName: 'ศูนย์ฟื้นฟูผู้สูงอายุสุขใจ',
      email: 'sukjai.care@demo.medimatch.th',
      accountType: 'organization' as const,
      status: 'verified',
      joinedAt: '2026-07-10',
    },
    {
      uid: 'org-002',
      displayName: 'โรงพยาบาลส่งเสริมสุขภาพตำบลบางใหญ่',
      email: 'bangyai.hosp@demo.medimatch.th',
      accountType: 'organization' as const,
      status: 'verified',
      joinedAt: '2026-07-12',
    },
    {
      uid: 'fam-001',
      displayName: 'คุณสมศักดิ์ (ครอบครัวผู้รับบริการโฮมแคร์)',
      email: 'somsak.family@demo.medimatch.th',
      accountType: 'family' as const,
      status: 'verified',
      joinedAt: '2026-07-18',
    },
  ];

  const filteredUsers = demoUsers.filter((u) => {
    const matchSearch = u.displayName.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = roleFilter === 'all' || u.accountType === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-teal-400" />
            จัดการและตรวจสอบบัญชีผู้ใช้ (Users Directory)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            บัญชีผู้ใช้งานระบบแบ่งตาม 3 ประเภทบทบาท (บุคลากรสุขภาพ, ผู้ว่าจ้างองค์กร, ครอบครัว)
          </p>
        </div>
        <div className="px-3 py-1.5 bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-xs font-medium">
          {DEMO_BADGE_TEXT}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ค้นหาตามชื่อ หรืออีเมล..."
            className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as any)}
            className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
          >
            <option value="all">ทุกประเภทบทบาท</option>
            <option value="professional">บุคลากรสุขภาพ</option>
            <option value="organization">ผู้ว่าจ้างองค์กร</option>
            <option value="family">ครอบครัวผู้รับบริการ</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-slate-800/80 rounded-2xl border border-slate-700/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-700">
              <tr>
                <th className="px-5 py-3">UID / ชื่อผู้ใช้</th>
                <th className="px-5 py-3">อีเมล</th>
                <th className="px-5 py-3">ประเภทบัญชี</th>
                <th className="px-5 py-3">สถานะตรวจสอบเอกสาร</th>
                <th className="px-5 py-3">วันที่ลงทะเบียน</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/60">
              {filteredUsers.map((u) => (
                <tr key={u.uid} className="hover:bg-slate-700/40 transition">
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-white">{u.displayName}</div>
                    <div className="text-[10px] text-slate-500 font-mono">{u.uid}</div>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-slate-300">{u.email}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        u.accountType === 'professional'
                          ? 'bg-teal-950 text-teal-400 border border-teal-800'
                          : u.accountType === 'organization'
                          ? 'bg-blue-950 text-blue-400 border border-blue-800'
                          : 'bg-rose-950 text-rose-400 border border-rose-800'
                      }`}
                    >
                      {u.accountType === 'professional' ? 'บุคลากรสุขภาพ' : u.accountType === 'organization' ? 'ผู้ว่าจ้างองค์กร' : 'ครอบครัว'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {u.status === 'verified' ? 'ตรวจสอบแล้ว' : 'รอดำเนินการ'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400">{u.joinedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
