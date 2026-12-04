import AuthGaurd from "@/components/auth/auth-gaurd";
import DashboardShell from "@/components/dashboard/dashboard-shell";

import { ReactNode } from "react";


export default function layout({children}: {children:ReactNode}) {
  return (
    <AuthGaurd>
     
   <DashboardShell/>
      {children}
      </AuthGaurd>
  )
}
