import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Briefcase, Calendar, Filter, AlertCircle, ArrowUpRight, Building2 } from 'lucide-react';
import { DEMO_JOBS, PHASE_1_PROFESSIONS, DEMO_BADGE_TEXT } from '../data/demoData';
import { ProfessionType } from '../types';

export const JobsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProfession, setSelectedProfession] = useState<ProfessionType | 'all'>('all');
  const [selectedProvince, setSelectedProvince] = useState<string>('all');
  const [selectedJobType, setSelectedJobType] = useState<string>('all');

  const filteredJobs = useMemo(() => {
    return DEMO_JOBS.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.organizationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesProfession = selectedProfession === 'all' || job.profession === selectedProfession;
      const matchesProvince = selectedProvince === 'all' || job.location.province === selectedProvince;
      const matchesJobType = selectedJobType === 'all' || job.jobType === selectedJobType;

      return matchesSearch && matchesProfession && matchesProvince && matchesJobType;
    });
  }, [searchQuery, selectedProfession, selectedProvince, selectedJobType]);

  const provinces = Array.from(new Set(DEMO_JOBS.map((j) => j.location.province)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
          <AlertCircle className="w-3.5 h-3.5 text-teal-600" />
          <span>{DEMO_BADGE_TEXT}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          รายการงานบุคลากรสุขภาพ (ตัวอย่าง)
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
          ค้นหาโอกาสงานสำหรับนักกิจกรรมบำบัด นักกายภาพบำบัด พยาบาลวิชาชีพ ผู้ช่วยพยาบาล นักเทคนิคการแพทย์ และนักแก้ไขความผิดปกติของการสื่อความหมาย
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 sm:gap-4">
          {/* Search Input */}
          <div className="relative md:col-span-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="ค้นหาชื่องาน หรือสถานที่..."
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
              <option value="all">ทุกวิชาชีพ (6 กลุ่ม Phase 1)</option>
              {PHASE_1_PROFESSIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.titleTh}
                </option>
              ))}
            </select>
          </div>

          {/* Province Filter */}
          <div>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-700"
            >
              <option value="all">ทุกจังหวัด</option>
              {provinces.map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
          </div>

          {/* Job Type Filter */}
          <div>
            <select
              value={selectedJobType}
              onChange={(e) => setSelectedJobType(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-700"
            >
              <option value="all">ทุกประเภทงาน</option>
              <option value="shift">ปฏิบัติงานตามเวร</option>
              <option value="homecare">ดูแลสุขภาพที่บ้าน (Homecare)</option>
              <option value="full_time">งานประจำ (Full-time)</option>
              <option value="part_time">งานพาร์ทไทม์ (Part-time)</option>
            </select>
          </div>
        </div>

        {/* Results summary */}
        <div className="flex items-center justify-between pt-2 text-xs text-slate-500 border-t border-slate-100">
          <span>พบงานตัวอย่างทั้งหมด {filteredJobs.length} รายการ</span>
          {(searchQuery || selectedProfession !== 'all' || selectedProvince !== 'all' || selectedJobType !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedProfession('all');
                setSelectedProvince('all');
                setSelectedJobType('all');
              }}
              className="text-teal-700 font-medium hover:underline focus:outline-none"
            >
              ล้างตัวกรอง
            </button>
          )}
        </div>
      </div>

      {/* Jobs Grid */}
      {filteredJobs.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
          <Briefcase className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800">ไม่พบรายการงานที่ตรงกับเงื่อนไข</h3>
          <p className="text-sm text-slate-500">ลองปรับเปลี่ยนคำค้นหาหรือเลือกวิชาชีพอื่นเพิ่มเติม</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-teal-400 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-teal-50 text-teal-800 border border-teal-200/60">
                    {job.professionTitleTh}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {job.postedDate}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 leading-snug hover:text-teal-700 transition-colors">
                  <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                </h2>

                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="font-medium text-slate-800">{job.organizationName}</span>
                </div>

                <div className="flex flex-wrap gap-y-1 gap-x-4 text-xs text-slate-500 pt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {job.location.province} ({job.location.district})
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-teal-700">
                    ฿{job.compensation.rate} {job.compensation.period}
                  </span>
                </div>

                <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed pt-1">
                  {job.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 italic">{DEMO_BADGE_TEXT}</span>
                <Link
                  to={`/jobs/${job.id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-800 focus:outline-none focus:underline"
                >
                  <span>รายละเอียดงาน</span>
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
