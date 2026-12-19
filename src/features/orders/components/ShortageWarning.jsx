import { TriangleAlertIcon } from 'lucide-react'
import { formatQuantity } from '@/lib/units'

/** A warning only: the order can still be sent. */
export function ShortageWarning({ shortages }) {
  if (shortages.length === 0) {
    return null
  }
  return (
    <div role="status" className="flex gap-2 rounded-lg bg-amber-100 p-3 text-sm text-amber-900">
      <TriangleAlertIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div>
        <p className="font-medium">Not enough in stock. You can still sell.</p>
        {shortages.map(({ ingredientName, unit, needed, inStock }) => (
          <p key={ingredientName}>
            {ingredientName}: needs {formatQuantity(needed, unit)}, has {formatQuantity(inStock, unit)}
          </p>
        ))}
      </div>
    </div>
  )
}
