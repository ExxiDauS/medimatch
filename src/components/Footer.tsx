import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { ShieldCheck, Heart, AlertCircle } from 'lucide-react';
import { DEMO_BADGE_TEXT } from '../data/demoData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <Logo size="md" className="text-white" />
            <p className="text-sm text-slate-400 leading-relaxed">
              แพลตฟอร์มเชื่อมผู้ว่าจ้างกับบุคลากรสุขภาพในประเทศไทย สร้างโอกาสงาน ตรวจสอบเอกสารวิชาชีพ และสนับสนุนการดูแลสุขภาพที่มีคุณภาพ
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-950/80 border border-teal-800/60 text-xs text-teal-300 font-medium">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>{DEMO_BADGE_TEXT}</span>
            </div>
          </div>

          {/* Nav Links Col 1 */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              สำหรับผู้ใช้งาน
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/jobs" className="hover:text-teal-400 transition-colors">
                  ค้นหางานบุคลากรสุขภาพ
                </Link>
              </li>
              <li>
                <Link to="/professionals" className="hover:text-teal-400 transition-colors">
                  ค้นหาบุคลากรสุขภาพ
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-teal-400 transition-colors">
                  ขั้นตอนและวิธีการใช้งาน
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-teal-400 transition-colors">
                  สมัครสมาชิก / เลือกประเภทบัญชี
                </Link>
              </li>
            </ul>
          </div>

          {/* Nav Links Col 2 */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              เกี่ยวกับระบบ & นโยบาย
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/terms" className="hover:text-teal-400 transition-colors">
                  ข้อกำหนดการใช้งาน (Terms of Service)
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-teal-400 transition-colors">
                  นโยบายความเป็นส่วนตัว (Privacy Policy)
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-teal-400 transition-colors">
                  ติดต่อทีมงาน Medimatch
                </Link>
              </li>
            </ul>
          </div>

          {/* Notice Col */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              ข้อตกลงต้นแบบสาธิต
            </h3>
            <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-300 space-y-2">
              <div className="flex items-start gap-2 text-amber-400 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>ข้อจำกัดด้านเทคโนโลยี</span>
              </div>
              <p className="leading-normal text-slate-400">
                ระบบนี้เป็น Clickable Prototype ภายใต้แผน Spark ไม่เปิด Billing เพื่อการสาธิตการใช้งาน (Demonstration Prototype) ข้อมูลทั้งหมดในระบบเป็นข้อมูลตัวอย่าง
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Medimatch Thailand. สงวนลิขสิทธิ์ทั้งหมด (ต้นแบบระบบเพื่อการสาธิต)</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>มุ่งมั่นยกระดับมาตรฐานการเชื่อมโยงบุคลากรสุขภาพในประเทศไทย</span>
            <Heart className="w-3.5 h-3.5 text-teal-500 fill-teal-500" />
          </div>
        </div>
      </div>
    </footer>
  );
};
