import { AuthProvider } from './context/AuthContext';
import { ParentProvider } from './context/ParentContext';
import { SchoolDataProvider } from './context/SchoolDataContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <AuthProvider>
      <SchoolDataProvider>
        <ParentProvider>
          <AppRoutes />
        </ParentProvider>
      </SchoolDataProvider>
    </AuthProvider>
  );
}
