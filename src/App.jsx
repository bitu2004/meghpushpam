import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import AdminPage from './pages/AdminPage'
import {
  AboutPage, ContactPage, EducationalArticlesPage, EducationalEventsPage,
  HomePage, LegalPage, PresentationResourcesPage,
  WellnessAcademyPage, WellnessTopicPage, TrainingPage, NotAllowedPage,
} from './pages/ContentPages'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin.html" element={<AdminPage />} />
        <Route path="/admin/" element={<AdminPage />} />
        <Route path="/admin/index.html" element={<AdminPage />} />
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/index.html" replace />} />
          <Route path="/index.html" element={<HomePage />} />
          <Route path="/about.html" element={<AboutPage />} />
          <Route path="/wellness.html" element={<WellnessAcademyPage />} />
          <Route path="/water-hydration.html" element={<WellnessTopicPage topic="hydration" />} />
          <Route path="/understanding-ph.html" element={<WellnessTopicPage topic="ph" />} />
          <Route path="/healthy-lifestyle.html" element={<WellnessTopicPage topic="lifestyle" />} />
          <Route path="/educational-articles.html" element={<EducationalArticlesPage />} />
          <Route path="/events.html" element={<EducationalEventsPage />} />
          <Route path="/distributor-training.html" element={<TrainingPage />} />
          <Route path="/presentation-resources.html" element={<PresentationResourcesPage />} />
          <Route path="/legal-compliance.html" element={<LegalPage type="overview" />} />
          <Route path="/independent-distributor-disclaimer.html" element={<LegalPage type="distributor" />} />
          <Route path="/medical-disclaimer.html" element={<LegalPage type="medical" />} />
          <Route path="/privacy-policy.html" element={<LegalPage type="privacy" />} />
          <Route path="/terms.html" element={<LegalPage type="terms" />} />
          <Route path="/trademark-copyright.html" element={<LegalPage type="trademark" />} />
          <Route path="/contact.html" element={<ContactPage />} />
          <Route path="/products.html" element={<NotAllowedPage />} />
          <Route path="/products/*" element={<NotAllowedPage />} />
          <Route path="/opportunity.html" element={<NotAllowedPage />} />
          <Route path="/distributor.html" element={<NotAllowedPage />} />
          <Route path="/team.html" element={<NotAllowedPage />} />
          <Route path="/company.html" element={<NotAllowedPage />} />
          <Route path="/news.html" element={<NotAllowedPage />} />
          <Route path="/faq.html" element={<NotAllowedPage />} />
          <Route path="*" element={<Navigate to="/index.html" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
