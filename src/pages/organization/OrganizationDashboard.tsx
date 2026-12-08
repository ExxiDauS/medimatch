import React from 'react';
import { Link } from 'react-router-dom';
import { OrganizationLayout } from './OrganizationLayout';
import { useData, getApplicationStatusLabel } from '../../context/DataContext';
import { DEMO_BADGE_TEXT } from '../../data/demoData';
import {
  Briefcase,
  Users,
  Clock,
  Send,
  PlusCircle,
  ChevronRight,
  ShieldCheck,
  Building2,
  Calendar,
  MapPin,
  Eye,
  CheckCircle2,
  AlertCircle,
  UserCheck,
} from 'lucide-react';

export const OrganizationDashboard: React.FC = () => {
  const { jobs, applications, invitations } = useData();

  // Filter organization jobs (or demo org jobs)
  const orgJobs = jobs.filter((j) => j.organizationUid === 'org-demo-01' || !j.organizationUid);
  const activeJobs = orgJobs.filter((j) => j.status === 'published' || j.status === 'open');
  const orgApplications = applications.filter(
    (a) => a.organizationUid === 'org-demo-01' || orgJobs.some((j) => j.id === a.jobId)
  );
  const pendingApplicants = orgApplications.filter((a) => a.status === 'submitted' || a.status === 'reviewing');
  const acceptedApplicants = orgApplications.filter((a) => a.status === 'accepted');
  const sentInvitations = invitations.filter((i) => i.senderUid === 'org-demo-01' || i.senderType === 'organization');

  return (
    <OrganizationLayout
      title="ภาพรวมผู้ว่าจ้างองค์กร"
      subtitle="จัดการประกาศงาน ติดตามผู้สมัคร และสรรหาบุคลากรสุขภาพที่ผ่านการยืนยันเอกสารวิชาชีพ"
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
      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              งานที่กำลังเปิดรับ
            </p>
            <h3 className="text-2xl font-bold text-slate-900">{activeJobs.length}</h3>
            <span className="inline-block text-[11px] font-medium text-teal-700 bg-teal-50 px-2 py-0.5 rounded mt-2">
              จากทั้งหมด {orgJobs.length} รายการ
            </span>
          </div>
          <div className="w-12 h-12 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center">
            <Briefcase className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              ผู้สมัครรอการพิจารณา
            </p>
            <h3 className="text-2xl font-bold text-slate-900">{pendingApplicants.length}</h3>
            <span className="inline-block text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded mt-2">
              ผู้สมัครทั้งหมด {orgApplications.length} คน
            </span>
          </div>
          <div className="w-12 h-12 bg-amber-50 text-amber-700 rounded-xl flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              บุคลากรที่อนุมัติรับเข้าทำงาน
            </p>
            <h3 className="text-2xl font-bold text-slate-900">{acceptedApplicants.length}</h3>
            <span className="inline-block text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded mt-2">
              พร้อมปฏิบัติงานตามเวร
            </span>
          </div>
          <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              คำเชิญงานที่ส่งแล้ว
            </p>
            <h3 className="text-2xl font-bold text-slate-900">{sentInvitations.length}</h3>
            <span className="inline-block text-[11px] font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded mt-2">
              รอตอบรับ {sentInvitations.filter((i) => i.status === 'pending').length} รายการ
            </span>
          </div>
          <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center">
            <Send className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Active Jobs + Recent Applicants */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Left Column: Active Jobs (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">ประกาศงานที่เปิดรับอยู่</h2>
                <p className="text-xs text-slate-500">ประกาศงานล่าสุดขององค์กรของคุณ</p>
              </div>
              <Link
                to="/organization/jobs"
                className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1"
              >
                <span>ดูทั้งหมด</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {activeJobs.length === 0 ? (
              <div className="text-center py-8">
                <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-sm font-medium text-slate-700">ยังไม่มีประกาศงานที่กำลังเปิดรับ</p>
                <p className="text-xs text-slate-500 mb-4">สร้างประกาศงานแรกเพื่อเริ่มรับสมัครบุคลากรสุขภาพ</p>
                <Link
                  to="/organization/jobs/new"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white text-xs font-semibold rounded-lg"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>ประกาศงานใหม่</span>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {activeJobs.slice(0, 4).map((job) => {
                  const jobAppsCount = orgApplications.filter((a) => a.jobId === job.id).length;
                  return (
                    <div
                      key={job.id}
                      className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:border-teal-200 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-teal-100 text-teal-800">
                            {job.professionTitleTh}
                          </span>
                          <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {job.location.province}
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-sm">{job.title}</h3>
                        <p className="text-xs text-slate-600">
                          ค่าตอบแทน: <strong className="text-teal-700">{job.compensation.rate} {job.compensation.period}</strong> | รับ {job.staffCount || 1} อัตรา
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          to={`/organization/applicants?jobId=${job.id}`}
                          className="px-3 py-1.5 bg-white border border-slate-200 hover:border-teal-300 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
                        >
                          <Users className="w-3.5 h-3.5 text-teal-600" />
                          <span>ผู้สมัคร ({jobAppsCount})</span>
                        </Link>
                        <Link
                          to={`/organization/jobs/${job.id}/edit`}
                          className="px-3 py-1.5 bg-teal-50 text-teal-800 hover:bg-teal-100 rounded-lg text-xs font-semibold transition"
                        >
                          แก้ไข
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Recent Applicants stream (1 col) */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <h2 className="text-base font-bold text-slate-900">ผู้สมัครล่าสุด</h2>
              <Link
                to="/organization/applicants"
                className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1"
              >
                <span>ดูทั้งหมด</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {orgApplications.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">ยังไม่มีผู้สมัครยื่นสมัครในขณะนี้</p>
            ) : (
              <div className="space-y-3">
                {orgApplications.slice(0, 5).map((app) => (
                  <div
                    key={app.id}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900 flex items-center gap-1">
                        <span>{app.applicantName}</span>
                        <ShieldCheck className="w-3.5 h-3.5 text-teal-600" title="ผ่านการยืนยันหลักฐานรับรองวิชาชีพแล้ว" />
                      </div>
                      <p className="text-slate-500 text-[11px] mt-0.5">{app.professionTitleTh}</p>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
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
                ))}
              </div>
            )}
          </div>

          {/* Quick Notice Card */}
          <div className="bg-teal-900 text-white rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-teal-300 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>การคุ้มครองความเป็นส่วนตัว</span>
            </div>
            <p className="text-xs text-teal-100 leading-relaxed">
              ตามนโยบายรักษาความปลอดภัยของระบบ Medimatch
              นายจ้างองค์กรสามารถดูประวัติ ทักษะ และหลักฐานการยืนยันวิชาชีพของผู้สมัครได้
              แต่ไม่สามารถเข้าถึงบัตรประชาชน ตัวจริงไฟล์ หรือบัญชีธนาคารได้
            </p>
          </div>
        </div>
      </div>
    </OrganizationLayout>
  );
};
