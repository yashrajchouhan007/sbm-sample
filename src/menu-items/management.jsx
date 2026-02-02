// assets
import {
  OrderedListOutlined,
  ProjectOutlined,
  TeamOutlined,
  UserSwitchOutlined,
  MoneyCollectOutlined,
  FileTextOutlined,
  ExclamationCircleOutlined,
  BarChartOutlined,
  MobileOutlined,
  HomeOutlined
} from '@ant-design/icons';

// icons
const icons = {
  TeamOutlined,
  ProjectOutlined,
  UserSwitchOutlined,
  OrderedListOutlined,
  MoneyCollectOutlined,
  FileTextOutlined,
  ExclamationCircleOutlined,
  BarChartOutlined,
  MobileOutlined,
  HomeOutlined
};

// ==============================|| MENU ITEMS - SAMPLE PAGE & DOCUMENTATION ||============================== //

const support = {
  id: 'management',
  title: 'Management',
  type: 'group',
  children: [
    {
      id: 'projects',
      title: 'Projects',
      type: 'item',
      url: '/projects',
      icon: icons.ProjectOutlined
    },
    {
      id: 'roles',
      title: 'Roles',
      type: 'item',
      url: '/roles',
      icon: icons.UserSwitchOutlined
    },
    {
      id: 'towns',
      title: 'Towns',
      type: 'item',
      url: '/towns',
      icon: icons.HomeOutlined
    },
    {
      id: 'wards',
      title: 'Wards',
      type: 'item',
      url: '/wards',
      icon: icons.OrderedListOutlined
    },
    {
      id: 'rates',
      title: 'Rates',
      type: 'item',
      url: '/rates',
      icon: icons.MoneyCollectOutlined
    },
    {
      id: 'users',
      title: 'Users',
      type: 'item',
      url: '/users',
      icon: icons.TeamOutlined
    },
    {
      id: 'consumer',
      title: 'Consumers',
      type: 'item',
      url: '/consumers',
      icon: icons.TeamOutlined
    },
    {
      id: 'device',
      title: 'Devices',
      type: 'item',
      url: '/devices',
      icon: icons.MobileOutlined
    },
    {
      id: 'complaints',
      title: 'Complaints',
      type: 'item',
      url: '/complaints',
      icon: icons.ExclamationCircleOutlined
    },
    {
      id: 'reports',
      title: 'Reports',
      type: 'item',
      url: '/reports',
      icon: icons.BarChartOutlined
    }
  ]
};

export default support;
