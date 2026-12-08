import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserCheck, Building2, Home, ShieldCheck, FileText, CheckCircle2, ArrowRight } from 'lucide-react';
import { DEMO_BADGE_TEXT } from '../data/demoData';

export const HowItWorksPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'professional' | 'organization' | 'family'>('professional');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200">
          {DEMO_BADGE_TEXT}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          วิธีการใช้งาน Medimatch
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          ขั้นตอนการใช้งานที่ออกแบบให้โปร่งใส ปลอดภัย และตรงตามบริบทของแต่ละกลุ่มผู้ใช้
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center border-b border-slate-200 pb-1">
        <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 gap-2">
          <button
            onClick={() => setActiveTab('professional')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all focus:outline-none ${
              activeTab === 'professional'
                ? 'bg-white text-teal-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>สำหรับบุคลากรสุขภาพ</span>
          </button>
          <button
            onClick={() => setActiveTab('organization')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all focus:outline-none ${
              activeTab === 'organization'
                ? 'bg-white text-teal-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>สำหรับผู้ว่าจ้างองค์กร</span>
          </button>
          <button
            onClick={() => setActiveTab('family')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all focus:outline-none ${
              activeTab === 'family'
                ? 'bg-white text-teal-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>สำหรับบุคคลทั่วไป/ครอบครัว</span>
          </button>
        </div>
      </div>

      {/* Content Panels */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs space-y-8">
        {activeTab === 'professional' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="space-y-2 border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-bold text-slate-900">ขั้นตอนการใช้งานสำหรับบุคลากรสุขภาพ</h2>
              <p className="text-sm text-slate-600">
                สำหรับนักกิจกรรมบำบัด นักกายภาพบำบัด นักแก้ไขความผิดปกติของการสื่อความหมาย นักเทคนิคการแพทย์ พยาบาลวิชาชีพ และผู้ช่วยพยาบาล
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 font-extrabold flex items-center justify-center shrink-0">
                  1
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">ลงทะเบียนและสร้างโปรไฟล์วิชาชีพ</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    สร้างบัญชีผู้ใช้ ระบุกลุ่มวิชาชีพ และกรอกข้อมูลประวัติการศึกษาและประสบการณ์ทำงาน
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 font-extrabold flex items-center justify-center shrink-0">
                  2
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">อัปโหลดหลักฐานรับรองวิชาชีพ</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    แนบใบอนุญาตประกอบวิชาชีพ ประกาศนียบัตร หรือหลักฐานรับรองวิชาชีพที่ยังไม่หมดอายุ เพื่อเข้าสู่ขั้นตอนตรวจสอบความถูกต้องของข้อมูลและเอกสาร
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 font-extrabold flex items-center justify-center shrink-0">
                  3
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">ค้นหางานและยื่นเสนอความสนใจ</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    ค้นหารายการงานตามสถานที่ อัตราค่าตอบแทน หรือตารางเวลาที่สะดวก ยื่นสนใจสมัครงานหรือรับคำขอว่าจ้างจากผู้ว่าจ้าง
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 font-extrabold flex items-center justify-center shrink-0">
                  4
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">ปฏิบัติงานและรับค่าตอบแทน</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    ปฏิบัติงานตามมาตรฐานวิชาชีพ บันทึกสรุปการให้บริการ และรับค่าตอบแทนตามข้อตกลงอย่างโปร่งใส
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'organization' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="space-y-2 border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-bold text-slate-900">ขั้นตอนการใช้งานสำหรับผู้ว่าจ้างองค์กร</h2>
              <p className="text-sm text-slate-600">
                สำหรับโรงพยาบาล คลินิก ศูนย์ดูแลผู้สูงอายุ และองค์กรสุขภาพ
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 font-extrabold flex items-center justify-center shrink-0">
                  1
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">ลงทะเบียนบัญชีองค์กร</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    ลงทะเบียนในนามโรงพยาบาล คลินิก หรือองค์กร พร้อมกรอกข้อมูลใบอนุญาตจัดตั้งสถานพยาบาล
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 font-extrabold flex items-center justify-center shrink-0">
                  2
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">สร้างรายการ "ประกาศงาน"</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    ระบุตำแหน่งงาน เช่น พยาบาลวิชาชีพประจาเวร นักกายภาพบำบัด พร้อมรายละเอียดผลตอบแทนและคุณสมบัติ
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 font-extrabold flex items-center justify-center shrink-0">
                  3
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">คัดเลือกบุคลากรที่ผ่านการยืนยัน</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    เรียกดูโปรไฟล์บุคลากรสุขภาพที่ผ่านการตรวจสอบเอกสารวิชาชีพแล้ว คัดเลือกผู้สมัครที่เหมาะสมที่สุด
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 font-extrabold flex items-center justify-center shrink-0">
                  4
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">บริหารการว่าจ้างและประเมินผล</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    ยืนยันตารางเวลาทำงาน ชำระค่าตอบแทนผ่านระบบ และให้คะแนนประเมินการปฏิบัติงานเพื่อพัฒนาเครือข่าย
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'family' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="space-y-2 border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-bold text-slate-900">ขั้นตอนการใช้งานสำหรับบุคคลทั่วไป/ครอบครัว</h2>
              <p className="text-sm text-slate-600">
                สำหรับการขอรับบริการดูแลสุขภาพที่บ้าน (Homecare) เพื่อบุคคลในครอบครัว
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 font-extrabold flex items-center justify-center shrink-0">
                  1
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">ระบุ "ความต้องการของผู้รับบริการ"</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    เริ่มต้นจากภาวะสุขภาพและความต้องการของผู้รับบริการ (เช่น เฝ้าไข้ผู้ป่วยติดเตียง ฟื้นฟูผู้ป่วย Stroke ที่บ้าน หรือฝึกพัฒนาการเด็ก) ไม่ต้องสับสนกับการเลือกวิชาชีพ
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 font-extrabold flex items-center justify-center shrink-0">
                  2
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">ระบบคัดสรรกลุ่มวิชาชีพที่ตรงจุด</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    ระบบจะแนะนำกลุ่มวิชาชีพที่เหมาะสม (เช่น ผู้ช่วยพยาบาล PN หรือนักกายภาพบำบัด) พร้อมแสดงอัตราค่าบริการประเมินเบื้องต้น
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 font-extrabold flex items-center justify-center shrink-0">
                  3
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">พิจารณาบุคลากรที่มีหลักฐานรับรอง</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    รับคำตอบรับและโปรไฟล์ผู้ดูแลที่ผ่านการตรวจสอบเอกสารวิชาชีพ เลือกผู้ดูแลที่คุณและครอบครัวไว้วางใจ
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 font-extrabold flex items-center justify-center shrink-0">
                  4
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">รับการดูแลที่บ้านด้วยความอุ่นใจ</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    บุคลากรสุขภาพเดินทางเข้าให้บริการที่บ้านตามเวลานัดหมาย พร้อมสรุปรายงานผลการดูแลให้ครอบครัวทราบ
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">พร้อมทดลองใช้งานในระบบต้นแบบแล้วหรือยัง?</span>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-xs transition-colors"
          >
            <span>สมัครใช้งานเลย</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
