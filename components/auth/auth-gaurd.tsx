'use client'
import { useGetMe } from '@/hooks'
import { usePathname, useRouter } from 'next/navigation'
import { ReactNode, useEffect } from 'react'
import AuthLoading from './auth-loading'

interface AuthGuardProps {
  children: ReactNode
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { data, isPending, isError } = useGetMe()

  const user = data?.data
  const unauthenticated = !isPending && (isError || !user)

  useEffect(() => {
    if (unauthenticated) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`)
    }
  }, [unauthenticated, router, pathname])

  if (isPending || unauthenticated) {
    return <AuthLoading />
  }

  return <>{children}</>
}