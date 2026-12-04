'use client'
import { useGetMe } from '@/hooks'
import { useRouter } from 'next/navigation'
import { ReactNode, useEffect } from 'react'
import AuthLoading from './auth-loading'
import { Role } from '@/types'

interface RoleGuardProps {
  children: ReactNode
  allowedRoles: Role[]
  redirectTo?: string
}

export default function RoleGuard({
  children,
  allowedRoles,
  redirectTo = '/unauthorized',
}: RoleGuardProps) {
  const router = useRouter()
  const { data, isPending } = useGetMe()

  const user = data?.data
  const forbidden = !isPending && !!user && !allowedRoles.includes(user.role)

  useEffect(() => {
    if (forbidden) {
      router.replace(redirectTo)
    }
  }, [forbidden, router, redirectTo])

  if (isPending || forbidden || !user) {
    return <AuthLoading />
  }

  return <>{children}</>
}