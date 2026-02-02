import { lazy } from 'react';

// project import
import Loadable from 'components/Loadable';
import Dashboard from 'layout/Dashboard';
import ProtectedRoute from './ProtectedRoute';

const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/index')));

const Projects = Loadable(lazy(() => import('pages/projects/projects')));
const Roles = Loadable(lazy(() => import('pages/roles/roles')));
const Wards = Loadable(lazy(() => import('pages/wards/wards')));
const Towns = Loadable(lazy(() => import('pages/town/towns')));
const Rates = Loadable(lazy(() => import('pages/rates/rates')));
const Users = Loadable(lazy(() => import('pages/users/users')));
const Consumer = Loadable(lazy(() => import('pages/consumer/consumer')));
const Device = Loadable(lazy(() => import('pages/device/device')));
const ConsumerBills = Loadable(lazy(() => import('pages/consumerBills/consumerBills')));
const ConsumerBillEdit = Loadable(lazy(() => import('pages/consumerBills/consumer-bills-forms/ConsumerBillEdit')));
const ConsumerPayment = Loadable(lazy(() => import('pages/payment/payment')));
const Complaints = Loadable(lazy(() => import('pages/complaints/complaints')));
const ComplaintForm = Loadable(lazy(() => import('pages/complaints/complaintsForms/ComplaintForm')));
const Reports = Loadable(lazy(() => import('pages/reports/reports')));
const ChangePassword = Loadable(lazy(() => import('pages/change-password/changePassword')));
const ProfilePage = Loadable(lazy(() => import('pages/profile/profilePage')));

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <ProtectedRoute element={<Dashboard />} />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard',
      element: <DashboardDefault />
    },
    {
      path: 'projects',
      element: <ProtectedRoute element={<Projects />} requiredRole={1} />
    },
    {
      path: 'roles',
      element: <ProtectedRoute element={<Roles />} requiredRole={1} />
    },
    {
      path: 'towns',
      element: <ProtectedRoute element={<Towns />} access="Towns" />
    },
    {
      path: 'wards',
      element: <ProtectedRoute element={<Wards />} access="Wards" />
    },
    {
      path: 'rates',
      element: <ProtectedRoute element={<Rates />} access="Rates" />
    },
    {
      path: 'consumers',
      element: <ProtectedRoute element={<Consumer />} access="Consumers" />
    },
    {
      path: 'users',
      element: <ProtectedRoute element={<Users />} access="Users" />
    },
    {
      path: 'devices',
      element: <ProtectedRoute element={<Device />} access="Devices" />
    },
    {
      path: 'consumer/history/:id',
      element: <ProtectedRoute element={<ConsumerBills />} access="Consumers" />
    },
    {
      path: 'consumer/history/edit/:id',
      element: <ProtectedRoute element={<ConsumerBillEdit />} access="Consumers" />
    },
    {
      path: 'consumer/payment/:id',
      element: <ProtectedRoute element={<ConsumerPayment />} access="Consumers" />
    },
    {
      path: 'complaints',
      element: <ProtectedRoute element={<Complaints />} access="Complaints" />
    },
    {
      path: 'complaint/form',
      element: <ProtectedRoute element={<ComplaintForm />} access="Complaints" />
    },
    {
      path: 'complaint/form/:id',
      element: <ProtectedRoute element={<ComplaintForm />} access="Complaints" />
    },
    {
      path: 'reports',
      element: <ProtectedRoute element={<Reports />} access="Reports" />
    },
    {
      path: 'change-password',
      element: <ChangePassword />
    },
    {
      path: 'profile',
      element: <ProfilePage />
    }
  ]
};

export default MainRoutes;
