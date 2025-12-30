'use client';

import React, { ReactNode } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from 'react-hot-toast';

import Topbar from '@/components/common/Topbar';
import Sidebar from '@/components/common/Sidebar';
import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-light text-dark">
        <AuthProvider>
          <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
          <div className="d-flex vh-100 overflow-hidden">
            <Sidebar />
            <div className="flex-grow-1 d-flex flex-column">
              <Topbar />
              <main className="flex-grow-1 overflow-auto p-4">{children}</main>
            </div>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
