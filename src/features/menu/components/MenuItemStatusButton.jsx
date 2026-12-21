import { useState } from 'react'
import { Loader2Icon } from 'lucide-react'
import { toast } from 'sonner'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { Button } from '@/components/ui/button'
import { showApiError } from '@/lib/formErrors'
import { useUpdateMenuItem } from '../hooks/useMenu'

export function MenuItemStatusButton({ item }) {
  const updateMenuItem = useUpdateMenuItem()
  const [confirming, setConfirming] = useState(false)

  const setActive = async (active) => {
    const { id, name, categoryId, price } = item
    await updateMenuItem.mutateAsync({ id, name, categoryId, price, active })
    toast.success(active ? `${name} can now be sold.` : `${name} is hidden from the order screen.`)
  }

  if (item.active) {
    return (
      <>
        <Button variant="outline" className="h-11 px-5" onClick={() => setConfirming(true)}>
          Deactivate
        </Button>
        {confirming && (
          <ConfirmDialog
            title={`Deactivate ${item.name}?`}
            description="It can no longer be ordered. Its recipe and past orders stay, and you can activate it again."
            confirmLabel="Deactivate"
            onConfirm={() => setActive(false)}
            onClose={() => setConfirming(false)}
          />
        )}
      </>
    )
  }

  return (
    <div className="flex items-center gap-3">
      {item.ingredientCount === 0 && (
        <span id="activate-help" className="text-sm text-muted-foreground">
          Save a recipe first
        </span>
      )}
      <Button
        className="h-11 px-5"
        aria-describedby={item.ingredientCount === 0 ? 'activate-help' : undefined}
        disabled={item.ingredientCount === 0 || updateMenuItem.isPending}
        onClick={() => setActive(true).catch(showApiError)}
      >
        {updateMenuItem.isPending && <Loader2Icon className="animate-spin" aria-hidden />}
        Activate
      </Button>
    </div>
  )
}
