import { Link } from 'react-router'
import { BackLink } from '@/components/common/BackLink'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { LoadingState } from '@/components/common/LoadingState'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { PurchaseForm } from '@/features/purchases/components/PurchaseForm'
import { useSuppliers } from '@/features/purchases/hooks/useSuppliers'
import { useIngredients } from '@/features/stock/hooks/useIngredients'
import { PATHS } from '@/routes/paths'

function MissingData({ title, to, label }) {
  return (
    <EmptyState
      title={title}
      action={
        <Button asChild className="mt-2 h-11 px-5">
          <Link to={to}>{label}</Link>
        </Button>
      }
    />
  )
}

function PurchaseFormContent() {
  const suppliers = useSuppliers()
  const ingredients = useIngredients()
  const failed = [suppliers, ingredients].find((query) => query.isError)

  if (failed) {
    return <ErrorState message={failed.error.message} onRetry={failed.refetch} />
  }
  if (suppliers.isPending || ingredients.isPending) {
    return <LoadingState />
  }
  if (!suppliers.data.some(({ active }) => active)) {
    return <MissingData title="Add a supplier first" to={PATHS.SUPPLIERS} label="Go to Suppliers" />
  }
  if (!ingredients.data.some(({ active }) => active)) {
    return <MissingData title="Add your ingredients first" to={PATHS.STOCK} label="Go to Stock" />
  }
  return <PurchaseForm suppliers={suppliers.data} ingredients={ingredients.data} />
}

export default function PurchaseFormPage() {
  return (
    <>
      <BackLink to={PATHS.PURCHASES}>Purchases</BackLink>
      <PageHeader title="New purchase" description="Enter what is on the supplier's bill." />
      <PurchaseFormContent />
    </>
  )
}
