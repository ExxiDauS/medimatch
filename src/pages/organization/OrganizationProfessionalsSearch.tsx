import React, { useState } from 'react';
import { OrganizationLayout } from './OrganizationLayout';
import { useData } from '../../context/DataContext';
import { DEMO_PROFESSIONALS, PHASE_1_PROFESSIONS, DEMO_BADGE_TEXT } from '../../data/demoData';
import { Professional, ProfessionType } from '../../types';
import {
  Search,
  Filter,
  ShieldCheck,
  Send,
  MapPin,
  Star,
  UserCheck,
  X,
  CheckCircle2,
  AlertCircle,
  Briefcase,
} from 'lucide-react';

export const OrganizationProfessionalsSearch: React.FC = () => {
  const { jobs, sendInvitation } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProfession, setSelectedProfession] = useState<string>('all');
  const [selectedProvince, setSelectedProvince] = useState<string>('all');

  // Send invitation modal state
  const [inviteModalProf, setInviteModalProf] = useState<Professional | null>(null);
  const [selectedJobId, setSelectedJobId] = useState<string>('');
  const [inviteMsg, setInviteMsg] = useState('');
  const [inviteSuccessMsg, setInviteSuccessMsg] = useState<string | null>(null);

  const orgJobs = jobs.filter(
    (j) => (j.organizationUid === 'org-demo-01' || !j.organizationUid) && j.status === 'published'
  );

  const filteredProfs = DEMO_PROFESSIONALS.filter((p) => {
    const matchesProf = selectedProfession === 'all' ? true : p.profession === selectedProfession;
    const matchesProv =
      selectedProvince === 'all'
        ? true
        : p.locationsServed.some((loc) => loc.includes(selectedProvince));
    const matchesSearch =
      p.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesProf && matchesProv && matchesSearch;
  });

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteModalProf) return;
    const job = orgJobs.find((j) => j.id === selectedJobId);

    sendInvitation({
      senderType: 'organization',
      senderUid: 'org-demo-01',
      senderName: 'ศูนย์ฟื้นฟูผู้สูงอายุสุขใจ (สาธิต)',
      recipientUid: inviteModalProf.id,
      recipientName: inviteModalProf.displayName,
      targetType: 'job',
      jobId: job?.id,
      title: job ? `คำเชิญปฏิบัติงาน: ${job.title}` : 'คำเชิญปฏิบัติงานสุขภาพ',
      status: 'pending',
      message: inviteMsg || 'ขอเชิญท่านพิจารณาตอบรับร่วมงานกับองค์กรของเรา',
      isSampleData: true,
    });

    setInviteSuccessMsg(`ส่งคำเชิญงานไปยัง ${inviteModalProf.displayName} เรียบร้อยแล้ว`);
    setInviteModalProf(null);
    setInviteMsg('');
  };

  return (
    <OrganizationLayout
      title="ค้นหาและสรรหาบุคลากรสุขภาพ"
      subtitle="ค้นหาบุคลากรสุขภาพที่ผ่านการตรวจสอบหลักฐานรับรองวิชาชีพพร้อมส่งคำเชิญร่วมงาน"
    >
      {inviteSuccessMsg && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs font-semibold text-emerald-900">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{inviteSuccessMsg}</span>
          </div>
          <button
            onClick={() => setInviteSuccessMsg(null)}
            className="text-emerald-700 hover:text-emerald-900 underline"
          >
            ปิด
          </button>
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="ค้นหาชื่อ, ทักษะ, หรือวิชาชีพ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <select
              value={selectedProfession}
              onChange={(e) => setSelectedProfession(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">ทุกวิชาชีพ (Phase 1)</option>
              {PHASE_1_PROFESSIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.titleTh}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">ทุกพื้นที่ให้บริการ</option>
              <option value="กรุงเทพมหานคร">กรุงเทพมหานคร</option>
              <option value="นนทบุรี">นนทบุรี</option>
              <option value="ปทุมธานี">ปทุมธานี</option>
              <option value="สมุทรปราการ">สมุทรปราการ</option>
              <option value="เชียงใหม่">เชียงใหม่</option>
              <option value="ชลบุรี">ชลบุรี</option>
            </select>
          </div>
        </div>
      </div>

      {/* Professionals List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProfs.map((prof) => (
          <div
            key={prof.id}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-teal-200 transition space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-base flex items-center gap-1.5">
                    {prof.displayName}
                    <ShieldCheck className="w-4 h-4 text-teal-600" title="ผ่านการยืนยันหลักฐานรับรองวิชาชีพแล้ว" />
                  </h3>
                  <p className="text-xs font-semibold text-teal-800 mt-0.5">{prof.professionTitleTh}</p>
                </div>

                <div className="flex items-center gap-1 bg-amber-50 text-amber-900 px-2.5 py-1 rounded-lg text-xs font-bold border border-amber-200 shrink-0">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>{prof.rating || 5.0}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{prof.bio}</p>

              <div className="flex flex-wrap gap-1">
                {prof.skills.slice(0, 3).map((s, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[11px] font-medium rounded">
                    {s}
                  </span>
                ))}
              </div>

              <div className="text-xs text-slate-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>รับงานใน: {prof.locationsServed.join(', ')}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">ประสบการณ์ {prof.yearsOfExperience} ปี</span>
              <button
                onClick={() => {
                  setInviteModalProf(prof);
                  if (orgJobs.length > 0) setSelectedJobId(orgJobs[0].id);
                }}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>ส่งคำเชิญงาน</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Invite Modal */}
      {inviteModalProf && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Send className="w-5 h-5 text-teal-600" />
                <span>ส่งคำเชิญร่วมงาน</span>
              </h3>
              <button
                onClick={() => setInviteModalProf(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-900">
              กำลังส่งคำเชิญถึง: <strong>{inviteModalProf.displayName}</strong> ({inviteModalProf.professionTitleTh})
            </div>

            <form onSubmit={handleSendInvite} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">เลือกประกาศงานที่ต้องการเชิญ</label>
                {orgJobs.length === 0 ? (
                  <p className="text-xs text-rose-600">กรุณาสร้างประกาศงานที่เปิดรับก่อนส่งคำเชิญ</p>
                ) : (
                  <select
                    value={selectedJobId}
                    onChange={(e) => setSelectedJobId(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    {orgJobs.map((j) => (
                      <option key={j.id} value={j.id}>
                        {j.title} ({j.compensation.rate} {j.compensation.period})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">ข้อความเพิ่มเติมถึงบุคลากร</label>
                <textarea
                  rows={3}
                  placeholder="เช่น เรียนเชิญร่วมงานเวรพิเศษในองค์กร..."
                  value={inviteMsg}
                  onChange={(e) => setInviteMsg(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setInviteModalProf(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={orgJobs.length === 0}
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white text-xs font-semibold rounded-xl shadow-xs"
                >
                  ส่งคำเชิญ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </OrganizationLayout>
  );
};
