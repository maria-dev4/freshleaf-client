import axios from 'axios'

export const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message
    if (typeof message === 'string' && message) return message
    if (!error.response || error.response.status >= 500) {
      return 'The server is not responding. Please try again in a moment.'
    }
    return 'Something went wrong'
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