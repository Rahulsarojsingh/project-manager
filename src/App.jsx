import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProjectProvider } from './context/ProjectContext';
import ProtectedRoute from './components/ProtectedRoute';

import LandingPage from './screens/LandingPage';
import LoginSignup from './screens/LoginSignup';
import HomeDashboard from './screens/HomeDashboard';
import AddProject from './screens/AddProject';
import ProjectDashboard from './screens/ProjectDashboard';
import UploadDiagram from './screens/UploadDiagram';
import UploadDocuments from './screens/UploadDocuments';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ProjectProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginSignup />} />
            
            <Route path="/home" element={
              <ProtectedRoute>
                <HomeDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/add-project" element={
              <ProtectedRoute>
                <AddProject />
              </ProtectedRoute>
            } />
            
            <Route path="/project/:id" element={
              <ProtectedRoute>
                <ProjectDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/project/:id/upload-diagram" element={
              <ProtectedRoute>
                <UploadDiagram />
              </ProtectedRoute>
            } />
            
            <Route path="/project/:id/upload-documents" element={
              <ProtectedRoute>
                <UploadDocuments />
              </ProtectedRoute>
            } />
          </Routes>
        </ProjectProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
