import Navigation from '@/components/navigation'
import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Home, Settings } from 'lucide-react'

export const RootLayout = () => (
  <>
    <Navigation routes={[
      { name: 'Home', path: '/', icon: <Home className="h-10 w-10" /> },
      { name: 'Settings', path: '/settings', icon: <Settings className="h-10 w-10" /> },
    ]}>
      <Outlet />
    </Navigation>
    <TanStackRouterDevtools />
  </>
)

export const Route = createRootRoute({ component: RootLayout })