import { useAuth } from '@/contexts/AuthContext'

export const useUser = () => {
  const { user, session, loading } = useAuth()
  
  return {
    user,
    session,
    loading,
    isAuthenticated: !!user,
    isGuest: !user && !loading
  }
}

