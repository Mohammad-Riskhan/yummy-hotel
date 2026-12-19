import { FieldArray, Form, Formik } from 'formik'
import { PlusIcon, Trash2Icon } from 'lucide-react'
import { toast } from 'sonner'
import { EmptyState } from '@/components/common/EmptyState'
import { MoneyText } from '@/components/common/MoneyText'
import { QuantityField } from '@/components/form/QuantityField'
import { SelectField } from '@/components/form/SelectField'
import { SubmitButton } from '@/components/form/SubmitButton'
import { Button } from '@/components/ui/button'
import { showApiError } from '@/lib/formErrors'
import { formatUnitCost, toBaseQuantity, toInputQuantity } from '@/lib/units'
import { useUpdateRecipe } from '../hooks/useMenu'
import { recipeSchema } from '../schemas/menuSchemas'
import { ProfitSummary } from './ProfitSummary'

const toFormLine = (line) => {
  const { value, inputUnit } = toInputQuantity(line.quantity, line.unit)
  return { ingredientId: String(line.ingredientId), quantity: value, quantityUnit: inputUnit }
}

/** Cost of the typed quantity, or null while the line is not complete. */
const getLineCost = (line, ingredient) => {
  const quantity = Number(line.quantity)
  return ingredient && quantity > 0
    ? toBaseQuantity(quantity, ingredient.unit, line.quantityUnit) * ingredient.averageCost
    : null
}

/** `recipe` is the saved list of lines; `ingredients` is every ingredient. */
export function RecipeEditor({ item, recipe, ingredients }) {
  const updateRecipe = useUpdateRecipe()
  const byId = new Map(ingredients.map((ingredient) => [String(ingredient.id), ingredient]))

  const handleSubmit = async ({ lines }, formik) => {
    try {
      await updateRecipe.mutateAsync({
        id: item.id,
        lines: lines.map((line) => ({
          ingredientId: Number(line.ingredientId),
          quantity: toBaseQuantity(line.quantity, byId.get(line.ingredientId).unit, line.quantityUnit),
        })),
      })
      toast.success('Recipe saved.')
    } catch (error) {
      showApiError(error, formik)
    }
  }

  return (
    <Formik
      initialValues={{ lines: recipe.map(toFormLine) }}
      enableReinitialize
      validationSchema={recipeSchema}
      onSubmit={handleSubmit}
    >
      {({ values: { lines }, dirty, isSubmitting }) => {
        const rows = lines.map((line) => {
          const ingredient = byId.get(line.ingredientId)
          return { ingredient, cost: getLineCost(line, ingredient) }
        })
        const usedIds = new Set(lines.map((line) => line.ingredientId))
        const getOptions = (line) =>
          ingredients
            .filter(({ id, active }) => {
              const value = String(id)
              return value === line.ingredientId || (active && !usedIds.has(value))
            })
            .map((ingredient) => ({ value: String(ingredient.id), label: ingredient.name }))

        return (
          <Form className="grid gap-5" noValidate>
            <FieldArray name="lines">
              {({ push, remove }) => (
                <>
                  {lines.length === 0 && (
                    <div className="rounded-xl border border-dashed">
                      <EmptyState
                        title="No recipe yet"
                        description="Add what goes into one portion. A ready-made item needs one line, e.g. 1 bottle."
                      />
                    </div>
                  )}
                  {lines.map((line, index) => (
                    // Lines have no id of their own, and values live in Formik, so the index is safe.
                    <div
                      key={index}
                      role="group"
                      aria-label={`Ingredient ${index + 1}`}
                      className="grid grid-cols-[minmax(0,1fr)_13rem_7rem_2.75rem] items-start gap-3"
                    >
                      <SelectField
                        name={`lines[${index}].ingredientId`}
                        label="Ingredient"
                        hideLabel={index > 0}
                        options={getOptions(line)}
                        placeholder="Select an ingredient"
                        hint={
                          rows[index].ingredient &&
                          (rows[index].ingredient.averageCost > 0
                            ? formatUnitCost(rows[index].ingredient.averageCost, rows[index].ingredient.unit)
                            : 'No cost yet')
                        }
                      />
                      <QuantityField
                        name={`lines[${index}].quantity`}
                        unitName={`lines[${index}].quantityUnit`}
                        label="For one portion"
                        hideLabel={index > 0}
                        unit={rows[index].ingredient?.unit ?? 'G'}
                      />
                      <div className="grid gap-2 text-right">
                        {index === 0 && <span className="text-sm leading-none font-medium">Cost</span>}
                        <span className="flex h-11 items-center justify-end">
                          <MoneyText amount={rows[index].cost} />
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        className={index === 0 ? 'mt-[1.375rem] size-11' : 'size-11'}
                        aria-label={`Remove ${rows[index].ingredient?.name ?? `ingredient ${index + 1}`}`}
                        onClick={() => remove(index)}
                      >
                        <Trash2Icon aria-hidden />
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    className="h-11 justify-self-start px-4"
                    onClick={() => push({ ingredientId: '', quantity: '', quantityUnit: 'G' })}
                  >
                    <PlusIcon aria-hidden />
                    Add ingredient
                  </Button>
                </>
              )}
            </FieldArray>
            <ProfitSummary
              price={item.price}
              cost={lines.length === 0 ? null : rows.reduce((sum, row) => sum + (row.cost ?? 0), 0)}
              missingCosts={rows
                .filter(({ ingredient }) => ingredient?.averageCost === 0)
                .map(({ ingredient }) => ingredient.name)}
            />
            <SubmitButton className="justify-self-end" disabled={!dirty || isSubmitting}>
              Save recipe
            </SubmitButton>
          </Form>
        )
      }}
    </Formik>
  )
}
