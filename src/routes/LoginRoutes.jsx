import { lazy } from 'react';

// project import
import Loadable from 'components/Loadable';
import MinimalLayout from 'layout/MinimalLayout';

// render - login
const AuthLogin = Loadable(lazy(() => import('pages/authentication/login')));
const AuthResetPassword = Loadable(lazy(() => import('pages/authentication/resetPassword')));
const AuthForgotPassword = Loadable(lazy(() => import('pages/authentication/forgotPassword')));
const PageNotFound = Loadable(lazy(() => import('pages/page-not-found/PageNotFound')));

// ==============================|| AUTH ROUTING ||============================== //

const LoginRoutes = {
  path: '/',
  element: <MinimalLayout />,
  children: [
    {
      path: '/login',
      element: <AuthLogin />
    },
    {
      path: '/reset-password',
      element: <AuthResetPassword />
    },
    {
      path: '/forgot-password',
      element: <AuthForgotPassword />
    },
    {
      path: '*',
      element: <PageNotFound />
    }
  ]
};

export default LoginRoutes;
