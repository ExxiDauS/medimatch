import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FamilyLayout } from './FamilyLayout';
import { useData } from '../../context/DataContext';
import {
  FileHeart,
  PlusCircle,
  Search,
  MapPin,
  Calendar,
  Users,
  Edit,
  Power,
  XCircle,
  AlertTriangle,
} from 'lucide-react';

export const FamilyRequestsList: React.FC = () => {
  const { serviceRequests, updateServiceRequest, applications } = useData();
  const [activeTab, setActiveTab] = useState<'all' | 'published' | 'draft' | 'fulfilled' | 'cancelled'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [confirmModal, setConfirmModal] = useState<{
    open: boolean;
    reqId: string;
    reqTitle: string;
    targetStatus: 'fulfilled' | 'cancelled';
  } | null>(null);

  const familyRequests = serviceRequests.filter(
    (r) => r.familyUid === 'family-demo-01' || !r.familyUid
  );

  const filteredRequests = familyRequests.filter((req) => {
    const matchesTab = activeTab === 'all' ? true : req.status === activeTab;
    const matchesSearch =
      req.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.needCategoryLabelTh.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.province.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleStatusChange = () => {
    if (!confirmModal) return;
    updateServiceRequest(confirmModal.reqId, { status: confirmModal.targetStatus });
    setConfirmModal(null);
  };

  return (
    <FamilyLayout
      title="คำขอรับบริการดูแลสุขภาพทั้งหมด"
      subtitle="จัดการรายการคำขอความดูแล และติดตามบุคลากรสุขภาพที่เสนอตัว"
      actionButton={
        <Link
          to="/family/requests/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium text-sm transition shadow-sm"
        >
          <PlusCircle className="w-4 h-4" />
          <span>สร้างคำขอรับบริการที่บ้าน</span>
        </Link>
      }
    >
      {/* Search and Tabs */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="ค้นหาตามหัวข้อ, ความต้องการ, หรือจังหวัด..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
            {(['all', 'published', 'draft', 'fulfilled', 'cancelled'] as const).map((tab) => {
              const count =
                tab === 'all'
                  ? familyRequests.length
                  : familyRequests.filter((r) => r.status === tab).length;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    activeTab === tab
                      ? 'bg-white text-emerald-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab === 'all'
                    ? 'ทั้งหมด'
                    : tab === 'published'
                    ? 'กำลังเปิดรับ'
                    : tab === 'draft'
                    ? 'ฉบับร่าง'
                    : tab === 'fulfilled'
                    ? 'ได้รับบุคลากรแล้ว'
                    : 'ยกเลิกแล้ว'}{' '}
                  ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Requests List */}
      {filteredRequests.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
          <FileHeart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800 mb-1">ไม่พบคำขอในหมวดหมู่นี้</h3>
          <p className="text-xs text-slate-500 mb-4">ลองปรับเปลี่ยนตัวกรอง หรือสร้างคำขอรับบริการใหม่</p>
          <Link
            to="/family/requests/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-xl"
          >
            <PlusCircle className="w-4 h-4" />
            <span>สร้างคำขอรับบริการที่บ้าน</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map((req) => {
            const reqAppsCount = applications.filter((a) => a.serviceRequestId === req.id).length;
            return (
              <div
                key={req.id}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-200 transition space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        {req.needCategoryLabelTh}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          req.status === 'published'
                            ? 'bg-emerald-100 text-emerald-800'
                            : req.status === 'draft'
                            ? 'bg-slate-100 text-slate-700'
                            : req.status === 'fulfilled'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {req.status === 'published'
                          ? 'กำลังเปิดรับบุคลากร'
                          : req.status === 'draft'
                          ? 'ฉบับร่าง'
                          : req.status === 'fulfilled'
                          ? 'ได้รับบุคลากรแล้ว'
                          : 'ยกเลิกคำขอ'}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {req.province} ({req.district})
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-base">{req.title}</h3>

                    <div className="text-xs text-slate-600 flex flex-wrap items-center gap-4">
                      <span>
                        งบประมาณประมาณการ:{' '}
                        <strong className="text-emerald-700 font-semibold">{req.estimatedBudget}</strong>
                      </span>
                      <span>
                        ผู้รับบริการ: {req.recipientAgeRange} ({req.recipientGender})
                      </span>
                      {req.requestedDate && (
                        <span className="flex items-center gap-1 text-slate-500">
                          <Calendar className="w-3.5 h-3.5" />
                          เริ่มวันที่: {req.requestedDate}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    <Link
                      to={`/family/requests/${req.id}`}
                      className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>ผู้เสนอตัว ({reqAppsCount})</span>
                    </Link>

                    <Link
                      to={`/family/requests/${req.id}/edit`}
                      className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>แก้ไข</span>
                    </Link>

                    {req.status === 'published' && (
                      <button
                        onClick={() =>
                          setConfirmModal({
                            open: true,
                            reqId: req.id,
                            reqTitle: req.title,
                            targetStatus: 'fulfilled',
                          })
                        }
                        className="px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-800 rounded-xl text-xs font-semibold flex items-center gap-1 transition"
                      >
                        <Power className="w-3.5 h-3.5" />
                        <span>ได้ผู้ดูแลแล้ว</span>
                      </button>
                    )}

                    {(req.status === 'published' || req.status === 'draft') && (
                      <button
                        onClick={() =>
                          setConfirmModal({
                            open: true,
                            reqId: req.id,
                            reqTitle: req.title,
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
                ยืนยันการเปลี่ยนสถานะคำขอรับบริการ
              </h3>
              <p className="text-xs text-slate-600 mb-2">{confirmModal.reqTitle}</p>
              <p className="text-xs text-slate-500 bg-amber-50 p-3 rounded-xl border border-amber-200">
                {confirmModal.targetStatus === 'fulfilled'
                  ? 'เมื่อเปลี่ยนสถานะเป็น "ได้รับบุคลากรแล้ว" ระบบจะปิดการเปิดรับบุคลากรเพิ่มเติมในคำขอนี้'
                  : 'การยกเลิกคำขอจะเปลี่ยนสถานะคำขอเป็นยกเลิกในระบบ'}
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
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-xs"
              >
                ยืนยันดำเนินการ
              </button>
            </div>
          </div>
        </div>
      )}
    </FamilyLayout>
  );
};
