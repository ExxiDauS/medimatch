import React, { useState } from 'react';
import { FileCheck2, CheckCircle2, AlertCircle, Clock, Info } from 'lucide-react';
import { DEMO_BADGE_TEXT, DEMO_DOCUMENT_METADATA } from '../../data/demoData';
import { VerificationStatus } from '../../types';

export const AdminVerifications: React.FC = () => {
  const [docs, setDocs] = useState(DEMO_DOCUMENT_METADATA);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const updateStatus = (id: string, newStatus: VerificationStatus, note: string) => {
    setDocs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: newStatus, reviewNotes: note } : d))
    );
    setToastMsg(`ปรับอัปเดตสถานะเอกสาร Metadata เป็น "${newStatus}" เรียบร้อยแล้ว`);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const filteredDocs = docs.filter((d) => filterStatus === 'all' || d.status === filterStatus);

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="p-4 bg-emerald-950 border border-emerald-500/50 text-emerald-200 rounded-xl text-xs font-semibold flex items-center justify-between">
          <span>{toastMsg}</span>
          <span className="text-emerald-400">{DEMO_BADGE_TEXT}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <FileCheck2 className="w-6 h-6 text-amber-400" />
            คิวตรวจสอบรายการเอกสารวิชาชีพ (Document Metadata Verification Queue)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            การเปลี่ยนสถานะ verificationStatus (approved, changes_requested, expired, pending, not_submitted)
          </p>
        </div>
        <div className="px-3 py-1.5 bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-xs font-medium">
          {DEMO_BADGE_TEXT}
        </div>
      </div>

      <div className="p-4 bg-amber-950/40 rounded-2xl border border-amber-800/50 text-xs text-amber-200 flex items-start gap-2">
        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>ขอบเขต Option B:</strong> ในสภาพแวดล้อมระบบนี้ ระบบจัดการเฉพาะ Metadata ของเอกสาร (ชื่อไฟล์, ขนาดไฟล์, ประเภทไฟล์, วันที่ยื่น) โดย ไม่เก็บไฟล์เอกสารจริงใน Firebase Storage และใช้การยืนยันสถานะแบบทดสอบสาธิต
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'pending', 'approved', 'changes_requested', 'expired'].map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
              filterStatus === st
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/80'
            }`}
          >
            {st === 'all'
              ? 'ทั้งหมด'
              : st === 'pending'
              ? 'รอดำเนินการ'
              : st === 'approved'
              ? 'อนุมัติแล้ว'
              : st === 'changes_requested'
              ? 'ขอแก้ไข'
              : 'หมดอายุ'}
          </button>
        ))}
      </div>

      {/* Verification Items List */}
      <div className="space-y-4">
        {filteredDocs.map((doc) => (
          <div key={doc.id} className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700/80 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/60 pb-3">
              <div>
                <span className="font-bold text-white text-sm mr-2">{doc.userDisplayName}</span>
                <span className="text-xs text-slate-400 font-mono">({doc.userUid})</span>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  doc.status === 'approved'
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    : doc.status === 'pending'
                    ? 'bg-amber-950 text-amber-400 border border-amber-800'
                    : doc.status === 'changes_requested'
                    ? 'bg-sky-950 text-sky-400 border border-sky-800'
                    : 'bg-red-950 text-red-400 border border-red-800'
                }`}
              >
                {doc.status === 'approved'
                  ? 'อนุมัติแล้ว'
                  : doc.status === 'pending'
                  ? 'รอการตรวจสอบ'
                  : doc.status === 'changes_requested'
                  ? 'ขอให้แก้ไขข้อมูล'
                  : 'หมดอายุ'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold">ประเภทเอกสาร</span>
                <span className="font-medium">{doc.documentType}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold">ข้อมูลไฟล์ Metadata</span>
                <span className="font-mono text-slate-300">{doc.fileName} ({doc.fileSize})</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold">ยื่นเมื่อ</span>
                <span className="text-slate-300">{doc.uploadedAt.replace('T', ' ').replace('Z', '')}</span>
              </div>
            </div>

            <p className="text-xs text-amber-300/90 italic bg-slate-900/60 p-3 rounded-xl border border-slate-700/40">
              หมายเหตุการรีวิว: {doc.reviewNotes || 'ไม่มีบันทึกเพิ่มเติม'}
            </p>

            {/* Change Status Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-700/60">
              <span className="text-xs font-semibold text-slate-400 mr-2">ปรับสถานะ:</span>
              <button
                onClick={() => updateStatus(doc.id, 'approved', 'อนุมัติสถานะตรวจสอบข้อมูลและเอกสารสาธิตแล้ว')}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition"
              >
                อนุมัติ (approved)
              </button>
              <button
                onClick={() => updateStatus(doc.id, 'changes_requested', 'ขอให้ส่งข้อมูลเพิ่มเติมอีกครั้ง')}
                className="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-semibold transition"
              >
                ขอแก้ไข (changes_requested)
              </button>
              <button
                onClick={() => updateStatus(doc.id, 'expired', 'เอกสารรับรองหมดอายุแล้ว')}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold transition"
              >
                หมดอายุ (expired)
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
