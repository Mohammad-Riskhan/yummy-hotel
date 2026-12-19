import { StatusBadge } from '@/components/common/StatusBadge'

export function MenuItemStatus({ item }) {
  if (item.active) {
    return <StatusBadge tone="success">Active</StatusBadge>
  }
  return item.ingredientCount === 0 ? (
    <StatusBadge tone="warning">Needs recipe</StatusBadge>
  ) : (
    <StatusBadge>Inactive</StatusBadge>
  )
}
