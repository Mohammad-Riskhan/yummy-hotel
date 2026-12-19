import { useState } from 'react'
import { ImageIcon, PlusIcon } from 'lucide-react'
import { Link } from 'react-router'
import { getMenuImageUrl } from '@/api/menuApi'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { MoneyText } from '@/components/common/MoneyText'
import { SearchInput } from '@/components/common/SearchInput'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PATHS } from '@/routes/paths'
import { useCategories, useMenuItems } from '../hooks/useMenu'
import { MenuItemFormDialog } from './MenuItemFormDialog'
import { MenuItemStatus } from './MenuItemStatus'

const ALL = 'all'

function Thumbnail({ imagePath }) {
  return imagePath ? (
    <img src={getMenuImageUrl(imagePath)} alt="" loading="lazy" className="size-10 rounded-lg object-cover" />
  ) : (
    <span className="grid size-10 place-items-center rounded-lg bg-muted text-muted-foreground">
      <ImageIcon className="size-4" aria-hidden />
    </span>
  )
}

const columns = [
  {
    key: 'name',
    header: 'Item',
    cell: (item) => (
      <Link
        to={PATHS.menuItem(item.id)}
        className="flex min-h-11 w-fit items-center gap-3 rounded-lg font-medium outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Thumbnail imagePath={item.imagePath} />
        {item.name}
      </Link>
    ),
  },
  { key: 'category', header: 'Category', cell: (item) => item.categoryName },
  { key: 'price', header: 'Price', align: 'right', cell: (item) => <MoneyText amount={item.price} /> },
  { key: 'cost', header: 'Recipe cost', align: 'right', cell: (item) => <MoneyText amount={item.recipeCost} /> },
  {
    key: 'profit',
    header: 'Profit',
    align: 'right',
    cell: (item) =>
      item.ingredientCount > 0 && !item.costComplete ? (
        <StatusBadge tone="warning">Cost missing</StatusBadge>
      ) : (
        <MoneyText amount={item.profit} className={item.profit < 0 ? 'font-medium text-destructive' : ''} />
      ),
  },
  {
    key: 'margin',
    header: 'Margin',
    align: 'right',
    cell: (item) => (item.costComplete ? `${item.marginPercent.toFixed(1)}%` : '–'),
  },
  { key: 'status', header: 'Status', cell: (item) => <MenuItemStatus item={item} /> },
]

export function MenuItemList() {
  const items = useMenuItems()
  const categories = useCategories()
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState(ALL)
  const [adding, setAdding] = useState(false)

  const text = search.trim().toLowerCase()
  const filtered = items.data?.filter(
    (item) =>
      item.name.toLowerCase().includes(text) &&
      (categoryId === ALL || String(item.categoryId) === categoryId),
  )
  const hasCategory = categories.data?.some((category) => category.active)

  let empty = <EmptyState title="No items match" description="Try another word or category." />
  if (categories.isSuccess && !hasCategory) {
    empty = <EmptyState title="Add a category first" description="Open the Categories tab and add one, e.g. Rice." />
  } else if (items.data?.length === 0) {
    empty = <EmptyState title="No menu items yet" description="Add your first dish or drink." />
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <SearchInput label="Search items" value={search} onChange={setSearch} />
        <Select value={categoryId} onValueChange={setCategoryId}>
          <SelectTrigger className="w-52 bg-card data-[size=default]:h-11" aria-label="Filter by category">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL} className="min-h-11">
              All categories
            </SelectItem>
            {categories.data?.map((category) => (
              <SelectItem key={category.id} value={String(category.id)} className="min-h-11">
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button className="ml-auto h-11 px-5" disabled={!hasCategory} onClick={() => setAdding(true)}>
          <PlusIcon aria-hidden />
          Add item
        </Button>
      </div>
      <DataTable columns={columns} query={{ ...items, data: filtered }} empty={empty} />
      {adding && <MenuItemFormDialog onClose={() => setAdding(false)} />}
    </>
  )
}
