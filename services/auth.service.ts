import { apiClient } from '@/lib/api-client'
import { LoginRequest, LoginResponse } from '@/types/auth'
import Cookies from 'js-cookie'

export const authService = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>(
      '/api/Auth/login',
      credentials
    )
    
    const { accessToken, refreshToken, username, email } = response.data
    
    Cookies.set('accessToken', accessToken, { expires: 7 })
    Cookies.set('refreshToken', refreshToken, { expires: 30 })
    Cookies.set('user', JSON.stringify({ username, email }), { expires: 30 })
    
    return response.data
  },

  logout: () => {
    Cookies.remove('accessToken')
    Cookies.remove('refreshToken')
    Cookies.remove('user')
  },

  getCurrentUser: () => {
    const userStr = Cookies.get('user')
    return userStr ? JSON.parse(userStr) : null
  },

  isAuthenticated: () => {
    return !!Cookies.get('accessToken')
  },
}
