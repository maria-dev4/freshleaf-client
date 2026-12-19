import { IconType } from 'react-icons'
import {
  LuClipboardList,
  LuCreditCard,
  LuHeart,
  LuLayoutDashboard,
  LuPackagePlus,
  LuShoppingCart,
  LuStore,
  LuUserRound,
  LuUsers,
} from 'react-icons/lu'

export type DashboardLink = {
  href: string
  label: string
  icon: IconType
}

export const roleLabels: Record<string, string> = {
  customer: 'Customer',
  manager: 'Store Manager',
  admin: 'Administrator',
}

export const dashboardLinks: Record<string, DashboardLink[]> = {
  customer: [
    { href: '/dashboard/customer', label: 'Overview', icon: LuLayoutDashboard },
    { href: '/dashboard/customer/cart', label: 'My Cart', icon: LuShoppingCart },
    { href: '/dashboard/customer/wishlist', label: 'Wishlist', icon: LuHeart },
    { href: '/dashboard/customer/orders', label: 'My Orders', icon: LuClipboardList },
    { href: '/dashboard/customer/profile', label: 'Profile', icon: LuUserRound },
  ],
  manager: [
    { href: '/dashboard/manager', label: 'Overview', icon: LuLayoutDashboard },
    { href: '/dashboard/manager/store', label: 'My Store', icon: LuStore },
    { href: '/dashboard/manager/add-product', label: 'Add Product', icon: LuPackagePlus },
    { href: '/dashboard/manager/orders', label: 'Manage Orders', icon: LuClipboardList },
    { href: '/dashboard/manager/profile', label: 'Profile', icon: LuUserRound },
  ],
  admin: [
    { href: '/dashboard/admin', label: 'Overview', icon: LuLayoutDashboard },
    { href: '/dashboard/admin/managers', label: 'Store Managers', icon: LuUsers },
    { href: '/dashboard/admin/transactions', label: 'Transactions', icon: LuCreditCard },
    { href: '/dashboard/admin/profile', label: 'Profile', icon: LuUserRound },
  ],
}