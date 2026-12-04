// app/unauthorized/page.tsx
import Link from 'next/link'

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-5xl font-bold">403</h1>
      <h2 className="text-xl font-semibold">Access Denied</h2>
      <p className="max-w-md text-muted-foreground">
        Tomar ei page dekhar permission nai. Jodi mone koro eta bhul, admin er shathe jogajog koro.
      </p>
      <div className="flex gap-3">
        <Link
          href="/"
          className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
        >
           Go to Home
        </Link>
        <Link href="/login" className="rounded-md border px-4 py-2">
          Login
        </Link>
      </div>
    </div>
  )
}