import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Job,
  ServiceRequest,
  Application,
  Invitation,
  NotificationItem,
  ApplicationStatus,
  InvitationStatus,
  ProfessionType,
} from '../types';
import { DEMO_JOBS, DEMO_PROFESSIONALS, DEMO_BADGE_TEXT } from '../data/demoData';

interface DataContextType {
  jobs: Job[];
  serviceRequests: ServiceRequest[];
  applications: Application[];
  invitations: Invitation[];
  notifications: NotificationItem[];
  
  // Job actions
  addJob: (job: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => Job;
  updateJob: (id: string, updates: Partial<Job>) => void;
  getJobById: (id: string) => Job | undefined;
  
  // Service Request actions
  addServiceRequest: (req: Omit<ServiceRequest, 'id' | 'createdAt' | 'updatedAt'>) => ServiceRequest;
  updateServiceRequest: (id: string, updates: Partial<ServiceRequest>) => void;
  getServiceRequestById: (id: string) => ServiceRequest | undefined;
  
  // Application actions
  submitApplication: (app: Omit<Application, 'id' | 'submittedAt' | 'updatedAt'>) => Application;
  updateApplicationStatus: (id: string, newStatus: ApplicationStatus) => boolean;
  getApplicationsForTarget: (targetId: string) => Application[];
  getApplicationsForApplicant: (applicantUid: string) => Application[];
  
  // Invitation actions
  sendInvitation: (inv: Omit<Invitation, 'id' | 'sentAt' | 'updatedAt'>) => Invitation;
  updateInvitationStatus: (id: string, newStatus: InvitationStatus) => boolean;
  getInvitationsForRecipient: (recipientUid: string) => Invitation[];
  getInvitationsForSender: (senderUid: string) => Invitation[];
  
  // Notification actions
  markNotificationAsRead: (id: string) => void;
  getUserNotifications: (uid: string) => NotificationItem[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Initial Demo Service Requests for Family Stream
const INITIAL_DEMO_REQUESTS: ServiceRequest[] = [
  {
    id: 'req-001',
    familyUid: 'family-demo-01',
    primaryNeedCategory: 'movement_rehab',
    needCategoryLabelTh: 'ฟื้นฟูการเคลื่อนไหวและการทรงตัว',
    title: 'ต้องการนักกายภาพบำบัดฟื้นฟูผู้ป่วย Stroke ที่บ้านสัปดาห์ละ 3 วัน',
    recipientAgeRange: '70-79 ปี',
    recipientGender: 'ชาย',
    careNeedsDescription: 'คุณพ่ออายุ 74 ปี หกล้มและมีอาการอ่อนแรงซีกขวาจากหลอดเลือดสมอง ต้องการนักกายภาพบำบัดฝึกการลุกยืน การทรงตัว และยืดกล้ามเนื้อที่บ้าน',
    province: 'กรุงเทพมหานคร',
    district: 'วัฒนา',
    coarseAddress: 'แขวงคลองเตยเหนือ เขตวัฒนา (ช่วงสุขุมวิท 39)',
    requestedDate: '2026-08-01',
    timeOfDay: 'morning',
    frequency: '2_3_days_per_week',
    estimatedBudget: '1,000 - 1,500 บาท/ครั้ง',
    primaryContactName: 'คุณพัชรี (ครอบครัวผู้รับบริการ)',
    primaryContactPhone: '081-987-XXXX',
    status: 'published',
    createdAt: '2026-07-22T10:00:00Z',
    updatedAt: '2026-07-22T10:00:00Z',
    isSampleData: true,
  },
  {
    id: 'req-002',
    familyUid: 'family-demo-01',
    primaryNeedCategory: 'nursing_care',
    needCategoryLabelTh: 'การดูแลทางการพยาบาลและหัตถการที่บ้าน',
    title: 'ต้องการพยาบาลวิชาชีพดูแลสายอาหารและทำแผลกดทับที่บ้าน',
    recipientAgeRange: '80 ปีขึ้นไป',
    recipientGender: 'หญิง',
    careNeedsDescription: 'คุณยายอายุ 85 ปี มีแผลกดทับบริเวณสะโพกระดับ 2 และต้องป้อนอาหารทางสายยาง NG Tube ต้องการพยาบาลเปลี่ยนสาย ทำแผล และติดตามสัญญาณชีพ',
    province: 'กรุงเทพมหานคร',
    district: 'จตุจักร',
    coarseAddress: 'แขวงลาดยาว เขตจตุจักร (ใกล้ รพ.วิภาวดี)',
    requestedDate: '2026-08-05',
    timeOfDay: 'afternoon',
    frequency: 'once',
    estimatedBudget: '1,200 - 1,800 บาท/ครั้ง',
    primaryContactName: 'คุณชัยวัฒน์ (ลูกชาย)',
    primaryContactPhone: '089-123-XXXX',
    status: 'published',
    createdAt: '2026-07-23T14:30:00Z',
    updatedAt: '2026-07-23T14:30:00Z',
    isSampleData: true,
  },
  {
    id: 'req-003',
    familyUid: 'family-demo-02',
    primaryNeedCategory: 'speech_swallowing',
    needCategoryLabelTh: 'ฝึกการพูด การสื่อความหมาย และการกลืน',
    title: 'ต้องการนักฝึกการพูด/กลืน ช่วยฝึกคุณแม่หลังออกจากโรงพยาบาล',
    recipientAgeRange: '60-69 ปี',
    recipientGender: 'หญิง',
    careNeedsDescription: 'คุณแม่อายุ 68 ปี มีอาการสำลักน้ำและอาหารหลังผ่าตัดสมอง ต้องการนักแก้ไขความผิดปกติของการสื่อความหมายประเมินและฝึกเทคนิคการกลืนอย่างปลอดภัย',
    province: 'นนทบุรี',
    district: 'เมืองนนทบุรี',
    coarseAddress: 'ตำบลบางกระสอ อำเภอเมืองนนทบุรี',
    requestedDate: '2026-08-10',
    timeOfDay: 'flexible',
    frequency: '2_3_days_per_week',
    estimatedBudget: '1,200 - 1,600 บาท/ครั้ง',
    primaryContactName: 'คุณณัฐมน (ครอบครัวผู้รับบริการ)',
    primaryContactPhone: '086-555-XXXX',
    status: 'published',
    createdAt: '2026-07-24T09:00:00Z',
    updatedAt: '2026-07-24T09:00:00Z',
    isSampleData: true,
  },
];

// Initial Demo Applications
const INITIAL_DEMO_APPLICATIONS: Application[] = [
  {
    id: 'app-001',
    targetType: 'job',
    jobId: 'job-001',
    organizationUid: 'org-demo-01',
    applicantUid: 'pro-001',
    applicantName: 'คุณนิภาวรรณ ส.',
    profession: 'registered_nurse',
    professionTitleTh: 'พยาบาลวิชาชีพ',
    status: 'reviewing',
    submittedAt: '2026-07-21T08:00:00Z',
    updatedAt: '2026-07-22T09:00:00Z',
    coverNote: 'สนใจร่วมงานเวรพยาบาลวิชาชีพ มีประสบการณ์ดูแลผู้สูงอายุในศูนย์ฟื้นฟู 7 ปี เอกสารยืนยันเรียบร้อยแล้วค่ะ',
    isSampleData: true,
  },
  {
    id: 'app-002',
    targetType: 'job',
    jobId: 'job-002',
    organizationUid: 'org-demo-02',
    applicantUid: 'pro-002',
    applicantName: 'คุณกิตติพงษ์ ว.',
    profession: 'physical_therapist',
    professionTitleTh: 'นักกายภาพบำบัด',
    status: 'interview',
    submittedAt: '2026-07-22T11:00:00Z',
    updatedAt: '2026-07-23T15:00:00Z',
    coverNote: 'มีความเชี่ยวชาญฟื้นฟูผู้ป่วย Stroke ที่บ้านโดยเฉพาะ มียานพาหนะเดินทางพร้อมให้บริการครับ',
    isSampleData: true,
  },
  {
    id: 'app-003',
    targetType: 'service_request',
    serviceRequestId: 'req-001',
    familyUid: 'family-demo-01',
    applicantUid: 'pro-002',
    applicantName: 'คุณกิตติพงษ์ ว.',
    profession: 'physical_therapist',
    professionTitleTh: 'นักกายภาพบำบัด',
    status: 'submitted',
    submittedAt: '2026-07-23T10:00:00Z',
    updatedAt: '2026-07-23T10:00:00Z',
    coverNote: 'ยินดีให้บริการฟื้นฟูกายภาพบำบัดผู้ป่วย Stroke ในเขตวัฒนาครับ สามารถปรับรอบเวลาเช้าวันเสาร์-อาทิตย์ได้',
    isSampleData: true,
  },
];

// Initial Demo Invitations
const INITIAL_DEMO_INVITATIONS: Invitation[] = [
  {
    id: 'inv-001',
    senderType: 'organization',
    senderUid: 'org-demo-01',
    senderName: 'ศูนย์ฟื้นฟูผู้สูงอายุสุขใจ (สาธิต)',
    recipientUid: 'pro-001',
    recipientName: 'คุณนิภาวรรณ ส.',
    targetType: 'job',
    jobId: 'job-001',
    title: 'คำเชิญปฏิบัติงานเวรพยาบาลวิชาชีพ ศูนย์ฟื้นฟูสุขใจ',
    status: 'pending',
    sentAt: '2026-07-22T09:00:00Z',
    updatedAt: '2026-07-22T09:00:00Z',
    message: 'ขอเชิญคุณนิภาวรรณเข้าร่วมปฏิบัติงานเวรเช้า/บ่ายที่ศูนย์ฟื้นฟูสุขใจ เนื่องจากเห็นว่ามีประสบการณ์ตรงและผ่านการยืนยันเอกสารแล้วครับ',
    isSampleData: true,
  },
  {
    id: 'inv-002',
    senderType: 'family',
    senderUid: 'family-demo-01',
    senderName: 'ครอบครัวคุณพัชรี',
    recipientUid: 'pro-003',
    recipientName: 'คุณศิรินทิพย์ ม.',
    targetType: 'service_request',
    serviceRequestId: 'req-001',
    title: 'คำเชิญประเมินและฝึกกิจกรรมบำบัดผู้ป่วยพักฟื้นที่บ้าน',
    status: 'accepted',
    sentAt: '2026-07-21T15:00:00Z',
    updatedAt: '2026-07-22T11:00:00Z',
    message: 'สวัสดีค่ะ รบกวนสอบถามตารางเวลาฝึกกิจกรรมบำบัดและปรับสภาพบ้านสำหรับคุณพ่อค่ะ',
    isSampleData: true,
  },
];

// Initial Demo Notifications
const INITIAL_DEMO_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-001',
    uid: 'org-demo-01',
    title: 'มีผู้สมัครงานใหม่',
    message: 'คุณนิภาวรรณ ส. ยื่นสมัครตำแหน่ง พยาบาลวิชาชีพ เวนเช้า/บ่าย',
    type: 'application',
    read: false,
    createdAt: '2026-07-21T08:05:00Z',
    link: '/organization/applicants',
  },
  {
    id: 'notif-002',
    uid: 'family-demo-01',
    title: 'บุคลากรตอบรับคำเชิญแล้ว',
    message: 'คุณศิรินทิพย์ ม. (นักกิจกรรมบำบัด) ตอบรับคำเชิญดูแลสุขภาพที่บ้านแล้ว',
    type: 'invitation',
    read: true,
    createdAt: '2026-07-22T11:05:00Z',
    link: '/family/invitations',
  },
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [jobs, setJobs] = useState<Job[]>(() => {
    const local = localStorage.getItem('medimatch_jobs_store');
    if (local) {
      try { return JSON.parse(local); } catch (e) {}
    }
    // Map initial DEMO_JOBS with organizationUid
    return DEMO_JOBS.map((j) => ({
      ...j,
      organizationUid: 'org-demo-01',
      staffCount: 1,
      createdAt: j.postedDate ? `${j.postedDate}T08:00:00Z` : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: j.status || 'published',
    }));
  });

  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>(() => {
    const local = localStorage.getItem('medimatch_requests_store');
    if (local) {
      try { return JSON.parse(local); } catch (e) {}
    }
    return INITIAL_DEMO_REQUESTS;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const local = localStorage.getItem('medimatch_apps_store');
    if (local) {
      try { return JSON.parse(local); } catch (e) {}
    }
    return INITIAL_DEMO_APPLICATIONS;
  });

  const [invitations, setInvitations] = useState<Invitation[]>(() => {
    const local = localStorage.getItem('medimatch_invites_store');
    if (local) {
      try { return JSON.parse(local); } catch (e) {}
    }
    return INITIAL_DEMO_INVITATIONS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const local = localStorage.getItem('medimatch_notifs_store');
    if (local) {
      try { return JSON.parse(local); } catch (e) {}
    }
    return INITIAL_DEMO_NOTIFICATIONS;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('medimatch_jobs_store', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('medimatch_requests_store', JSON.stringify(serviceRequests));
  }, [serviceRequests]);

  useEffect(() => {
    localStorage.setItem('medimatch_apps_store', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('medimatch_invites_store', JSON.stringify(invitations));
  }, [invitations]);

  useEffect(() => {
    localStorage.setItem('medimatch_notifs_store', JSON.stringify(notifications));
  }, [notifications]);

  // Actions for Jobs
  const addJob = (jobData: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>): Job => {
    const newJob: Job = {
      ...jobData,
      id: `job-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setJobs((prev) => [newJob, ...prev]);
    return newJob;
  };

  const updateJob = (id: string, updates: Partial<Job>) => {
    setJobs((prev) =>
      prev.map((j) => {
        if (j.id === id) {
          // Protect owner UID from being edited
          const { organizationUid, ...safeUpdates } = updates as any;
          return {
            ...j,
            ...safeUpdates,
            updatedAt: new Date().toISOString(),
          };
        }
        return j;
      })
    );
  };

  const getJobById = (id: string) => jobs.find((j) => j.id === id);

  // Actions for Service Requests
  const addServiceRequest = (reqData: Omit<ServiceRequest, 'id' | 'createdAt' | 'updatedAt'>): ServiceRequest => {
    const newReq: ServiceRequest = {
      ...reqData,
      id: `req-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setServiceRequests((prev) => [newReq, ...prev]);
    return newReq;
  };

  const updateServiceRequest = (id: string, updates: Partial<ServiceRequest>) => {
    setServiceRequests((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const { familyUid, ...safeUpdates } = updates as any;
          return {
            ...r,
            ...safeUpdates,
            updatedAt: new Date().toISOString(),
          };
        }
        return r;
      })
    );
  };

  const getServiceRequestById = (id: string) => serviceRequests.find((r) => r.id === id);

  // Application Actions & Transition Matrix Guard
  const submitApplication = (appData: Omit<Application, 'id' | 'submittedAt' | 'updatedAt'>): Application => {
    const newApp: Application = {
      ...appData,
      id: `app-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setApplications((prev) => [newApp, ...prev]);

    // Send notification to employer or family
    const targetUid = appData.organizationUid || appData.familyUid;
    if (targetUid) {
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          uid: targetUid,
          title: 'มีผู้ยื่นสมัครรายการใหม่',
          message: `${appData.applicantName} ยื่นสมัครในรายการของคุณ`,
          type: 'application',
          read: false,
          createdAt: new Date().toISOString(),
          link: appData.targetType === 'job' ? '/organization/applicants' : `/family/requests/${appData.serviceRequestId}`,
        },
        ...prev,
      ]);
    }

    return newApp;
  };

  const updateApplicationStatus = (id: string, newStatus: ApplicationStatus): boolean => {
    const targetApp = applications.find((a) => a.id === id);
    if (!targetApp) return false;

    // Validate Transition Matrix Rules
    // Current -> New
    const current = targetApp.status;

    // Forbidden transitions
    if (current === 'rejected' && newStatus === 'accepted') {
      console.warn('Transition Matrix Violation: Cannot transition from rejected to accepted.');
      return false;
    }
    if (current === 'withdrawn') {
      console.warn('Transition Matrix Violation: Cannot change status of withdrawn application.');
      return false;
    }

    // Allowed Matrix validation
    const allowedMap: Record<ApplicationStatus, ApplicationStatus[]> = {
      submitted: ['reviewing', 'rejected', 'withdrawn'],
      reviewing: ['interview', 'rejected', 'withdrawn'],
      interview: ['accepted', 'rejected', 'withdrawn'],
      accepted: [],
      rejected: [],
      withdrawn: [],
    };

    if (!allowedMap[current]?.includes(newStatus)) {
      console.warn(`Transition Matrix Violation: ${current} -> ${newStatus} is not permitted.`);
      return false;
    }

    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStatus, updatedAt: new Date().toISOString() } : a))
    );

    // Notify Applicant
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        uid: targetApp.applicantUid,
        title: 'อัปเดตสถานะการสมัครงาน',
        message: `สถานะการสมัครของคุณถูกปรับเป็น: ${getApplicationStatusLabel(newStatus)}`,
        type: 'status_change',
        read: false,
        createdAt: new Date().toISOString(),
        link: '/professional/applications',
      },
      ...prev,
    ]);

    return true;
  };

  const getApplicationsForTarget = (targetId: string) =>
    applications.filter((a) => a.jobId === targetId || a.serviceRequestId === targetId);

  const getApplicationsForApplicant = (applicantUid: string) =>
    applications.filter((a) => a.applicantUid === applicantUid);

  // Invitation Actions & Transition Matrix Guard
  const sendInvitation = (invData: Omit<Invitation, 'id' | 'sentAt' | 'updatedAt'>): Invitation => {
    const newInv: Invitation = {
      ...invData,
      id: `inv-${Date.now()}`,
      sentAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setInvitations((prev) => [newInv, ...prev]);

    // Send notification to recipient
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        uid: invData.recipientUid,
        title: 'คุณได้รับคำเชิญงานใหม่',
        message: `${invData.senderName} ส่งคำเชิญ: ${invData.title}`,
        type: 'invitation',
        read: false,
        createdAt: new Date().toISOString(),
        link: '/professional/invitations',
      },
      ...prev,
    ]);

    return newInv;
  };

  const updateInvitationStatus = (id: string, newStatus: InvitationStatus): boolean => {
    const targetInv = invitations.find((i) => i.id === id);
    if (!targetInv) return false;

    const current = targetInv.status;
    if (current !== 'pending') {
      console.warn('Transition Matrix Violation: Only pending invitations can change status.');
      return false;
    }

    setInvitations((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: newStatus, updatedAt: new Date().toISOString() } : i))
    );

    // Notify sender
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        uid: targetInv.senderUid,
        title: 'การตอบรับคำเชิญงาน',
        message: `${targetInv.recipientName} ได้ ${getInvitationStatusLabel(newStatus)} คำเชิญของคุณ`,
        type: 'invitation',
        read: false,
        createdAt: new Date().toISOString(),
        link: targetInv.senderType === 'organization' ? '/organization/invitations' : '/family/invitations',
      },
      ...prev,
    ]);

    return true;
  };

  const getInvitationsForRecipient = (recipientUid: string) =>
    invitations.filter((i) => i.recipientUid === recipientUid);

  const getInvitationsForSender = (senderUid: string) =>
    invitations.filter((i) => i.senderUid === senderUid);

  // Notification actions
  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const getUserNotifications = (uid: string) => notifications.filter((n) => n.uid === uid);

  return (
    <DataContext.Provider
      value={{
        jobs,
        serviceRequests,
        applications,
        invitations,
        notifications,
        addJob,
        updateJob,
        getJobById,
        addServiceRequest,
        updateServiceRequest,
        getServiceRequestById,
        submitApplication,
        updateApplicationStatus,
        getApplicationsForTarget,
        getApplicationsForApplicant,
        sendInvitation,
        updateInvitationStatus,
        getInvitationsForRecipient,
        getInvitationsForSender,
        markNotificationAsRead,
        getUserNotifications,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

// Helper labels
export function getApplicationStatusLabel(status: ApplicationStatus): string {
  switch (status) {
    case 'submitted': return 'ยื่นสมัครแล้ว';
    case 'reviewing': return 'กำลังพิจารณา';
    case 'interview': return 'นัดสัมภาษณ์/พูดคุย';
    case 'accepted': return 'ตอบรับ/อนุมัติ';
    case 'rejected': return 'ไม่ผ่านการคัดเลือก';
    case 'withdrawn': return 'ยกเลิกการสมัคร';
    default: return status;
  }
}

export function getInvitationStatusLabel(status: InvitationStatus): string {
  switch (status) {
    case 'pending': return 'รอการตอบรับ';
    case 'accepted': return 'ตอบรับคำเชิญแล้ว';
    case 'declined': return 'ปฏิเสธคำเชิญ';
    case 'cancelled': return 'ยกเลิกคำเชิญ';
    default: return status;
  }
}
