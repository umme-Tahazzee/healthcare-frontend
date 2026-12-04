import AuthGuard from "@/components/auth/auth-gaurd";
import RoleGuard from "@/components/auth/role-gaurd";
import DashboardShell from "@/components/dashboard/dashboard-shell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <DashboardShell>
      <RoleGuard allowedRoles={['ADMIN','SUPER ADMIN']}>{children}</RoleGuard>
      </DashboardShell>
    </AuthGuard>
  )
}