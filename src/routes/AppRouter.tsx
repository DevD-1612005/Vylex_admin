import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import type { UserRole } from '../types';

export const AppRouter: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>('dean');

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
  };

  return <Outlet context={{ currentRole, handleRoleChange }} />;
};
