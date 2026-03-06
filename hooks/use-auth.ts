import { useMutation } from '@tanstack/react-query'
import { authService } from '@/services/auth.service'
import { LoginRequest } from '@/types/auth'
import { useRouter } from 'next/navigation'

export const useLogin = () => {
  const router = useRouter()

  return useMutation({
    mutationFn: (credentials: LoginRequest) => authService.login(credentials),
    onSuccess: () => {
      router.push('/dashboard')
    },
  })
}

export const useLogout = () => {
  const router = useRouter()

  return () => {
    authService.logout()
    router.push('/login')
  }
}
