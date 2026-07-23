import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './components/auth/AuthProvider';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoginDialog from './components/auth/LoginDialog';
import StudioLayout from './components/layout/StudioLayout';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginDialog />} />
        <Route
          path="/studio/*"
          element={
            <ProtectedRoute>
              <StudioLayout />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/studio" replace />} />
      </Routes>
    </AuthProvider>
  );
}
