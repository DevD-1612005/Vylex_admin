import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import type { UserRole } from './types';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { RiskMonitor } from './pages/RiskMonitor/RiskMonitor';
import { Students } from './pages/Students/Students';
import { Surveys } from './pages/Surveys/Surveys';
import { Reports } from './pages/Reports/Reports';
import { AuditLog } from './pages/AuditLog/AuditLog';
import { AccessControl } from './pages/AccessControl/AccessControl';
import './styles/dashboard.css';

const AppContent: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>('dean');

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
  };

  return (
    <Routes>
      <Route path="/" element={<Dashboard currentRole={currentRole} onRoleChange={handleRoleChange} />} />
      <Route path="/risk" element={<RiskMonitor currentRole={currentRole} onRoleChange={handleRoleChange} />} />
      <Route path="/students" element={<Students currentRole={currentRole} onRoleChange={handleRoleChange} />} />
      <Route path="/surveys" element={<Surveys currentRole={currentRole} onRoleChange={handleRoleChange} />} />
      <Route path="/reports" element={<Reports currentRole={currentRole} onRoleChange={handleRoleChange} />} />
      <Route path="/audit" element={<AuditLog currentRole={currentRole} onRoleChange={handleRoleChange} />} />
      <Route path="/access" element={<AccessControl currentRole={currentRole} onRoleChange={handleRoleChange} />} />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

