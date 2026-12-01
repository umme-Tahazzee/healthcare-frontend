import AuthGaurd from "@/components/auth/auth-gaurd";
import { ReactNode } from "react";


export default function layout({children}: {children:ReactNode}) {
  return (
    <AuthGaurd>general layout {children}</AuthGaurd>
  )
}
