import React from 'react';
import { History, ShieldAlert, AlertTriangle, Lock } from 'lucide-react';
import { DEMO_BADGE_TEXT, DEMO_AUDIT_LOGS } from '../../data/demoData';

export const AdminAuditLogs: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <History className="w-6 h-6 text-amber-400" />
            ประวัติเหตุการณ์ Audit Logs (Option B Constraint)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            การบันทึกประวัติการเปลี่ยนแปลงระดับระบบและความปลอดภัย Security Rule Master Gate
          </p>
        </div>
        <div className="px-3 py-1.5 bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-xs font-medium">
          {DEMO_BADGE_TEXT}
        </div>
      </div>

      {/* Prominent Option B Notice */}
      <div className="p-6 bg-red-950/60 rounded-2xl border border-red-700/80 space-y-3">
        <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
          <Lock className="w-5 h-5 text-red-400" />
          <span>สถานะสถาปัตยกรรม Option B (Security Pillar #7):</span>
        </div>
        <div className="px-3 py-1.5 bg-red-900/80 text-red-200 font-mono text-xs rounded-lg inline-block font-bold">
          NOT IMPLEMENTED — REQUIRES TRUSTED BACKEND
        </div>
        <p className="text-xs text-red-200/90 leading-relaxed">
          ตามเงื่อนไข Security Model และ Firestore Rules (<code className="bg-red-900/90 px-1.5 py-0.5 rounded text-white">match /auditLogs &#123; allow write: if false; &#125;</code>):
          <br />
          Client SDK <strong>ถูกปฏิเสธสิทธิ์การเขียนบันทึก Audit Log โดยเด็ดขาด</strong> เพื่อป้องกันการลบหรือปลอมแปลงประวัติความปลอดภัย การบันทึก Audit Logs จริงต้องกระทำผ่าน Cloud Functions หรือ Server-side Backend เท่านั้น
        </p>
      </div>

      {/* Audit Logs Table Preview */}
      <div className="bg-slate-800/80 rounded-2xl border border-slate-700/80 overflow-hidden space-y-4 p-5">
        <h2 className="text-sm font-bold text-slate-200">ตัวอย่างบันทึกเหตุการณ์ประวัติระบบ (Mock Audit Trail)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-700">
              <tr>
                <th className="px-4 py-3">เวลา (Timestamp)</th>
                <th className="px-4 py-3">ผู้ดำเนินการ (Actor)</th>
                <th className="px-4 py-3">การกระทำ (Action)</th>
                <th className="px-4 py-3">ทรัพยากร (Target Resource)</th>
                <th className="px-4 py-3">สถานะ backend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/60">
              {DEMO_AUDIT_LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-slate-700/40 transition">
                  <td className="px-4 py-3 font-mono text-slate-400">{log.timestamp.replace('T', ' ').replace('Z', '')}</td>
                  <td className="px-4 py-3 font-mono text-slate-200">{log.actorEmail}</td>
                  <td className="px-4 py-3 font-bold text-amber-400">{log.action}</td>
                  <td className="px-4 py-3 font-mono text-slate-400 text-[11px]">{log.targetResource}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 bg-red-950 text-red-400 border border-red-800 rounded font-mono font-bold text-[10px]">
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
