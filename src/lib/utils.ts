import axios from 'axios'

type AuthErrorShape = {
  message?: unknown
  code?: unknown
  status?: unknown
}

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  INVALID_TOKEN: 'This reset link is invalid or has expired',
  INVALID_EMAIL_OR_PASSWORD: 'Invalid email or password',
}

export const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message
    if (typeof message === 'string' && message) return message
    if (!error.response || error.response.status >= 500) {
      return 'The server is not responding. Please try again in a moment.'
    }
    return 'Something went wrong'
  }
  if (error && typeof error === 'object') {
    const authError = error as AuthErrorShape
    if (typeof authError.code === 'string' && AUTH_ERROR_MESSAGES[authError.code]) {
      return AUTH_ERROR_MESSAGES[authError.code]
    }
    const message =
      typeof authError.message === 'string' ? authError.message : ''
    if (typeof authError.status === 'number' && authError.status >= 500) {
      if (!message || /fetch|network|internal server/i.test(message)) {
        return 'The server is not responding. Please try again in a moment.'
      }
    }
    if (message) return message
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
