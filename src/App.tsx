import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { RegistrationProvider } from './context/RegistrationContext';
import { DataProvider } from './context/DataContext';
import { SkipLink } from './components/SkipLink';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';

import { HomePage } from './pages/HomePage';
import { JobsPage } from './pages/JobsPage';
import { JobDetailPage } from './pages/JobDetailPage';
import { ProfessionalsPage } from './pages/ProfessionalsPage';
import { ProfessionalDetailPage } from './pages/ProfessionalDetailPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { DashboardPreviewPage } from './pages/DashboardPreviewPage';

// Registration Flow Components
import { ProfessionalRegisterStep1 } from './pages/register/ProfessionalRegisterStep1';
import { ProfessionalRegisterStep2 } from './pages/register/ProfessionalRegisterStep2';
import { ProfessionalRegisterStep3 } from './pages/register/ProfessionalRegisterStep3';
import { ProfessionalOnboardingComplete } from './pages/register/ProfessionalOnboardingComplete';

import { OrganizationRegisterStep1 } from './pages/register/OrganizationRegisterStep1';
import { OrganizationRegisterStep2 } from './pages/register/OrganizationRegisterStep2';
import { OrganizationOnboardingComplete } from './pages/register/OrganizationOnboardingComplete';

import { FamilyRegisterStep1 } from './pages/register/FamilyRegisterStep1';
import { FamilyRegisterStep2 } from './pages/register/FamilyRegisterStep2';
import { FamilyOnboardingComplete } from './pages/register/FamilyOnboardingComplete';

// Stream A: Organization Route Components
import { OrganizationDashboard } from './pages/organization/OrganizationDashboard';
import { OrganizationJobsList } from './pages/organization/OrganizationJobsList';
import { OrganizationJobForm } from './pages/organization/OrganizationJobForm';
import { OrganizationApplicants } from './pages/organization/OrganizationApplicants';
import { OrganizationProfessionalsSearch } from './pages/organization/OrganizationProfessionalsSearch';
import { OrganizationInvitations } from './pages/organization/OrganizationInvitations';
import { OrganizationNotifications } from './pages/organization/OrganizationNotifications';
import { OrganizationSettings } from './pages/organization/OrganizationSettings';

// Stream B: Family Route Components
import { FamilyDashboard } from './pages/family/FamilyDashboard';
import { FamilyRequestsList } from './pages/family/FamilyRequestsList';
import { FamilyRequestForm } from './pages/family/FamilyRequestForm';
import { FamilyRequestDetail } from './pages/family/FamilyRequestDetail';
import { FamilyProfessionalsSearch } from './pages/family/FamilyProfessionalsSearch';
import { FamilyInvitations } from './pages/family/FamilyInvitations';
import { FamilyNotifications } from './pages/family/FamilyNotifications';
import { FamilySettings } from './pages/family/FamilySettings';

// Professional Dashboard Component
import { ProfessionalDashboard } from './pages/professional/ProfessionalDashboard';

// Admin Guards and Pages
import { AdminRoute } from './components/AdminRoute';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminOrganizations } from './pages/admin/AdminOrganizations';
import { AdminFamilies } from './pages/admin/AdminFamilies';
import { AdminProfessionals } from './pages/admin/AdminProfessionals';
import { AdminVerifications } from './pages/admin/AdminVerifications';
import { AdminJobs } from './pages/admin/AdminJobs';
import { AdminReports } from './pages/admin/AdminReports';
import { AdminAuditLogs } from './pages/admin/AdminAuditLogs';

// Reviewer / Association Guards and Pages
import { ReviewerRoute } from './components/ReviewerRoute';
import { AssociationLayout } from './pages/association/AssociationLayout';
import { AssociationDashboard } from './pages/association/AssociationDashboard';

