import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShieldCheck, MapPin, Award, Star, User, AlertCircle, ArrowUpRight } from 'lucide-react';
import { DEMO_PROFESSIONALS, PHASE_1_PROFESSIONS, DEMO_BADGE_TEXT } from '../data/demoData';
import { ProfessionType } from '../types';

export const ProfessionalsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProfession, setSelectedProfession] = useState<ProfessionType | 'all'>('all');
  const [selectedProvince, setSelectedProvince] = useState<string>('all');

  const filteredProfessionals = useMemo(() => {
    return DEMO_PROFESSIONALS.filter((pro) => {
      const matchesSearch =
        pro.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pro.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pro.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesProfession = selectedProfession === 'all' || pro.profession === selectedProfession;
      const matchesProvince =
        selectedProvince === 'all' || pro.locationsServed.some((loc) => loc.includes(selectedProvince));

      return matchesSearch && matchesProfession && matchesProvince;
    });
  }, [searchQuery, selectedProfession, selectedProvince]);

  const allLocations = Array.from(new Set(DEMO_PROFESSIONALS.flatMap((p) => p.locationsServed)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
          <AlertCircle className="w-3.5 h-3.5 text-teal-600" />
          <span>{DEMO_BADGE_TEXT}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          ค้นหาบุคลากรสุขภาพ (ตัวอย่าง)
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
          บุคลากรสุขภาพ 6 กลุ่มวิชาชีพ Phase 1 ที่ผ่านการตรวจสอบหลักฐานรับรองวิชาชีพและพร้อมให้บริการสถานพยาบาล องค์กร และการดูแลที่บ้าน
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="ค้นหาชื่อ ทักษะ หรือความเชี่ยวชาญ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Profession Filter */}
          <div>
            <select
              value={selectedProfession}
              onChange={(e) => setSelectedProfession(e.target.value as any)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-700"
            >
              <option value="all">ทุกกลุ่มวิชาชีพ (6 กลุ่ม Phase 1)</option>
              {PHASE_1_PROFESSIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.titleTh}
                </option>
              ))}
            </select>
          </div>

          {/* Location Filter */}
          <div>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-700"
            >
              <option value="all">ทุกพื้นที่ให้บริการ</option>
              {allLocations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results summary */}
        <div className="flex items-center justify-between pt-2 text-xs text-slate-500 border-t border-slate-100">
          <span>พบรายชื่อบุคลากรตัวอย่าง {filteredProfessionals.length} ท่าน</span>
          {(searchQuery || selectedProfession !== 'all' || selectedProvince !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedProfession('all');
                setSelectedProvince('all');
              }}
              className="text-teal-700 font-medium hover:underline focus:outline-none"
            >
              ล้างตัวกรอง
            </button>
          )}
        </div>
      </div>

      {/* Professionals Grid */}
      {filteredProfessionals.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
          <User className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800">ไม่พบบุคลากรที่ตรงกับเงื่อนไขค้นหา</h3>
          <p className="text-sm text-slate-500">ลองเปลี่ยนคำค้นหาหรือเลือกวิชาชีพอื่น</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProfessionals.map((pro) => (
            <div
              key={pro.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-teal-400 hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <h2 className="text-lg font-bold text-slate-900 leading-snug">
                      <Link to={`/professionals/${pro.id}`} className="hover:text-teal-700">
                        {pro.displayName}
                      </Link>
                    </h2>
                    <p className="text-xs font-semibold text-teal-800">{pro.professionTitleTh}</p>
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                    <span>ยืนยันหลักฐานรับรอง</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-600">
                  <span className="flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-slate-400" />
                    ประสบการณ์ {pro.yearsOfExperience} ปี
                  </span>
                  {pro.rating && (
                    <span className="flex items-center gap-1 font-semibold text-amber-700">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {pro.rating} ({pro.completedJobsCount} งาน)
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{pro.bio}</p>

                {/* Skills Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {pro.skills.map((s, idx) => (
                    <span key={idx} className="text-[11px] bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="text-xs text-slate-500 flex items-center gap-1 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>พื้นที่: {pro.locationsServed.join(', ')}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 italic">{DEMO_BADGE_TEXT}</span>
                <Link
                  to={`/professionals/${pro.id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-800 focus:outline-none focus:underline"
                >
                  <span>ดูโปรไฟล์สาธารณะ</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
