import React from 'react';
import { Link } from 'react-router-dom';
import { FamilyLayout } from './FamilyLayout';
import { useData } from '../../context/DataContext';
import { NEED_CATEGORIES } from '../../data/needCategories';
import {
  HeartHandshake,
  FileHeart,
  Users,
  PlusCircle,
  ChevronRight,
  ShieldCheck,
  Activity,
  UserCheck,
  MessageSquare,
  HeartPulse,
  TestTube,
  HelpCircle,
  MapPin,
  Calendar,
  Send,
  Lock,
} from 'lucide-react';

export const FamilyDashboard: React.FC = () => {
  const { serviceRequests, applications, invitations } = useData();

  const familyRequests = serviceRequests.filter(
    (r) => r.familyUid === 'family-demo-01' || !r.familyUid
  );
  const activeRequests = familyRequests.filter((r) => r.status === 'published');
  const familyApps = applications.filter((a) =>
    familyRequests.some((r) => r.id === a.serviceRequestId)
  );
  const familyInvitations = invitations.filter(
    (i) => i.senderUid === 'family-demo-01' || i.senderType === 'family'
  );

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return <Activity className="w-5 h-5 text-emerald-600" />;
      case 'UserCheck': return <UserCheck className="w-5 h-5 text-teal-600" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-blue-600" />;
      case 'HeartPulse': return <HeartPulse className="w-5 h-5 text-rose-600" />;
      case 'Users': return <Users className="w-5 h-5 text-amber-600" />;
      case 'TestTube': return <TestTube className="w-5 h-5 text-indigo-600" />;
      default: return <HelpCircle className="w-5 h-5 text-slate-600" />;
    }
  };

  return (
    <FamilyLayout
      title="ศูนย์ดูแลสุขภาพญาติและครอบครัว"
      subtitle="ระบุความต้องการดูแลสุขภาพที่บ้าน และรับการดูแลจากบุคลากรสุขภาพที่ผ่านการยืนยันเอกสารวิชาชีพ"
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
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              คำขอรับบริการที่เปิดอยู่
            </p>
            <h3 className="text-2xl font-bold text-slate-900">{activeRequests.length}</h3>
            <span className="inline-block text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded mt-2">
              จากทั้งหมด {familyRequests.length} รายการ
            </span>
          </div>
          <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center">
            <FileHeart className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              บุคลากรเสนอตัวรับดูแล
            </p>
            <h3 className="text-2xl font-bold text-slate-900">{familyApps.length}</h3>
            <span className="inline-block text-[11px] font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded mt-2">
              รอการพิจารณาจากครอบครัว
            </span>
          </div>
          <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              คำเชิญงานที่ส่งแล้ว
            </p>
            <h3 className="text-2xl font-bold text-slate-900">{familyInvitations.length}</h3>
            <span className="inline-block text-[11px] font-medium text-purple-700 bg-purple-50 px-2 py-0.5 rounded mt-2">
              คำเชิญถึงบุคลากรสุขภาพ
            </span>
          </div>
          <div className="w-12 h-12 bg-purple-50 text-purple-700 rounded-xl flex items-center justify-center">
            <Send className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Needs Categories Showcase */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">เลือกบริการตามความต้องการดูแลสุขภาพญาติที่บ้าน</h2>
            <p className="text-xs text-slate-500">
              คลิกเลือกหมวดหมู่ความต้องการเพื่อสร้างคำขอและรับการแนะนำบุคลากรสุขภาพที่ตรงสายวิชาชีพ
            </p>
          </div>
          <Link
            to="/family/requests/new"
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 shrink-0"
          >
            <span>ดูวิชาชีพทั้งหมด</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {NEED_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/family/requests/new?categoryId=${cat.id}`}
              className="p-4 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/30 transition space-y-2 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-lg bg-slate-100 group-hover:bg-emerald-100 transition">
                    {getCategoryIcon(cat.iconName)}
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm group-hover:text-emerald-800 transition">
                    {cat.titleTh}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100/80 flex items-center justify-between text-[11px]">
                <span className="text-slate-500 font-medium">
                  แนะนำ: {cat.recommendedProfessionTitles.join(', ')}
                </span>
                <span className="text-emerald-700 font-bold group-hover:translate-x-0.5 transition">
                  สร้างคำขอ →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Active Requests List */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8 space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">คำขอรับบริการดูแลสุขภาพของคุณ</h2>
            <p className="text-xs text-slate-500">รายการคำขอและผู้เสนอตัวดูแลญาติที่บ้าน</p>
          </div>
          <Link
            to="/family/requests"
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
          >
            <span>จัดการคำขอทั้งหมด</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {familyRequests.length === 0 ? (
          <div className="text-center py-8">
            <FileHeart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-700">ยังไม่มีคำขอรับบริการดูแลสุขภาพ</p>
            <p className="text-xs text-slate-500 mb-4">สร้างคำขอแรกเพื่อให้บุคลากรสุขภาพติดต่อเสนอตัว</p>
            <Link
              to="/family/requests/new"
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-xl"
            >
              <PlusCircle className="w-4 h-4" />
              <span>สร้างคำขอรับบริการที่บ้าน</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {familyRequests.map((req) => {
              const reqAppsCount = applications.filter((a) => a.serviceRequestId === req.id).length;
              return (
                <div
                  key={req.id}
                  className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:border-emerald-200 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        {req.needCategoryLabelTh}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {req.province} ({req.district})
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-sm">{req.title}</h3>
                    <p className="text-xs text-slate-600">
                      งบประมาณประมาณการ: <strong className="text-emerald-700">{req.estimatedBudget}</strong> |{' '}
                      ผู้รับบริการ: {req.recipientAgeRange} ({req.recipientGender})
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      to={`/family/requests/${req.id}`}
                      className="px-3.5 py-2 bg-white border border-slate-200 hover:border-emerald-300 text-slate-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      <Users className="w-3.5 h-3.5 text-emerald-600" />
                      <span>ผู้เสนอตัว ({reqAppsCount})</span>
                    </Link>
                    <Link
                      to={`/family/requests/${req.id}/edit`}
                      className="px-3 py-2 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 rounded-xl text-xs font-semibold transition"
                    >
                      แก้ไข
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Privacy Notice Disclaimer */}
      <div className="p-4 bg-teal-900 text-white rounded-2xl shadow-sm flex items-start gap-3">
        <Lock className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
        <div className="text-xs space-y-1">
          <h4 className="font-bold text-teal-200">การคุ้มครองที่อยู่และข้อมูลความเป็นส่วนตัวของครอบครัว</h4>
          <p className="text-teal-100 leading-relaxed">
            ระบบ Medimatch แสดงเฉพาะสถานที่ในระดับแขวง/เขต (Coarse Location) ในหน้าค้นหา
            ที่อยู่ฉบับเต็มและเบอร์โทรศัพท์ติดต่อครอบครัวจะแชร์เฉพาะแก่บุคลากรสุขภาพที่คุณตอบรับให้บริการเท่านั้น
          </p>
        </div>
      </div>
    </FamilyLayout>
  );
};

// Re-export layout wrapping helper to match clean component
const FamilyDashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <>{children}</>;
};
