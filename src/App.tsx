import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import Shell from './components/Shell';
import Login from './pages/Login';
import Overview from './pages/Overview';
import SectionPage from './pages/SectionPage';
import AuditPage from './pages/AuditPage';

// HashRouter keeps deep links working on GitHub Pages, which has no server-side routing.
export default function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/app" element={<Shell />}>
            <Route index element={<Overview />} />
            <Route path="s/:key" element={<SectionPage />} />
            <Route path="audit" element={<AuditPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/app" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}
