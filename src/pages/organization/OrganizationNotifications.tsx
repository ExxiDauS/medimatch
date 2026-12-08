import React from 'react';
import { OrganizationLayout } from './OrganizationLayout';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { Bell, CheckCircle2, Clock, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const OrganizationNotifications: React.FC = () => {
  const { user } = useAuth();
  const { notifications, markNotificationAsRead } = useData();

  const userNotifs = notifications.filter((n) => n.uid === (user?.uid || 'org-demo-01'));

  return (
    <OrganizationLayout
      title="การแจ้งเตือน"
      subtitle="แจ้งเตือนผู้สมัครใหม่ การตอบรับคำเชิญ และข่าวสารระบบ"
    >
      {userNotifs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
          <Bell className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800 mb-1">ไม่มีรายการแจ้งเตือนใหม่</h3>
          <p className="text-xs text-slate-500">
            ระบบจะแจ้งเตือนเมื่อมีผู้สมัครยื่นใบสมัคร หรือเมื่อมีการตอบรับคำเชิญงาน
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {userNotifs.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-2xl border transition flex items-start justify-between gap-4 ${
                n.read ? 'bg-white border-slate-200' : 'bg-teal-50/60 border-teal-200 font-medium'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-900 text-sm">{n.title}</h4>
                  {!n.read && (
                    <span className="w-2 h-2 rounded-full bg-teal-600 inline-block" />
                  )}
                </div>
                <p className="text-xs text-slate-600">{n.message}</p>
                <p className="text-[10px] text-slate-400">
                  {new Date(n.createdAt).toLocaleString('th-TH')}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!n.read && (
                  <button
                    onClick={() => markNotificationAsRead(n.id)}
                    className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-xl"
                  >
                    ทำเครื่องหมายว่าอ่านแล้ว
                  </button>
                )}
                {n.link && (
                  <Link
                    to={n.link}
                    className="px-3 py-1.5 bg-teal-600 text-white hover:bg-teal-700 text-xs font-semibold rounded-xl flex items-center gap-1"
                  >
                    <span>ไปยังหน้านั้น</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </OrganizationLayout>
  );
};
