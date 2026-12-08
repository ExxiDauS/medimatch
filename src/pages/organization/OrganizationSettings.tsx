import React, { useState } from 'react';
import { OrganizationLayout } from './OrganizationLayout';
import { useAuth } from '../../context/AuthContext';
import { Building2, ShieldCheck, Save, CheckCircle2 } from 'lucide-react';

export const OrganizationSettings: React.FC = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    orgName: user?.orgName || user?.displayName || 'ศูนย์ฟื้นฟูผู้สูงอายุสุขใจ',
    contactPerson: user?.displayName || 'ผู้จัดการศูนย์',
    phone: '02-123-4567',
    email: user?.email || 'admin@sukjai-rehab.com',
    province: 'กรุงเทพมหานคร',
    district: 'จตุจักร',
    address: '99/1 ถนนวิภาวดีรังสิต แขวงลาดยาว เขตจตุจักร กรุงเทพมหานคร',
    taxId: '0105558000123 (จำลอง)',
  });

  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <OrganizationLayout
      title="โปรไฟล์และการตั้งค่าองค์กร"
      subtitle="จัดการข้อมูลสถานพยาบาล รายละเอียดติดต่อ และยืนยันตัวตนองค์กรผู้ว่าจ้าง"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
          <div className="w-16 h-16 bg-teal-50 border border-teal-200 rounded-2xl flex items-center justify-center text-teal-700">
            <Building2 className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
              {formData.orgName}
              <ShieldCheck className="w-5 h-5 text-teal-600" title="ยืนยันองค์กรแล้ว" />
            </h3>
            <p className="text-xs text-slate-500">
              ประเภท: ศูนย์ฟื้นฟูและสถานดูแลผู้สูงอายุ | เลขทะเบียนองค์กร: {formData.taxId}
            </p>
          </div>
        </div>

        {saved && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs font-semibold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>บันทึกข้อมูลองค์กรเรียบร้อยแล้ว (จำลอง)</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">ชื่อองค์กร / สถานพยาบาล</label>
              <input
                type="text"
                value={formData.orgName}
                onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">ชื่อผู้ติดต่อหลัก</label>
              <input
                type="text"
                value={formData.contactPerson}
                onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">เบอร์โทรศัพท์ติดต่อ</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">อีเมลติดต่อ</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-slate-700">ที่อยู่องค์กร</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end pt-4 border-t border-slate-100">
            <button
              type="submit"
              className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold rounded-xl shadow-xs flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>บันทึกข้อมูล</span>
            </button>
          </div>
        </form>
      </div>
    </OrganizationLayout>
  );
};
