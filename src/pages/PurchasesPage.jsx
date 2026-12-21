import { useState } from 'react'
import { PlusIcon } from 'lucide-react'
import { Link } from 'react-router'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { MoneyText } from '@/components/common/MoneyText'
import { PageHeader } from '@/components/common/PageHeader'
import { Pagination } from '@/components/common/Pagination'
import { Button } from '@/components/ui/button'
import { PurchaseDetailDialog } from '@/features/purchases/components/PurchaseDetailDialog'
import { usePurchases } from '@/features/purchases/hooks/usePurchases'
import { formatDate } from '@/lib/formatDate'
import { PATHS } from '@/routes/paths'

export default function PurchasesPage() {
  const [page, setPage] = useState(0)
  const purchases = usePurchases(page)
  const [selected, setSelected] = useState(null)

  const columns = [
    { key: 'date', header: 'Date', cell: ({ purchaseDate }) => formatDate(purchaseDate) },
    {
      key: 'supplier',
      header: 'Supplier',
      cell: ({ supplierName }) => <span className="font-medium">{supplierName}</span>,
    },
    { key: 'invoice', header: 'Invoice', cell: ({ invoiceNo }) => invoiceNo ?? '–' },
    { key: 'user', header: 'Recorded by', cell: ({ createdByName }) => createdByName },
    { key: 'total', header: 'Total', align: 'right', cell: ({ totalCost }) => <MoneyText amount={totalCost} /> },
    {
      key: 'actions',
      header: <span className="sr-only">Actions</span>,
      align: 'right',
      cell: (purchase) => (
        <Button
          variant="ghost"
          className="h-11 px-3"
          aria-label={`View purchase from ${purchase.supplierName}, ${formatDate(purchase.purchaseDate)}`}
          onClick={() => setSelected(purchase)}
        >
          View
        </Button>
      ),
    },
  ]

  return (
    <>
      <PageHeader
        title="Purchases"
        description="Each purchase adds to your stock and updates the average cost."
        actions={
          <Button asChild className="h-11 px-5">
            <Link to={PATHS.NEW_PURCHASE}>
              <PlusIcon aria-hidden />
              New purchase
            </Link>
          </Button>
        }
      />
      <DataTable
        columns={columns}
        query={{ ...purchases, data: purchases.data?.items }}
        empty={<EmptyState title="No purchases yet" description="Record what you buy to fill your stock." />}
      />
      <Pagination page={page} hasMore={purchases.data?.hasMore} onChange={setPage} />
      {selected && <PurchaseDetailDialog purchase={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
