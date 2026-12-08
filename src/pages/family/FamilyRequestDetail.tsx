import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FamilyLayout } from './FamilyLayout';
import { useData, getApplicationStatusLabel } from '../../context/DataContext';
import { Application, ApplicationStatus } from '../../types';
import { DEMO_PROFESSIONALS } from '../../data/demoData';
import {
  FileHeart,
  Users,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  MapPin,
  Calendar,
  Eye,
  X,
  Lock,
  ArrowLeft,
  AlertCircle,
  Clock,
} from 'lucide-react';

export const FamilyRequestDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { serviceRequests, applications, updateApplicationStatus } = useData();

  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const request = serviceRequests.find((r) => r.id === id);
  const reqApplications = applications.filter((a) => a.serviceRequestId === id);

  if (!request) {
    return (
      <FamilyLayout title="ไม่พบคำขอรับบริการ">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
          <p className="text-slate-600 text-sm mb-4">ไม่พบคำขอรับบริการที่ต้องการ</p>
          <Link
            to="/family/requests"
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-xl"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>กลับไปยังรายการคำขอ</span>
          </Link>
        </div>
      </FamilyLayout>
    );
  }

  const handleStatusTransition = (appId: string, newStatus: ApplicationStatus) => {
    setActionError(null);
    const success = updateApplicationStatus(appId, newStatus);
    if (!success) {
      setActionError('ไม่สามารถเปลี่ยนสถานะตามขั้นตอนได้');
    } else if (selectedApp && selectedApp.id === appId) {
      setSelectedApp({ ...selectedApp, status: newStatus });
    }
  };

  const candidateDetail = selectedApp
    ? DEMO_PROFESSIONALS.find(
        (p) => p.displayName === selectedApp.applicantName || p.id === selectedApp.applicantUid
      ) || DEMO_PROFESSIONALS[0]
    : null;

  return (
    <FamilyLayout
      title={`คำขอ: ${request.title}`}
      subtitle="ตรวจสอบรายละเอียดคำขอและบุคลากรสุขภาพที่เสนอตัวดูแล"
      actionButton={
        <Link
          to="/family/requests"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับ</span>
        </Link>
      }
    >
      {/* Request Summary Box */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8 space-y-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
            {request.needCategoryLabelTh}
          </span>
          <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {request.coarseAddress || `${request.district} ${request.province}`}
          </span>
        </div>

        <h2 className="text-lg font-bold text-slate-900">{request.title}</h2>
        <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
          {request.careNeedsDescription}
        </p>

        <div className="text-xs text-slate-600 flex flex-wrap gap-4 pt-2">
          <span>
            ผู้รับบริการ: <strong className="text-slate-900">{request.recipientAgeRange} ({request.recipientGender})</strong>
          </span>
          <span>
            งบประมาณประมาณการ: <strong className="text-emerald-700">{request.estimatedBudget}</strong>
          </span>
          {request.requestedDate && (
            <span>
              วันที่เริ่ม: <strong className="text-slate-900">{request.requestedDate}</strong>
            </span>
          )}
        </div>
      </div>

      {actionError && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-2xl text-xs font-semibold text-rose-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{actionError}</span>
        </div>
      )}

      {/* Interested Professionals Stream */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Users className="w-5 h-5 text-emerald-600" />
          <span>บุคลากรสุขภาพที่สนใจเสนอตัวดูแล ({reqApplications.length} คน)</span>
        </h3>

        {reqApplications.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
            <Clock className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-medium text-slate-700">กำลังรอการเสนอตัวจากบุคลากรสุขภาพ</p>
            <p className="text-[11px] text-slate-500 mt-1">
              ระบบจะแจ้งเตือนเมื่อมีบุคลากรสุขภาพยื่นความจำนงรับดูแลญาติของคุณ
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {reqApplications.map((app) => (
              <div
                key={app.id}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-200 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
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
                          : app.status === 'rejected'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {getApplicationStatusLabel(app.status)}
                    </span>
                  </div>

                  {app.coverNote && (
                    <p className="text-xs text-slate-600 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      "{app.coverNote}"
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <button
                    onClick={() => setSelectedApp(app)}
                    className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>ดูประวัติบุคลากร</span>
                  </button>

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
                        พูดคุย/นัดหมาย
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
                        ยืนยันเลือกรับบริการ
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
            ))}
          </div>
        )}
      </div>

      {/* Candidate Profile Modal */}
      {selectedApp && candidateDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl border border-slate-100 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-600" />
                <h3 className="font-bold text-slate-900 text-base">ประวัติบุคลากรสุขภาพ</h3>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-emerald-900 text-sm flex items-center gap-1.5">
                    {selectedApp.applicantName}
                    <span className="text-xs bg-emerald-200/80 text-emerald-900 font-bold px-2 py-0.5 rounded-full">
                      ผ่านการตรวจสอบหลักฐานวิชาชีพแล้ว
                    </span>
                  </h4>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    {candidateDetail.professionTitleTh} | ประสบการณ์ {candidateDetail.yearsOfExperience} ปี
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider">ประวัติและทักษะการดูแล</h5>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                  {candidateDetail.bio}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {candidateDetail.skills.map((s, idx) => (
                    <span key={idx} className="px-2.5 py-0.5 bg-slate-100 text-slate-700 text-xs font-medium rounded-lg">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end pt-4 border-t border-slate-100">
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
    </FamilyLayout>
  );
};
