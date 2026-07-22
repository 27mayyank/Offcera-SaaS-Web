import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ModulesPage } from './pages/ModulesPage';
import { ModuleDetailPage } from './pages/ModuleDetailPage';
import { CustomizationPage } from './pages/CustomizationPage';
import { AboutPage } from './pages/AboutPage';
import { WhyOffceraPage } from './pages/WhyOffceraPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/modules" element={<ModulesPage />} />
        <Route path="/modules/:moduleId" element={<ModuleDetailPage />} />
        <Route path="/customization" element={<CustomizationPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/why-offcera" element={<Navigate to="/about" replace />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<LegalPage />} />
        <Route path="/terms-conditions" element={<LegalPage />} />
        <Route path="/cookie-policy" element={<LegalPage />} />
        <Route path="/refund-enquiry-policy" element={<LegalPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
