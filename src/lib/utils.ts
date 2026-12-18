import axios from 'axios'

export const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      return error.response.data?.message || 'Something went wrong'
    }
    return 'Cannot reach the server. Please try again shortly.'
  }
  return 'Something went wrong'
}

export const dashboardPath = (role: string) => {
  if (role === 'admin') return '/dashboard/admin'
  if (role === 'manager') return '/dashboard/manager'
  return '/dashboard/customer'
}

export const safeRedirect = (path: string | null) => {
  if (path && path.startsWith('/') && !path.startsWith('//')) return path
  return null
}