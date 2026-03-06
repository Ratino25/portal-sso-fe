import axios from 'axios'
import Cookies from 'js-cookie'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5074'

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = Cookies.get('accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      
      const refreshToken = Cookies.get('refreshToken')
      if (refreshToken) {
        try {
          const response = await axios.post(`${API_URL}/api/Auth/refresh`, {
            refreshToken,
          })
          
          const { accessToken } = response.data
          Cookies.set('accessToken', accessToken)
          
          originalRequest.headers.Authorization = `Bearer ${accessToken}`
          return apiClient(originalRequest)
        } catch (refreshError) {
          Cookies.remove('accessToken')
          Cookies.remove('refreshToken')
          Cookies.remove('user')
          window.location.href = '/login'
        }
      }
    }
    
    return Promise.reject(error)
  }
)
