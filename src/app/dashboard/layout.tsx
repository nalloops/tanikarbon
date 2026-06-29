'use client';

import { ReactNode } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function AppDashboardLayout({ children }: { children: ReactNode }) {
  // Hanya Petani & Perusahaan yang bisa ke `/dashboard` (admin punya layout sendiri)
  return (
    <ProtectedRoute allowedRoles={['petani', 'perusahaan']}>
      <DashboardLayout>
        {children}
      </DashboardLayout>
    </ProtectedRoute>
  );
}
