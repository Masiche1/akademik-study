import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DefaultProviders } from "./components/providers/default.tsx";
import AppLayout from "./components/app-layout.tsx";
import AuthCallback from "./pages/auth/Callback.tsx";
import Index from "./pages/Index.tsx";
import GradePage from "./pages/grade/page.tsx";
import ConceptPage from "./pages/concept/page.tsx";
import ProgressPage from "./pages/progress/page.tsx";
import LevelPage from "./pages/level/page.tsx";
import StemPathwayPage from "./pages/stem-pathway/page.tsx";
import StemCoursePage from "./pages/stem-pathway/course.tsx";
import StemGradePage from "./pages/stem-pathway/grade.tsx";
import CbePathwayPage from "./pages/pathways/cbe.tsx";
import KcsePathwayPage from "./pages/pathways/kcse.tsx";
import KcseFormPage from "./pages/pathways/kcse-form.tsx";
import KcseSubjectPage from "./pages/pathways/kcse-subject.tsx";
import NotFound from "./pages/NotFound.tsx";
import AccountPage from "./pages/account/page.tsx";
import AdminPage from "./pages/admin/page.tsx";
import AdminUserPage from "./pages/admin/users/page.tsx";
import TeachPage from "./pages/teach/page.tsx";
import ClassPage from "./pages/teach/classes/page.tsx";
import NewSetPage from "./pages/teach/sets/new/page.tsx";
import SetResultsPage from "./pages/teach/sets/page.tsx";
import LearnerPage from "./pages/teach/learners/page.tsx";
import ClassReportsPage from "./pages/teach/reports/page.tsx";
import TermReportPage from "./pages/teach/term-reports/page.tsx";
import SetPage from "./pages/sets/page.tsx";
import PastPapersPage from "./pages/past-papers/page.tsx";
import TermsPage from "./pages/legal/terms.tsx";
import PrivacyPage from "./pages/legal/privacy.tsx";
import CookiePolicyPage from "./pages/legal/cookies.tsx";
import AboutPage from "./pages/company/about.tsx";
import CareersPage from "./pages/company/careers.tsx";
import BlogPage from "./pages/company/blog.tsx";
import PartnersPage from "./pages/company/partners.tsx";
import ContactPage from "./pages/company/contact.tsx";
import PricingPage from "./pages/pricing/page.tsx";
import PaperExamPage from "./pages/past-papers/exam.tsx";
import PaperSubjectPage from "./pages/past-papers/subject.tsx";
import PaperPlayerPage from "./pages/past-papers/player.tsx";
import { LEVELS } from "./lib/levels.ts";

export default function App() {
  return (
    <DefaultProviders>
      <BrowserRouter>
        <Routes>
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route element={<AppLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/grade/:grade" element={<GradePage />} />
            <Route
              path="/subject/:subject/grade/:grade"
              element={<GradePage />}
            />
            <Route path="/concept/:conceptId" element={<ConceptPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/users/:userId" element={<AdminUserPage />} />
            {LEVELS.map((l) => (
              <Route
                key={l.slug}
                path={`/${l.slug}`}
                element={<LevelPage slug={l.slug} />}
              />
            ))}
            <Route path="/stem-pathway" element={<StemPathwayPage />} />
            <Route
              path="/stem-pathway/:courseSlug"
              element={<StemCoursePage />}
            />
            <Route
              path="/stem-pathway/:courseSlug/:gradeId"
              element={<StemGradePage />}
            />
            <Route path="/sets/:assignmentId" element={<SetPage />} />
            <Route path="/teach" element={<TeachPage />} />
            <Route path="/teach/classes/:classId" element={<ClassPage />} />
            <Route
              path="/teach/classes/:classId/sets/new"
              element={<NewSetPage />}
            />
            <Route
              path="/teach/classes/:classId/reports"
              element={<ClassReportsPage />}
            />
            <Route
              path="/teach/sets/:assignmentId"
              element={<SetResultsPage />}
            />
            <Route
              path="/teach/:orgId/learners/:userId"
              element={<LearnerPage />}
            />
            <Route
              path="/teach/term-reports/:reportId"
              element={<TermReportPage />}
            />
            <Route path="/cbe-pathway" element={<CbePathwayPage />} />
            <Route path="/kcse-pathway" element={<KcsePathwayPage />} />
            <Route path="/kcse-pathway/:formSlug" element={<KcseFormPage />} />
            <Route
              path="/kcse-pathway/:formSlug/:subjectSlug"
              element={<KcseSubjectPage />}
            />
            <Route path="/past-papers" element={<PastPapersPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/cookie-policy" element={<CookiePolicyPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/past-papers/:examSlug" element={<PaperExamPage />} />
            <Route
              path="/past-papers/:examSlug/:subjectSlug"
              element={<PaperSubjectPage />}
            />
            <Route
              path="/past-papers/:examSlug/:subjectSlug/:year"
              element={<PaperPlayerPage />}
            />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </DefaultProviders>
  );
}
