import { Navigate, Route, Routes } from 'react-router';
import SiteLayout from './components/SiteLayout.jsx';
import AboutPage from './pages/AboutPage.jsx';
import HomePage from './pages/HomePage.jsx';
import StarterBoxPage from './pages/StarterBoxPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import MenuDetailPage from './pages/MenuDetailPage.jsx';

const menuPages = [
  ['starterbox/culture', 'Culture & Etiquette'],
  ['starterbox/food', 'Food & Dining'],
  ['starterbox/shopping', 'Beauty & Shopping'],
  ['starterbox/travel', 'Travel & Transit'],
];

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="info" element={<Navigate to="/about" replace />} />
        <Route path="starterbox" element={<StarterBoxPage />} />
        <Route path="help/*" element={<Navigate to="/about" replace />} />
        <Route path="contact" element={<Navigate to="/about" replace />} />
        <Route path="login" element={<Navigate to="/" replace />} />
        <Route path="board/*" element={<Navigate to="/starterbox" replace />} />
        <Route path="notice/*" element={<Navigate to="/about" replace />} />
        <Route path="privacy" element={<PrivacyPolicyPage />} />
        {menuPages.map(([path, title]) => <Route key={path} path={path} element={<MenuDetailPage title={title} />} />)}
        <Route path="about.html" element={<Navigate to="/about" replace />} />
        <Route path="privacy-policy.html" element={<Navigate to="/privacy" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
