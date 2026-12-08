import React from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Users,
  ShieldCheck,
  Building2,
  Home,
  CheckCircle2,
  ArrowRight,
  Clock,
  Award,
  Bell,
  FileCheck,
  BarChart3,
  Sparkles,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';
import { PHASE_1_PROFESSIONS, DEMO_BADGE_TEXT } from '../data/demoData';

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* Prototype Banner */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 py-2.5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-amber-900">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>{DEMO_BADGE_TEXT} — แพลตฟอร์มต้นแบบเพื่อสาธิตการเชื่อมโยงงานบุคลากรสุขภาพในประเทศไทย</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 text-xs sm:text-sm font-semibold">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>ระบบตรวจสอบความถูกต้องของข้อมูลและเอกสารวิชาชีพ</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              เชื่อมโยงโอกาสงานและบุคลากรสุขภาพ{' '}
              <span className="text-teal-600 block sm:inline">อย่างมืออาชีพ ปลอดภัย และตรงจุด</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Medimatch เป็นตลาดงานและพื้นที่เชื่อมโยงระหว่างบุคลากรสุขภาพ สถานพยาบาล องค์กรชั้นนำ และครอบครัวที่ต้องการการดูแลสุขภาพที่บ้าน ด้วยมาตรฐานการตรวจสอบหลักฐานรับรองวิชาชีพที่โปร่งใส
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                to="/jobs"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-base shadow-md hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
              >
                <Search className="w-5 h-5" />
                <span>ค้นหางาน</span>
              </Link>
              <Link
                to="/professionals"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-base shadow-sm hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-slate-700 focus:ring-offset-2"
              >
                <Users className="w-5 h-5" />
                <span>ค้นหาบุคลากร</span>
              </Link>
              <Link
                to="/how-it-works"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-base transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                <span>วิธีใช้งาน</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Quick Badges */}
            <div className="pt-4 grid grid-cols-3 gap-3 border-t border-slate-200 text-slate-600 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>ตรวจสอบเอกสาร</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>6 วิชาชีพ Phase 1</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>ไม่มีข้อผูกมัดระยะยาว</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-teal-900 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-teal-800/40">
              <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-teal-500/20 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                    {DEMO_BADGE_TEXT}
                  </span>
                  <span className="text-xs text-slate-400">ประเทศไทย</span>
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="text-xl font-bold text-white">
                    ยกระดับมาตรฐานการเชื่อมโยงกำลังคนด้านสุขภาพ
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    เพิ่มความสะดวกรวดเร็วในการค้นหากำลังคนสำหรับโรงพยาบาล คลินิก ศูนย์ดูแลผู้สูงอายุ และครอบครัวผู้ต้องการโฮมแคร์
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-sm">
                        พวิ
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">พยาบาลวิชาชีพ & ผู้ช่วยพยาบาล</p>
                        <p className="text-[11px] text-slate-300">ดูแลเฝ้าไข้ ผู้สูงอายุ และเวรโรงพยาบาล</p>
                      </div>
                    </div>
                    <span className="text-[10px] bg-teal-400/20 text-teal-300 px-2 py-0.5 rounded-full font-medium">ยืนยันเอกสาร</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-sm">
                        กภ
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">นักกายภาพบำบัด & นักกิจกรรมบำบัด</p>
                        <p className="text-[11px] text-slate-300">ฟื้นฟูผู้ป่วย Stroke & พัฒนาการเด็ก</p>
                      </div>
                    </div>
                    <span className="text-[10px] bg-teal-400/20 text-teal-300 px-2 py-0.5 rounded-full font-medium">ยืนยันเอกสาร</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Medimatch Solves */}
      <section className="bg-slate-50 py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              ปัญหาที่ Medimatch เข้ามาช่วยแก้ไข
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              ก้าวข้ามอุปสรรคแบบเดิมๆ ในการค้นหากำลังคนและโอกาสงานด้านสุขภาพในประเทศไทย
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-200/80 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">สำหรับบุคลากรสุขภาพ</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                ข้อจำกัดในการเข้าถึงงานพาร์ทไทม์หรืองานอิสระที่เหมาะสมกับเวลา รวมถึงความยุ่งยากในการยื่นเอกสารยืนยันตนซ้ำซ้อน Medimatch รวบรวมงานตารางยืดหยุ่นไว้ในที่เดียว
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-200/80 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">สำหรับผู้ว่าจ้างองค์กร</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                ภาวะขาดแคลนกำลังคนชั่วคราว ความยุ่งยากในการคัดกรองและตรวจสอบใบอนุญาตหรือหลักฐานรับรองวิชาชีพMedimatch ช่วยให้ประกาศงานและพบผู้สมัครที่ผ่านการตรวจสอบได้อย่างรวดเร็ว
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-200/80 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                <Home className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">สำหรับครอบครัว</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                ความกังวลใจเรื่องมาตรฐาน ความปลอดภัย และความเชี่ยวชาญของบุคลากรที่เข้ามาดูแลคนในบ้าน Medimatch ช่วยให้ครอบครัวส่งความต้องการบริการและจับคู่ผู้ดูแลที่มีหลักฐานรับรองตรงจุด
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Phase 1 Professions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold text-teal-700 uppercase tracking-wider bg-teal-100 px-3 py-1 rounded-full">
              Phase 1
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              กลุ่มวิชาชีพสุขภาพในระยะเปิดตัว
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              ครอบคลุม 6 วิชาชีพสำคัญที่เน้นการตรวจสอบใบอนุญาตหรือหลักฐานรับรองวิชาชีพเพื่อความปลอดภัยของผู้รับบริการ
            </p>
          </div>
          <Link
            to="/professionals"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800 underline underline-offset-4"
          >
            <span>ดูบุคลากรทั้งหมด</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PHASE_1_PROFESSIONS.map((prof) => (
            <div
              key={prof.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-teal-400 hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{prof.titleTh}</h3>
                    <p className="text-xs text-slate-500 font-medium">{prof.titleEn}</p>
                  </div>
                  <Award className="w-5 h-5 text-teal-600 shrink-0" />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{prof.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{prof.credentialLabel}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works for 3 User Groups */}
      <section className="bg-gradient-to-b from-slate-900 to-teal-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              วิธีใช้งาน Medimatch สำหรับแต่ละกลุ่มผู้ใช้
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              กระบวนการที่ออกแบบมาเฉพาะเพื่อตอบโจทย์ตามบทบาทและบริบทการใช้งาน
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step for Professionals */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 relative">
              <div className="inline-block px-3 py-1 rounded-lg bg-teal-500/20 text-teal-300 text-xs font-bold mb-2">
                สำหรับบุคลากรสุขภาพ
              </div>
              <h3 className="text-xl font-bold text-white">สร้างโอกาสงานตามเวลาที่สะดวก</h3>
              <ol className="space-y-3 text-sm text-slate-300 list-decimal list-inside">
                <li>ลงทะเบียนและอัปโหลดหลักฐานรับรองวิชาชีพ</li>
                <li>ผ่านขั้นตอนตรวจสอบความถูกต้องของข้อมูลและเอกสาร</li>
                <li>เลือกค้นหางานตามเวร สถานที่ หรือตารางที่ต้องการ</li>
                <li>ส่งใบสมัครและตกลงภารกิจร่วมกับผู้ว่าจ้าง</li>
              </ol>
            </div>

            {/* Step for Organizations */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 relative">
              <div className="inline-block px-3 py-1 rounded-lg bg-teal-500/20 text-teal-300 text-xs font-bold mb-2">
                สำหรับผู้ว่าจ้างองค์กร
              </div>
              <h3 className="text-xl font-bold text-white">ประกาศงานและคัดกรองบุคลากร</h3>
              <ol className="space-y-3 text-sm text-slate-300 list-decimal list-inside">
                <li>สร้างบัญชีองค์กรและยืนยันข้อมูลสถานพยาบาล</li>
                <li>สร้างรายการ <span className="font-semibold text-white">"ประกาศงาน"</span> ระบุตำแหน่งและผลตอบแทน</li>
                <li>เรียกดูโปรไฟล์บุคลากรที่ผ่านการตรวจสอบเอกสาร</li>
                <li>คัดเลือกบุคลากรและยืนยันรอบการปฏิบัติงาน</li>
              </ol>
            </div>

            {/* Step for Families */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 relative">
              <div className="inline-block px-3 py-1 rounded-lg bg-teal-500/20 text-teal-300 text-xs font-bold mb-2">
                สำหรับบุคคลทั่วไป/ครอบครัว
              </div>
              <h3 className="text-xl font-bold text-white">ขอรับบริการดูแลสุขภาพที่บ้าน</h3>
              <ol className="space-y-3 text-sm text-slate-300 list-decimal list-inside">
                <li>ระบุ <span className="font-semibold text-white">"ความต้องการของผู้รับบริการ"</span> (เช่น เฝ้าไข้ ฟื้นฟูเคลื่อนไหว)</li>
                <li>ระบบคัดสรรและแนะนำกลุ่มวิชาชีพที่ตรงกับความต้องการ</li>
                <li>รับคำเสนอให้บริการจากบุคลากรที่มีหลักฐานรับรอง</li>
                <li>ยืนยันการรับบริการดูแลที่บ้านอย่างมั่นใจ</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section including Professional Associations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            ประโยชน์ที่ได้รับจาก Medimatch
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            ตอบโจทย์ทั้งผู้ปฏิบัติงาน ผู้ว่าจ้าง ตลอดจนสมาคมวิชาชีพสุขภาพในภาพรวม
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Benefits for Professionals & Organizations */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-teal-50/60 border border-teal-100 space-y-3">
              <Clock className="w-8 h-8 text-teal-700" />
              <h3 className="text-lg font-bold text-slate-900">ยืดหยุ่นและเป็นธรรมสำหรับบุคลากร</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                ให้บุคลากรสุขภาพบริหารเวลาปฏิบัติงานได้เอง มีตารางรายได้ที่ชัดเจน และได้รับการยอมรับจากมาตรฐานวิชาชีพที่ได้รับการยืนยัน
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-100/70 border border-slate-200/80 space-y-3">
              <Building2 className="w-8 h-8 text-slate-800" />
              <h3 className="text-lg font-bold text-slate-900">รวดเร็วและคุ้มค่าสำหรับผู้ว่าจ้าง</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                ลดระยะเวลาคัดกรองบุคลากร มั่นใจในคุณวุฒิ และแก้ปัญหาขาดแคลนอัตรากำลังชั่วคราวได้อย่างมีประสิทธิภาพ
              </p>
            </div>
          </div>

          {/* Benefits for Professional Associations (สมาคมวิชาชีพ) - Required in Prompt */}
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-teal-900 text-white space-y-4 border border-teal-800 shadow-md">
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8 text-teal-400" />
              <h3 className="text-xl font-bold text-white">ประโยชน์ต่อสมาคมวิชาชีพ</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>ช่วยให้สมาชิกสมาคมเข้าถึงโอกาสงานที่หลากหลายและเป็นธรรม</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Bell className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>ช่วยติดตามสถานะใบอนุญาตหรือเอกสารวิชาชีพ พร้อมแจ้งเตือนเอกสารใกล้หมดอายุ</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>สนับสนุนมาตรฐานบุคลากรสุขภาพที่ตรวจสอบย้อนหลังได้</span>
              </li>
              <li className="flex items-start gap-2.5">
                <BarChart3 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>แสดงข้อมูลภาพรวมจากข้อมูลในระบบโดยไม่เปิดเผยข้อมูลส่วนบุคคลเกินจำเป็น</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-700 to-teal-900 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              พร้อมเริ่มต้นใช้งาน Medimatch แล้วหรือยัง?
            </h2>
            <p className="text-teal-100 text-sm sm:text-base leading-relaxed">
              ร่วมเป็นส่วนหนึ่งของเครือข่ายบุคลากรสุขภาพ สถานพยาบาล และบริการโฮมแคร์มาตรฐานในประเทศไทย
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-teal-900 font-bold text-base shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-white"
              >
                <span>เลือกประเภทบัญชีและเริ่มสมัคร</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/jobs"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-teal-800/80 hover:bg-teal-800 text-white font-medium text-base border border-teal-600 transition-colors"
              >
                <span>เรียกดูงานทั้งหมด</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
