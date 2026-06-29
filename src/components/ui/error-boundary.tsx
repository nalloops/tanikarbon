'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertOctagon, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Local Component Error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="p-6 my-4 border-2 border-red-100 bg-red-50/50 rounded-xl flex flex-col items-center justify-center text-center">
          <AlertOctagon className="w-10 h-10 text-red-500 mb-3" />
          <h3 className="text-lg font-semibold text-red-900 mb-1">Gagal Memuat Komponen</h3>
          <p className="text-sm text-red-700/80 mb-4 max-w-md">
            Terjadi kesalahan teknis saat merender data pada bagian ini.
          </p>
          <Button 
            variant="outline" 
            size="sm" 
            className="border-red-200 text-red-700 hover:bg-red-100"
            onClick={() => this.setState({ hasError: false })}
          >
            <RefreshCw className="w-3.5 h-3.5 mr-2" /> Muat Ulang Komponen
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
