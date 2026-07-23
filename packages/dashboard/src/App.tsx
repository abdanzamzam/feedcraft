import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './components/auth/AuthProvider';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoginDialog from './components/auth/LoginDialog';
import StudioLayout from './components/layout/StudioLayout';
import ErrorBoundary from './components/shared/ErrorBoundary';
import { Toaster } from './components/shared/StudioUtils';

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#11111e',
              border: '1px solid rgba(124, 58, 237, 0.22)',
              color: '#f0f0f5',
              borderRadius: '12px',
              fontSize: '13px',
            },
            success: {
              icon: '✅',
            },
            error: {
              icon: '❌',
            },
          }}
        />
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
    </ErrorBoundary>
  );
}
