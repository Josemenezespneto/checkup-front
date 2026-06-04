import { lazy } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';

import { AppLayout } from '../components/layout/AppLayout';
import {
  AuthGuard,
  GuestGuard,
  SuspenseOutlet,
  ForbiddenPage,
} from './guards';


const LoginPage = lazy(() => import('../pages/auth/LoginPage'));


const router = createBrowserRouter([
  {
    element: <GuestGuard />,
    children: [
      {
        path: '/login',
        element: <SuspenseOutlet />,
        children: [
          {
            index: true,
            element: <LoginPage />,
          },
        ],
      },
    ],
  },

  {
    element: <AuthGuard />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            element: <SuspenseOutlet />,
            children: [
              {
                index: true,
                element: <Navigate to="/" replace />,
              },
             
            ],
          },
        ],
      },
    ],
  },

  {
    path: '/403',
    element: <ForbiddenPage />,
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}