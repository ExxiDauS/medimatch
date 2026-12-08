import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { OrganizationLayout } from './OrganizationLayout';
import { useData, getApplicationStatusLabel } from '../../context/DataContext';
import { Application, ApplicationStatus } from '../../types';
import { DEMO_PROFESSIONALS, DEMO_BADGE_TEXT } from '../../data/demoData';
import {
  Users,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
  Filter,
  Search,
  MessageSquare,
  FileText,
  UserCheck,
  X,
  AlertCircle,
  Briefcase,
  ChevronRight,
  Eye,
  Lock,
} from 'lucide-react';

export const OrganizationApplicants: React.FC = () => {
  const [searchParams] = useSearchParams();
  const selectedJobId = searchParams.get('jobId');

  const { jobs, applications, updateApplicationStatus } = useData();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected candidate drawer state
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const orgJobs = jobs.filter((j) => j.organizationUid === 'org-demo-01' || !j.organizationUid);
  const orgApplications = applications.filter(
    (a) => a.organizationUid === 'org-demo-01' || orgJobs.some((j) => j.id === a.jobId)
  );

  const filteredApps = orgApplications.filter((app) => {
    const matchesJob = selectedJobId ? app.jobId === selectedJobId : true;
    const matchesStatus = statusFilter === 'all' ? true : app.status === statusFilter;
    const matchesSearch =
      app.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.professionTitleTh.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesJob && matchesStatus && matchesSearch;
  });

  const handleStatusTransition = (appId: string, newStatus: ApplicationStatus) => {
    setActionError(null);
    const success = updateApplicationStatus(appId, newStatus);
    if (!success) {
      setActionError('ไม่สามารถเปลี่ยนสถานะตามกฎ Transition Matrix ได้');
    } else if (selectedApp && selectedApp.id === appId) {
      setSelectedApp({ ...selectedApp, status: newStatus });
    }
  };

  // Find candidate detail profile (from DEMO_PROFESSIONALS)
  const candidateDetail = selectedApp
    ? DEMO_PROFESSIONALS.find(
        (p) => p.displayName === selectedApp.applicantName || p.id === selectedApp.applicantUid
      ) || DEMO_PROFESSIONALS[0]
    : null;

  const currentJob = selectedJobId ? orgJobs.find((j) => j.id === selectedJobId) : null;

  return (
    <OrganizationLayout
      title="จัดการผู้สมัครงาน"
      subtitle="ตรวจสอบประวัติ ทักษะ และปรับสถานะผู้สมัครตามขั้นตอนการคัดเลือก"
    >
      {/* Search & Filter Header */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 space-y-4">
        {currentJob && (
          <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl flex items-center justify-between text-xs text-teal-900 mb-2">
            <div>
              กรองเฉพาะงาน: <strong>{currentJob.title}</strong>
            </div>
            <Link to="/organization/applicants" className="font-bold underline hover:text-teal-950">
              ล้างตัวกรองงาน
            </Link>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="ค้นชื่อผู้สมัคร หรือวิชาชีพ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
            {['all', 'submitted', 'reviewing', 'interview', 'accepted', 'rejected'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  statusFilter === st ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {st === 'all' ? 'ทั้งหมด' : getApplicationStatusLabel(st as any)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {actionError && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-2xl text-xs font-semibold text-rose-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{actionError}</span>
        </div>
      )}

      {/* Applicants List */}
      {filteredApps.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
          <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800 mb-1">ไม่พบผู้สมัครงานในหมวดหมู่นี้</h3>
          <p className="text-xs text-slate-500">
            {selectedJobId ? 'ยังไม่มีผู้สมัครในประกาศงานที่เลือก' : 'ไม่มีรายการผู้สมัครที่ตรงตามเงื่อนไข'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredApps.map((app) => {
            const jobInfo = orgJobs.find((j) => j.id === app.jobId);
            return (
              <div
                key={app.id}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-teal-200 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-900 text-base flex items-center gap-1.5">
                      {app.applicantName}
                      <ShieldCheck className="w-4 h-4 text-teal-600" title="ผ่านการยืนยันหลักฐานรับรองวิชาชีพแล้ว" />
                    </span>

                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800">
                      {app.professionTitleTh}
                    </span>

                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        app.status === 'accepted'
                          ? 'bg-emerald-100 text-emerald-800'
                          : app.status === 'interview'
                          ? 'bg-purple-100 text-purple-800'
                          : app.status === 'reviewing'
                          ? 'bg-blue-100 text-blue-800'
                          : app.status === 'rejected'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {getApplicationStatusLabel(app.status)}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600">
                    ตำแหน่งงานที่สมัคร: <strong className="text-slate-900">{jobInfo?.title || 'ประกาศงานขององค์กร'}</strong>
                  </p>

                  {app.coverNote && (
                    <p className="text-xs text-slate-500 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      "{app.coverNote}"
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <button
                    onClick={() => setSelectedApp(app)}
                    className="px-3.5 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>ดูประวัติและหลักฐาน</span>
                  </button>

                  {/* Transition Matrix Buttons */}
                  {app.status === 'submitted' && (
                    <>
                      <button
                        onClick={() => handleStatusTransition(app.id, 'reviewing')}
                        className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition"
                      >
                        รับเรื่องพิจารณา
                      </button>
                      <button
                        onClick={() => handleStatusTransition(app.id, 'rejected')}
                        className="px-3 py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-xl text-xs font-semibold transition"
                      >
                        ไม่ผ่าน
                      </button>
                    </>
                  )}

                  {app.status === 'reviewing' && (
                    <>
                      <button
                        onClick={() => handleStatusTransition(app.id, 'interview')}
                        className="px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold transition"
                      >
                        นัดสัมภาษณ์
                      </button>
                      <button
                        onClick={() => handleStatusTransition(app.id, 'rejected')}
                        className="px-3 py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-xl text-xs font-semibold transition"
                      >
                        ไม่ผ่าน
                      </button>
                    </>
                  )}

                  {app.status === 'interview' && (
                    <>
                      <button
                        onClick={() => handleStatusTransition(app.id, 'accepted')}
                        className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition"
                      >
                        อนุมัติรับเข้าทำงาน
                      </button>
                      <button
                        onClick={() => handleStatusTransition(app.id, 'rejected')}
                        className="px-3 py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-xl text-xs font-semibold transition"
                      >
                        ไม่ผ่าน
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Candidate Profile Drawer Modal */}
      {selectedApp && candidateDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl border border-slate-100 space-y-6 my-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-600" />
                <h3 className="font-bold text-slate-900 text-base">สรุปข้อมูลผู้สมัครงาน</h3>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl flex items-start gap-3">
                <UserCheck className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-teal-900 text-sm flex items-center gap-1.5">
                    {selectedApp.applicantName}
                    <span className="text-xs bg-teal-200/80 text-teal-900 font-bold px-2 py-0.5 rounded-full">
                      ยืนยันเอกสารวิชาชีพแล้ว
                    </span>
                  </h4>
                  <p className="text-xs text-teal-800 mt-0.5">{candidateDetail.professionTitleTh} | ประสบการณ์ {candidateDetail.yearsOfExperience} ปี</p>
                </div>
              </div>

              {/* Bio & Skills */}
              <div className="space-y-2">
                <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider">ประวัติการทำงานและทักษะ</h5>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                  {candidateDetail.bio}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {candidateDetail.skills.map((skill, idx) => (
                    <span key={idx} className="px-2.5 py-0.5 bg-slate-100 text-slate-700 text-xs font-medium rounded-lg">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verified Credentials Status */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>การตรวจสอบความถูกต้องของข้อมูลและเอกสาร</span>
                </div>
                <p className="text-[11px] text-slate-600">
                  สมาคมวิชาชีพและทีมงาน Medimatch ตรวจสอบหลักฐานรับรองวิชาชีพแล้ว สถานะ: สมบูรณ์
                </p>
              </div>

              {/* Privacy Notice Disclaimer */}
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 flex items-start gap-2">
                <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  <strong>มาตรการความเป็นส่วนตัว:</strong>{' '}
                  เพื่อคุ้มครองข้อมูลส่วนบุคคลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)
                  และข้อกำหนดระบบ ผู้ว่าจ้างไม่สามารถดูไฟล์ภาพบัตรประชาชน บัญชีธนาคาร หรือไฟล์เอกสารต้นฉบับได้โดยตรง
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </OrganizationLayout>
  );
};
