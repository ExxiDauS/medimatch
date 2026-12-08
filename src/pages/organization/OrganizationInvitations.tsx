import React from 'react';
import { OrganizationLayout } from './OrganizationLayout';
import { useData, getInvitationStatusLabel } from '../../context/DataContext';
import { Send, Clock, CheckCircle2, XCircle, Ban, AlertCircle } from 'lucide-react';

export const OrganizationInvitations: React.FC = () => {
  const { invitations, updateInvitationStatus } = useData();

  const orgInvitations = invitations.filter(
    (i) => i.senderUid === 'org-demo-01' || i.senderType === 'organization'
  );

  return (
    <OrganizationLayout
      title="ติดตามคำเชิญงาน"
      subtitle="ตรวจสอบสถานะคำเชิญที่ส่งไปยังบุคลากรสุขภาพ (รอตอบรับ ตอบรับ หรือปฏิเสธ)"
    >
      {orgInvitations.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
          <Send className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800 mb-1">ยังไม่มีคำเชิญงานที่ส่ง</h3>
          <p className="text-xs text-slate-500">
            คุณสามารถค้นหาบุคลากรและส่งคำเชิญร่วมงานได้ในเมนู "ค้นหาบุคลากร"
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orgInvitations.map((inv) => (
            <div
              key={inv.id}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-teal-200 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-slate-900 text-sm">{inv.title}</span>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      inv.status === 'accepted'
                        ? 'bg-emerald-100 text-emerald-800'
                        : inv.status === 'declined'
                        ? 'bg-rose-100 text-rose-800'
                        : inv.status === 'cancelled'
                        ? 'bg-slate-100 text-slate-700'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {getInvitationStatusLabel(inv.status)}
                  </span>
                </div>

                <p className="text-xs text-slate-600">
                  ผู้รับคำเชิญ: <strong className="text-slate-900">{inv.recipientName}</strong>
                </p>

                {inv.message && (
                  <p className="text-xs text-slate-500 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    "{inv.message}"
                  </p>
                )}
              </div>

              {inv.status === 'pending' && (
                <button
                  onClick={() => updateInvitationStatus(inv.id, 'cancelled')}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition shrink-0"
                >
                  <Ban className="w-3.5 h-3.5 text-slate-500" />
                  <span>ยกเลิกคำเชิญ</span>
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </OrganizationLayout>
  );
};
