import { Suspense } from 'react'
import {
  ArmchairIcon,
  BookOpenIcon,
  ChartColumnIcon,
  ChevronDownIcon,
  KeyRoundIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  PackageIcon,
  ReceiptTextIcon,
  SettingsIcon,
  ShoppingCartIcon,
  StoreIcon,
  TruckIcon,
  UsersIcon,
  UtensilsIcon,
} from 'lucide-react'
import { NavLink, Outlet, useNavigate } from 'react-router'
import { LoadingState } from '@/components/common/LoadingState'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ApprovalProvider } from '@/features/auth/components/ApprovalProvider'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { LowStockLink } from '@/features/stock/components/LowStockLink'
import { ROLE_LABELS, ROLES } from '@/lib/constants'
import { showApiError } from '@/lib/formErrors'
import { cn } from '@/lib/utils'
import { PATHS } from '@/routes/paths'

const ALL_ROLES = Object.values(ROLES)
const MANAGERS = [ROLES.ADMIN, ROLES.MANAGER]

// Add each new screen here when it is built.
const NAV_ITEMS = [
  { to: PATHS.DASHBOARD, label: 'Dashboard', icon: LayoutDashboardIcon, roles: MANAGERS },
  { to: PATHS.POS, label: 'POS', icon: StoreIcon, roles: ALL_ROLES },
  { to: PATHS.TABLES, label: 'Tables', icon: ArmchairIcon, roles: ALL_ROLES },
  { to: PATHS.ORDERS, label: 'Orders', icon: ReceiptTextIcon, roles: ALL_ROLES },
  { to: PATHS.MENU, label: 'Menu', icon: BookOpenIcon, roles: MANAGERS },
  { to: PATHS.STOCK, label: 'Stock', icon: PackageIcon, roles: MANAGERS },
  { to: PATHS.PURCHASES, label: 'Purchases', icon: ShoppingCartIcon, roles: MANAGERS },
  { to: PATHS.SUPPLIERS, label: 'Suppliers', icon: TruckIcon, roles: MANAGERS },
  { to: PATHS.REPORTS, label: 'Reports', icon: ChartColumnIcon, roles: MANAGERS },
  { to: PATHS.USERS, label: 'Users', icon: UsersIcon, roles: [ROLES.ADMIN] },
  { to: PATHS.SETTINGS, label: 'Settings', icon: SettingsIcon, roles: [ROLES.ADMIN] },
]

export function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="flex min-h-svh">
      <aside className="sticky top-0 flex h-svh w-56 shrink-0 flex-col border-r bg-sidebar p-3">
        <div className="mb-6 flex items-center gap-3 px-2 pt-2">
          <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
            <UtensilsIcon className="size-4" aria-hidden />
          </span>
          <span className="font-semibold">Yummy POS</span>
        </div>
        <nav aria-label="Main" className="grid gap-1">
          {NAV_ITEMS.filter((item) => item.roles.includes(user.role)).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex h-11 items-center gap-3 rounded-lg px-3 font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50',
                  isActive ? 'bg-accent text-primary' : 'text-muted-foreground hover:bg-muted',
                )
              }
            >
              <item.icon className="size-5" aria-hidden />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-end gap-3 border-b bg-card px-6">
          <LowStockLink />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-11 gap-3 px-3">
                <span className="text-right leading-tight">
                  <span className="block">{user.fullName}</span>
                  <span className="block text-xs font-normal text-muted-foreground">
                    {ROLE_LABELS[user.role]}
                  </span>
                </span>
                <ChevronDownIcon aria-hidden />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuItem className="h-11" onSelect={() => navigate(PATHS.CHANGE_PASSWORD)}>
                <KeyRoundIcon aria-hidden />
                Change password
              </DropdownMenuItem>
              <DropdownMenuItem className="h-11" onSelect={() => logout().catch(showApiError)}>
                <LogOutIcon aria-hidden />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex-1 p-6">
          <Suspense fallback={<LoadingState />}>
            <ApprovalProvider>
              <Outlet />
            </ApprovalProvider>
          </Suspense>
        </main>
      </div>
    </div>
  )
}
