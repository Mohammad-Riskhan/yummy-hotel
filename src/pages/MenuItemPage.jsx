import { ArrowLeftIcon } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { LoadingState } from '@/components/common/LoadingState'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MenuItemDetailsForm } from '@/features/menu/components/MenuItemDetailsForm'
import { MenuItemPhoto } from '@/features/menu/components/MenuItemPhoto'
import { MenuItemStatus } from '@/features/menu/components/MenuItemStatus'
import { MenuItemStatusButton } from '@/features/menu/components/MenuItemStatusButton'
import { RecipeEditor } from '@/features/menu/components/RecipeEditor'
import { useMenuItems, useRecipe } from '@/features/menu/hooks/useMenu'
import { useIngredients } from '@/features/stock/hooks/useIngredients'
import { PATHS } from '@/routes/paths'

function BackLink() {
  return (
    <Button asChild variant="ghost" className="mb-2 -ml-3 h-11 px-3">
      <Link to={PATHS.MENU}>
        <ArrowLeftIcon aria-hidden />
        Menu
      </Link>
    </Button>
  )
}

function RecipeCard({ item }) {
  const recipe = useRecipe(item.id)
  const ingredients = useIngredients()
  const failed = [recipe, ingredients].find((query) => query.isError)

  if (failed) {
    return <ErrorState message={failed.error.message} onRetry={failed.refetch} />
  }
  if (recipe.isPending || ingredients.isPending) {
    return <LoadingState label="Loading recipe" />
  }
  if (!ingredients.data.some((ingredient) => ingredient.active)) {
    return (
      <EmptyState
        title="Add your ingredients first"
        description="A recipe is made from the ingredients on the Stock screen."
        action={
          <Button asChild className="mt-2 h-11 px-5">
            <Link to={PATHS.STOCK}>Go to Stock</Link>
          </Button>
        }
      />
    )
  }
  return <RecipeEditor item={item} recipe={recipe.data} ingredients={ingredients.data} />
}

export default function MenuItemPage() {
  const { id } = useParams()
  const items = useMenuItems()

  if (items.isPending) {
    return <LoadingState />
  }
  if (items.isError) {
    return <ErrorState message={items.error.message} onRetry={items.refetch} />
  }
  const item = items.data.find((menuItem) => String(menuItem.id) === id)
  if (!item) {
    return (
      <>
        <BackLink />
        <EmptyState title="This menu item does not exist" />
      </>
    )
  }

  return (
    <>
      <BackLink />
      <PageHeader
        title={item.name}
        description={
          <span className="flex items-center gap-2">
            {item.categoryName}
            <MenuItemStatus item={item} />
          </span>
        }
        actions={<MenuItemStatusButton item={item} />}
      />
      {/* The key starts each item with a fresh form. */}
      <div key={item.id} className="grid items-start gap-6 xl:grid-cols-[22rem_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6">
            <MenuItemPhoto item={item} />
            <MenuItemDetailsForm item={item} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recipe for one portion</CardTitle>
          </CardHeader>
          <CardContent>
            <RecipeCard item={item} />
          </CardContent>
        </Card>
      </div>
    </>
  )
}
