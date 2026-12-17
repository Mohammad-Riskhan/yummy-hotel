import { UtensilsIcon } from 'lucide-react'
import { Outlet } from 'react-router'
import { Card, CardContent } from '@/components/ui/card'

export function AuthLayout() {
  return (
    <main className="grid min-h-svh place-items-center bg-muted p-6">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
            <UtensilsIcon className="size-5" aria-hidden />
          </span>
          <span className="text-xl font-semibold tracking-tight">Yummy POS</span>
        </div>
        <Card className="py-8">
          <CardContent className="px-8">
            <Outlet />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
