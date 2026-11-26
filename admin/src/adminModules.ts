import type { ComponentType } from 'react';
import { LayoutDashboard, PackageOpen, Shapes, ClipboardList } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Categories from './pages/Categories';
import Orders from './pages/Orders';

export type AdminModuleKey = 'overview' | 'products' | 'categories' | 'orders';

export type AdminModule = {
  key: AdminModuleKey;
  path: '/' | '/products' | '/categories' | '/orders';
  label: string;
  icon: typeof LayoutDashboard;
  Component: ComponentType;
};

export const adminModules: AdminModule[] = [
  { key: 'overview', path: '/', label: 'Vue d’ensemble', icon: LayoutDashboard, Component: Dashboard },
  { key: 'products', path: '/products', label: 'Produits', icon: PackageOpen, Component: Products },
  { key: 'categories', path: '/categories', label: 'Catégories', icon: Shapes, Component: Categories },
  { key: 'orders', path: '/orders', label: 'Commandes', icon: ClipboardList, Component: Orders },
];

export function getAdminModule(pathname: string): AdminModule {
  return adminModules.find((module) => module.path !== '/' && pathname.startsWith(module.path))
    ?? adminModules[0];
}