export default function App() {
  return (
    <AuthProvider>
      <RegistrationProvider>
        <DataProvider>
          <BrowserRouter>
            <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-teal-200 selection:text-teal-900">
              <SkipLink />
              <Navbar />

              <main id="main-content" className="flex-1 focus:outline-none">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/jobs" element={<JobsPage />} />
                  <Route path="/jobs/:id" element={<JobDetailPage />} />
                  <Route path="/professionals" element={<ProfessionalsPage />} />
                  <Route path="/professionals/:id" element={<ProfessionalDetailPage />} />
                  <Route path="/how-it-works" element={<HowItWorksPage />} />
                  <Route path="/login" element={<LoginPage />} />

                  {/* Account Type Selection */}
                  <Route path="/register" element={<RegisterPage />} />

                  {/* 1. Professional Registration Flow */}
                  <Route path="/register/professional" element={<ProfessionalRegisterStep1 />} />
                  <Route path="/register/professional/details" element={<ProfessionalRegisterStep2 />} />
                  <Route path="/register/professional/documents" element={<ProfessionalRegisterStep3 />} />
                  <Route path="/professional/onboarding-complete" element={<ProfessionalOnboardingComplete />} />

                  {/* 2. Organization Registration Flow */}
                  <Route path="/register/organization" element={<OrganizationRegisterStep1 />} />
                  <Route path="/register/organization/details" element={<OrganizationRegisterStep2 />} />
                  <Route path="/organization/onboarding-complete" element={<OrganizationOnboardingComplete />} />

                  {/* 3. Family / Individual Care Registration Flow */}
                  <Route path="/register/family" element={<FamilyRegisterStep1 />} />
                  <Route path="/register/family/details" element={<FamilyRegisterStep2 />} />
                  <Route path="/family/onboarding-complete" element={<FamilyOnboardingComplete />} />

                  {/* Stream A: Organization Routes */}
                  <Route
                    path="/organization/dashboard"
                    element={
                      <ProtectedRoute allowedRoles={['organization']}>
                        <OrganizationDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/organization/jobs"
                    element={
                      <ProtectedRoute allowedRoles={['organization']}>
                        <OrganizationJobsList />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/organization/jobs/new"
                    element={
                      <ProtectedRoute allowedRoles={['organization']}>
                        <OrganizationJobForm />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/organization/jobs/:id/edit"
                    element={
                      <ProtectedRoute allowedRoles={['organization']}>
                        <OrganizationJobForm />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/organization/applicants"
                    element={
                      <ProtectedRoute allowedRoles={['organization']}>
                        <OrganizationApplicants />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/organization/professionals"
                    element={
                      <ProtectedRoute allowedRoles={['organization']}>
                        <OrganizationProfessionalsSearch />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/organization/invitations"
                    element={
                      <ProtectedRoute allowedRoles={['organization']}>
                        <OrganizationInvitations />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/organization/notifications"
                    element={
                      <ProtectedRoute allowedRoles={['organization']}>
                        <OrganizationNotifications />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/organization/settings"
                    element={
                      <ProtectedRoute allowedRoles={['organization']}>
                        <OrganizationSettings />
                      </ProtectedRoute>
                    }
                  />

                  {/* Stream B: Family Routes */}
                  <Route
                    path="/family/dashboard"
                    element={
                      <ProtectedRoute allowedRoles={['family']}>
                        <FamilyDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/family/requests"
                    element={
                      <ProtectedRoute allowedRoles={['family']}>
                        <FamilyRequestsList />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/family/requests/new"
                    element={
                      <ProtectedRoute allowedRoles={['family']}>
                        <FamilyRequestForm />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/family/requests/:id"
                    element={
                      <ProtectedRoute allowedRoles={['family']}>
                        <FamilyRequestDetail />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/family/requests/:id/edit"
                    element={
                      <ProtectedRoute allowedRoles={['family']}>
                        <FamilyRequestForm />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/family/professionals"
                    element={
                      <ProtectedRoute allowedRoles={['family']}>
                        <FamilyProfessionalsSearch />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/family/invitations"
                    element={
                      <ProtectedRoute allowedRoles={['family']}>
                        <FamilyInvitations />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/family/notifications"
                    element={
                      <ProtectedRoute allowedRoles={['family']}>
                        <FamilyNotifications />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/family/settings"
                    element={
                      <ProtectedRoute allowedRoles={['family']}>
                        <FamilySettings />
                      </ProtectedRoute>
                    }
                  />

                  {/* Healthcare Professional Route */}
                  <Route
                    path="/professional/dashboard"
                    element={
                      <ProtectedRoute allowedRoles={['professional']}>
                        <ProfessionalDashboard />
                      </ProtectedRoute>
                    }
                  />

                  {/* Admin Protected Routes (Requires Firebase Custom Claim admin: true) */}
                  <Route
                    path="/admin"
                    element={
                      <AdminRoute>
                        <AdminLayout />
                      </AdminRoute>
                    }
                  >
                    <Route index element={<AdminDashboard />} />
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="users" element={<AdminUsers />} />
                    <Route path="organizations" element={<AdminOrganizations />} />
                    <Route path="families" element={<AdminFamilies />} />
                    <Route path="professionals" element={<AdminProfessionals />} />
                    <Route path="verifications" element={<AdminVerifications />} />
                    <Route path="jobs" element={<AdminJobs />} />
                    <Route path="reports" element={<AdminReports />} />
                    <Route path="audit-logs" element={<AdminAuditLogs />} />
                  </Route>

                  {/* Admin Demo Preview Routes */}
                  <Route path="/admin-preview" element={<AdminLayout isDemoPreview={true} />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="users" element={<AdminUsers />} />
                    <Route path="organizations" element={<AdminOrganizations />} />
                    <Route path="families" element={<AdminFamilies />} />
                    <Route path="professionals" element={<AdminProfessionals />} />
                    <Route path="verifications" element={<AdminVerifications />} />
                    <Route path="jobs" element={<AdminJobs />} />
                    <Route path="reports" element={<AdminReports />} />
                    <Route path="audit-logs" element={<AdminAuditLogs />} />
                  </Route>

                  {/* Reviewer / Association Protected Routes (Requires Firebase Custom Claim reviewer: true) */}
                  <Route
                    path="/association"
                    element={
                      <ReviewerRoute>
                        <AssociationLayout />
                      </ReviewerRoute>
                    }
                  >
                    <Route index element={<AssociationDashboard />} />
                    <Route path="dashboard" element={<AssociationDashboard />} />
                    <Route path="members" element={<AssociationDashboard />} />
                    <Route path="documents" element={<AssociationDashboard />} />
                    <Route path="expiring" element={<AssociationDashboard />} />
                    <Route path="regions" element={<AssociationDashboard />} />
                  </Route>

                  {/* Association Demo Preview Routes */}
                  <Route path="/association-preview" element={<AssociationLayout isDemoPreview={true} />}>
                    <Route index element={<AssociationDashboard />} />
                    <Route path="dashboard" element={<AssociationDashboard />} />
                    <Route path="members" element={<AssociationDashboard />} />
                    <Route path="documents" element={<AssociationDashboard />} />
                    <Route path="expiring" element={<AssociationDashboard />} />
                    <Route path="regions" element={<AssociationDashboard />} />
                  </Route>

                  {/* Legal & Static Pages */}
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/privacy" element={<PrivacyPage />} />
                  <Route path="/contact" element={<ContactPage />} />

                  {/* Protected Preview Route */}
                  <Route
                    path="/protected"
                    element={
                      <ProtectedRoute requireRole={false}>
                        <DashboardPreviewPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* 404 Not Found */}
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </main>

              <Footer />
            </div>
          </BrowserRouter>
        </DataProvider>
      </RegistrationProvider>
    </AuthProvider>
  );
}

