import React, { createContext, useContext, useState } from 'react';
import { ProfessionType } from '../types';

export interface SimFileDoc {
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  fileType: string;
  status: 'pending_verification' | 'verified';
  previewTag: string;
}

export interface ProfessionalRegData {
  // Step 1
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  agreeTerms: boolean;
  // Step 2
  profession: ProfessionType;
  licenseNumber: string;
  experienceYears: number;
  primaryProvince: string;
  districtsServed: string;
  bio: string;
  skills: string;
  education: string;
  // Step 3
  idCardDoc: SimFileDoc | null;
  licenseDoc: SimFileDoc | null;
  backgroundCheckConsent: boolean;
  noDisciplinaryConsent: boolean;
  dataDemoConsent: boolean;
}

export interface OrganizationRegData {
  // Step 1
  contactName: string;
  contactPhone: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeTerms: boolean;
  // Step 2
  orgName: string;
  orgType: 'hospital' | 'clinic' | 'care_center' | 'agency';
  licenseNo: string;
  address: string;
  province: string;
  district: string;
  bedCapacity: string;
  staffingNeeds: string;
  website: string;
}

export interface FamilyRegData {
  // Step 1
  contactName: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
  relationship: string;
  agreeTerms: boolean;
  // Step 2
  recipientName: string;
  recipientAge: string;
  province: string;
  district: string;
  careType: string;
  careNeedsDescription: string;
  preferredSchedule: string;
  specialRequirements: string;
}

interface RegistrationContextType {
  professionalData: ProfessionalRegData;
  updateProfessionalData: (fields: Partial<ProfessionalRegData>) => void;
  resetProfessionalData: () => void;

  organizationData: OrganizationRegData;
  updateOrganizationData: (fields: Partial<OrganizationRegData>) => void;
  resetOrganizationData: () => void;

  familyData: FamilyRegData;
  updateFamilyData: (fields: Partial<FamilyRegData>) => void;
  resetFamilyData: () => void;
}

const defaultProfessionalData: ProfessionalRegData = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false,
  profession: 'registered_nurse',
  licenseNumber: '',
  experienceYears: 1,
  primaryProvince: 'กรุงเทพมหานคร',
  districtsServed: '',
  bio: '',
  skills: '',
  education: '',
  idCardDoc: null,
  licenseDoc: null,
  backgroundCheckConsent: false,
  noDisciplinaryConsent: false,
  dataDemoConsent: true,
};

const defaultOrganizationData: OrganizationRegData = {
  contactName: '',
  contactPhone: '',
  email: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false,
  orgName: '',
  orgType: 'clinic',
  licenseNo: '',
  address: '',
  province: 'กรุงเทพมหานคร',
  district: '',
  bedCapacity: '',
  staffingNeeds: '',
  website: '',
};

const defaultFamilyData: FamilyRegData = {
  contactName: '',
  phone: '',
  email: '',
  password: '',
  confirmPassword: '',
  relationship: 'บุตร/ธิดา',
  agreeTerms: false,
  recipientName: '',
  recipientAge: '',
  province: 'กรุงเทพมหานคร',
  district: '',
  careType: 'elderly',
  careNeedsDescription: '',
  preferredSchedule: 'daily_shift',
  specialRequirements: '',
};

const RegistrationContext = createContext<RegistrationContextType | undefined>(undefined);

export const RegistrationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [professionalData, setProfessionalData] = useState<ProfessionalRegData>(defaultProfessionalData);
  const [organizationData, setOrganizationData] = useState<OrganizationRegData>(defaultOrganizationData);
  const [familyData, setFamilyData] = useState<FamilyRegData>(defaultFamilyData);

  const updateProfessionalData = (fields: Partial<ProfessionalRegData>) => {
    setProfessionalData((prev) => ({ ...prev, ...fields }));
  };

  const resetProfessionalData = () => setProfessionalData(defaultProfessionalData);

  const updateOrganizationData = (fields: Partial<OrganizationRegData>) => {
    setOrganizationData((prev) => ({ ...prev, ...fields }));
  };

  const resetOrganizationData = () => setOrganizationData(defaultOrganizationData);

  const updateFamilyData = (fields: Partial<FamilyRegData>) => {
    setFamilyData((prev) => ({ ...prev, ...fields }));
  };

  const resetFamilyData = () => setFamilyData(defaultFamilyData);

  return (
    <RegistrationContext.Provider
      value={{
        professionalData,
        updateProfessionalData,
        resetProfessionalData,
        organizationData,
        updateOrganizationData,
        resetOrganizationData,
        familyData,
        updateFamilyData,
        resetFamilyData,
      }}
    >
      {children}
    </RegistrationContext.Provider>
  );
};

export const useRegistration = () => {
  const context = useContext(RegistrationContext);
  if (!context) {
    throw new Error('useRegistration must be used within a RegistrationProvider');
  }
  return context;
};
