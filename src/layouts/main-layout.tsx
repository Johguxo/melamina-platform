import { useMemo } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import BackendStatus from '../shared/components/backend-status';
import {
  useAuthStore,
  useAuthUser,
  useTenantAccountType,
} from '../modules/auth/store/auth-store';

interface NavItem {
  to: string;
  label: string;
}

const TENANT_BASE: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/projects', label: 'Proyectos' },
  { to: '/clients', label: 'Clientes' },
  { to: '/warehouse', label: 'Almacén' },
  { to: '/config', label: 'Configuración' },
];

const STAFF_ITEM: NavItem = { to: '/staff', label: 'Personal de Servicio' };

const SUPER_ADMIN_ITEMS: NavItem[] = [{ to: '/tenants', label: 'Tenants' }];

export default function MainLayout() {
  const user = useAuthUser();
  const accountType = useTenantAccountType();
  const logout = useAuthStore((s) => s.logout);

  const navItems = useMemo<NavItem[]>(() => {
    if (!user) return [];
    if (user.role === 'SUPER_ADMIN') return SUPER_ADMIN_ITEMS;
    const items = [...TENANT_BASE];
    if (accountType === 'BUSINESS') {
      const insertAt = items.findIndex((i) => i.to === '/config');
      items.splice(insertAt === -1 ? items.length : insertAt, 0, STAFF_ITEM);
    }
    return items;
  }, [user, accountType]);

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-200">
          <span className="text-lg font-semibold text-slate-900">MelaminaPro</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-3 py-3 border-t border-slate-200 space-y-2">
          {user && (
            <div className="px-3 text-xs text-slate-500">
              <div className="font-medium text-slate-700 truncate">
                {user.firstName} {user.lastName}
              </div>
              <div className="truncate">{user.email}</div>
            </div>
          )}
          <button
            type="button"
            onClick={logout}
            className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Cerrar sesión
          </button>
        </div>
        <BackendStatus />
      </aside>
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
