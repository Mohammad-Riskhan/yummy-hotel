import { Suspense, useState } from 'react'
import {
  ArmchairIcon,
  BookOpenIcon,
  ChartColumnIcon,
  ChevronDownIcon,
  CircleUserIcon,
  KeyRoundIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MenuIcon,
  PackageIcon,
  ReceiptTextIcon,
  SettingsIcon,
  ShoppingCartIcon,
  StoreIcon,
  TruckIcon,
  UsersIcon,
  UtensilsIcon,
  XIcon,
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
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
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

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
        <UtensilsIcon className="size-4" aria-hidden />
      </span>
      <span className="font-semibold">Yummy POS</span>
    </div>
  )
}

function MainNav({ role, onNavigate }) {
  return (
    <nav aria-label="Main" className="grid gap-1">
      {NAV_ITEMS.filter((item) => item.roles.includes(role)).map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={onNavigate}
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
  )
}

/** Below laptop width the menu slides in from the left, so the screen keeps its full width. */
function MobileNav({ role }) {
  const [open, setOpen] = useState(false)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" className="size-11 lg:hidden" aria-label="Open the menu">
          <MenuIcon className="size-5" aria-hidden />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" showCloseButton={false} className="w-72 gap-0 overflow-y-auto bg-sidebar p-3">
        <div className="mb-4 flex items-center justify-between pl-2">
          <SheetTitle asChild>
            <div>
              <Brand />
            </div>
          </SheetTitle>
          <SheetClose asChild>
            <Button variant="ghost" className="size-11" aria-label="Close the menu">
              <XIcon className="size-5" aria-hidden />
            </Button>
          </SheetClose>
        </div>
        <SheetDescription className="sr-only">Go to another screen.</SheetDescription>
        <MainNav role={role} onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  )
}

export function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="flex min-h-svh">
      <aside className="sticky top-0 hidden h-svh w-56 shrink-0 flex-col overflow-y-auto border-r bg-sidebar p-3 lg:flex">
        <div className="mb-6 px-2 pt-2">
          <Brand />
        </div>
        <MainNav role={user.role} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-end gap-1 border-b bg-card px-2 sm:gap-3 sm:px-6 lg:static">
          <MobileNav role={user.role} />
          <span className="mr-auto min-w-0 truncate font-semibold lg:hidden">Yummy POS</span>
          <LowStockLink />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-11 gap-3 px-3" aria-label={`${user.fullName}, account menu`}>
                <span className="hidden text-right leading-tight sm:block">
                  <span className="block">{user.fullName}</span>
                  <span className="block text-xs font-normal text-muted-foreground">
                    {ROLE_LABELS[user.role]}
                  </span>
                </span>
                <CircleUserIcon className="size-5 sm:hidden" aria-hidden />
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
        <main className="flex-1 p-4 sm:p-6">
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
