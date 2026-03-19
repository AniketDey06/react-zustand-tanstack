import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import '../App.css'
import Header from '../components/Header'

export const Route = createRootRoute({
  component: () => (
    <>
      <Header/>
      <Outlet />
      <TanStackRouterDevtools/>
    </>
  ),
  errorComponent: ({error}) => <div className='text-white'>
    App Error{error}
  </div>,
  notFoundComponent: () => <div className='text-white'>
    404 - Page not Found
  </div>
})