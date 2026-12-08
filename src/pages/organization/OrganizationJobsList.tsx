import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { OrganizationLayout } from './OrganizationLayout';
import { useData } from '../../context/DataContext';
import { Job } from '../../types';
import {
  Briefcase,
  PlusCircle,
  Search,
  Filter,
  MapPin,
  Calendar,
  Users,
  Edit,
  Power,
  XCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
} from 'lucide-react';

export const OrganizationJobsList: React.FC = () => {
  const { jobs, updateJob, applications } = useData();
  const [activeTab, setActiveTab] = useState<'all' | 'published' | 'draft' | 'closed' | 'cancelled'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Confirmation Modal state
  const [confirmModal, setConfirmModal] = useState<{
    open: boolean;
    jobId: string;
    jobTitle: string;
    targetStatus: 'closed' | 'cancelled';
  } | null>(null);

  const orgJobs = jobs.filter((j) => j.organizationUid === 'org-demo-01' || !j.organizationUid);

  const filteredJobs = orgJobs.filter((job) => {
    const matchesTab = activeTab === 'all' ? true : job.status === activeTab;
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.professionTitleTh.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.province.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleStatusChange = () => {
    if (!confirmModal) return;
    updateJob(confirmModal.jobId, { status: confirmModal.targetStatus });
    setConfirmModal(null);
  };

  return (
    <OrganizationLayout
      title="ประกาศงานทั้งหมดขององค์กร"
      subtitle="จัดการและติดตามสถานะประกาศงานของสถานพยาบาลหรือองค์กรสุขภาพ"
      actionButton={
        <Link
          to="/organization/jobs/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-medium text-sm transition shadow-sm"
        >
          <PlusCircle className="w-4 h-4" />
          <span>สร้างประกาศงานใหม่</span>
        </Link>
      }
    >
      {/* Search and Tabs Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="ค้นหาตามชื่องาน, วิชาชีพ, หรือจังหวัด..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
            {(['all', 'published', 'draft', 'closed', 'cancelled'] as const).map((tab) => {
              const count =
                tab === 'all'
                  ? orgJobs.length
                  : orgJobs.filter((j) => j.status === tab).length;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    activeTab === tab
                      ? 'bg-white text-teal-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab === 'all'
                    ? 'ทั้งหมด'
                    : tab === 'published'
                    ? 'กำลังเปิดรับ'
                    : tab === 'draft'
                    ? 'ฉบับร่าง'
                    : tab === 'closed'
                    ? 'ปิดรับแล้ว'
                    : 'ยกเลิกแล้ว'}{' '}
                  ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Jobs List */}
      {filteredJobs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
          <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800 mb-1">ไม่พบประกาศงานในหมวดหมู่นี้</h3>
          <p className="text-xs text-slate-500 mb-4">ลองปรับเปลี่ยนตัวกรอง หรือสร้างประกาศงานใหม่</p>
          <Link
            to="/organization/jobs/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white text-xs font-semibold rounded-xl"
          >
            <PlusCircle className="w-4 h-4" />
            <span>สร้างประกาศงานใหม่</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredJobs.map((job) => {
            const jobAppsCount = applications.filter((a) => a.jobId === job.id).length;
            return (
              <div
                key={job.id}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-teal-200 transition space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800">
                        {job.professionTitleTh}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          job.status === 'published'
                            ? 'bg-emerald-100 text-emerald-800'
                            : job.status === 'draft'
                            ? 'bg-slate-100 text-slate-700'
                            : job.status === 'closed'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {job.status === 'published'
                          ? 'กำลังเปิดรับสมัคร'
                          : job.status === 'draft'
                          ? 'ฉบับร่าง (Draft)'
                          : job.status === 'closed'
                          ? 'ปิดรับสมัครแล้ว'
                          : 'ยกเลิกประกาศงาน'}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {job.location.province} ({job.location.district})
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-base">{job.title}</h3>

                    <div className="text-xs text-slate-600 flex flex-wrap items-center gap-4">
                      <span>
                        ค่าตอบแทน:{' '}
                        <strong className="text-teal-700 font-semibold">
                          {job.compensation.rate} {job.compensation.period}
                        </strong>
                      </span>
                      <span>
                        จำนวนที่รับ: <strong className="text-slate-800">{job.staffCount || 1} อัตรา</strong>
                      </span>
                      {job.scheduleDate && (
                        <span className="flex items-center gap-1 text-slate-500">
                          <Calendar className="w-3.5 h-3.5" />
                          {job.scheduleDate}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    <Link
                      to={`/organization/applicants?jobId=${job.id}`}
                      className="px-3 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>ผู้สมัคร ({jobAppsCount})</span>
                    </Link>

                    <Link
                      to={`/organization/jobs/${job.id}/edit`}
                      className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>แก้ไข</span>
                    </Link>

                    {job.status === 'published' && (
                      <button
                        onClick={() =>
                          setConfirmModal({
                            open: true,
                            jobId: job.id,
                            jobTitle: job.title,
                            targetStatus: 'closed',
                          })
                        }
                        className="px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-xl text-xs font-semibold flex items-center gap-1 transition"
                      >
                        <Power className="w-3.5 h-3.5" />
                        <span>ปิดรับสมัคร</span>
                      </button>
                    )}

                    {(job.status === 'published' || job.status === 'draft') && (
                      <button
                        onClick={() =>
                          setConfirmModal({
                            open: true,
                            jobId: job.id,
                            jobTitle: job.title,
                            targetStatus: 'cancelled',
                          })
                        }
                        className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-800 rounded-xl text-xs font-semibold flex items-center gap-1 transition"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>ยกเลิก</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100 space-y-4">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-700 mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="text-center">
              <h3 className="font-bold text-slate-900 text-base mb-1">
                ยืนยันการ{confirmModal.targetStatus === 'closed' ? 'ปิดรับสมัคร' : 'ยกเลิก'}ประกาศงาน
              </h3>
              <p className="text-xs text-slate-600 mb-2">{confirmModal.jobTitle}</p>
              <p className="text-xs text-slate-500 bg-amber-50 p-3 rounded-xl border border-amber-200">
                {confirmModal.targetStatus === 'closed'
                  ? 'การปิดรับสมัครจะทำให้ประกาศงานนี้ไม่แสดงในหน้ารายการงานสาธารณะ แต่คุณยังคงพิจารณาผู้สมัครที่มีอยู่ได้'
                  : 'การยกเลิกประกาศงานจะเปลี่ยนสถานะเป็นยกเลิกในระบบ'}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl"
              >
                ยกเลิกคำสั่ง
              </button>
              <button
                onClick={handleStatusChange}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-xl shadow-xs"
              >
                ยืนยันดำเนินการ
              </button>
            </div>
          </div>
        </div>
      )}
    </OrganizationLayout>
  );
};
