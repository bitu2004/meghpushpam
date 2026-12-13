import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import AdminPage from './pages/AdminPage'
import { AboutPage, ArticlePage, CompliancePage, CompanyPage, ContactPage, DistributorPage, FaqPage, HomePage, LegalPage, NewsPage, OpportunityPage, ProductDetailPage, ProductsPage, TeamPage, WellnessPage } from './pages/ContentPages'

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
          <Route path="/products.html" element={<ProductsPage />} />
          <Route path="/products/:file" element={<ProductDetailPage />} />
          <Route path="/wellness.html" element={<WellnessPage />} />
          <Route path="/opportunity.html" element={<OpportunityPage />} />
          <Route path="/contact.html" element={<ContactPage />} />
          <Route path="/distributor.html" element={<DistributorPage />} />
          <Route path="/company.html" element={<CompanyPage />} />
          <Route path="/team.html" element={<TeamPage />} />
          <Route path="/news.html" element={<NewsPage />} />
          <Route path="/faq.html" element={<FaqPage />} />
          <Route path="/legal-compliance.html" element={<CompliancePage />} />
          <Route path="/privacy-policy.html" element={<LegalPage type="privacy" />} />
          <Route path="/terms.html" element={<LegalPage type="terms" />} />
          <Route path="/blog/:file" element={<ArticlePage />} />
          <Route path="/product.html" element={<Navigate to="/products.html" replace />} />
          <Route path="*" element={<Navigate to="/index.html" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
