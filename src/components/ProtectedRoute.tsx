'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { Role } from '@/types';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Role[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, user } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Simulasi delay kecil untuk nge-load state (Zustand)
    const checkAuth = () => {
      if (!isAuthenticated) {
        router.replace('/login');
        return;
      }

      if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        router.replace('/unauthorized');
        return;
      }

      if (user && user.status !== 'aktif' && user.role !== 'admin') {
        // Jika belum aktif, tidak boleh masuk ke dashboard
        if (pathname.startsWith('/dashboard')) {
          router.replace('/pending-verification');
          return;
        }
      }
      
      setIsChecking(false);
    };

    checkAuth();
  }, [isAuthenticated, user, router, allowedRoles, pathname]);

  if (isChecking) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-green-600" />
      </div>
    );
  }

  return <>{children}</>;
}
