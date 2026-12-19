import { useState } from 'react'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { LoadingState } from '@/components/common/LoadingState'
import { MoneyText } from '@/components/common/MoneyText'
import { SearchInput } from '@/components/common/SearchInput'
import { Button } from '@/components/ui/button'
import { getMenuImageUrl } from '@/api/menuApi'
import { useSellableMenu } from '@/features/menu/hooks/useMenu'

const ALL = null

/** Items on sale, by category or search. One tap adds one portion. */
export function MenuGrid({ onAdd }) {
  const menu = useSellableMenu()
  const [categoryId, setCategoryId] = useState(ALL)
  const [search, setSearch] = useState('')

  if (menu.error) {
    return <ErrorState message={menu.error.message} onRetry={menu.refetch} />
  }
  if (menu.isPending) {
    return <LoadingState label="Loading menu" />
  }

  const text = search.trim().toLowerCase()
  // A search looks in every category.
  const items = menu.items.filter((item) =>
    text ? item.name.toLowerCase().includes(text) : categoryId === ALL || item.categoryId === categoryId,
  )

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <SearchInput label="Search the menu" value={search} onChange={setSearch} className="w-full" />
      <div role="group" aria-label="Categories" className="flex flex-wrap gap-2">
        {[{ id: ALL, name: 'All' }, ...menu.categories].map((category) => {
          const selected = !text && category.id === categoryId
          return (
            <Button
              key={category.id ?? 'all'}
              variant={selected ? 'default' : 'outline'}
              className="h-11 px-4"
              aria-pressed={selected}
              onClick={() => {
                setCategoryId(category.id)
                setSearch('')
              }}
            >
              {category.name}
            </Button>
          )
        })}
      </div>
      {items.length === 0 ? (
        <EmptyState
          title={menu.items.length === 0 ? 'Nothing on sale yet' : 'No items found'}
          description={
            menu.items.length === 0
              ? 'A manager can add and activate items on the Menu screen.'
              : 'Try another word or category.'
          }
        />
      ) : (
        <div className="-m-1 min-h-0 flex-1 overflow-y-auto p-1">
          <div className="grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-3">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onAdd(item)}
                className="flex min-h-24 flex-col overflow-hidden rounded-xl border bg-card text-left outline-none transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent"
              >
                {item.imagePath && (
                  <img src={getMenuImageUrl(item.imagePath)} alt="" loading="lazy" className="h-20 w-full object-cover" />
                )}
                <span className="flex flex-1 flex-col justify-between gap-2 p-3">
                  <span className="line-clamp-2 leading-snug font-medium">{item.name}</span>
                  <MoneyText amount={item.price} className="text-sm text-muted-foreground" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
