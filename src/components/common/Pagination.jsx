import { Button } from '@/components/ui/button'

/** `page` starts at 0. Hidden when everything fits on one page. */
export function Pagination({ page, hasMore, onChange }) {
  if (page === 0 && !hasMore) {
    return null
  }
  return (
    <nav aria-label="Pages" className="mt-4 flex items-center justify-end gap-3">
      <Button variant="outline" className="h-11 px-4" disabled={page === 0} onClick={() => onChange(page - 1)}>
        Newer
      </Button>
      <span className="text-sm text-muted-foreground">Page {page + 1}</span>
      <Button variant="outline" className="h-11 px-4" disabled={!hasMore} onClick={() => onChange(page + 1)}>
        Older
      </Button>
    </nav>
  )
}
