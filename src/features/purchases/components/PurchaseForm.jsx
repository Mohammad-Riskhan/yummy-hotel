import { FieldArray, Form, Formik } from 'formik'
import { PlusIcon, Trash2Icon } from 'lucide-react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { MoneyText } from '@/components/common/MoneyText'
import { MoneyField } from '@/components/form/MoneyField'
import { QuantityField } from '@/components/form/QuantityField'
import { SelectField } from '@/components/form/SelectField'
import { SubmitButton } from '@/components/form/SubmitButton'
import { TextField } from '@/components/form/TextField'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { getIngredientOptions } from '@/features/stock/lib/ingredientOptions'
import { getToday } from '@/lib/formatDate'
import { showApiError } from '@/lib/formErrors'
import { formatUnitCost, toBaseQuantity } from '@/lib/units'
import { PATHS } from '@/routes/paths'
import { useCreatePurchase } from '../hooks/usePurchases'
import { purchaseSchema } from '../schemas/purchaseSchemas'

// Most things are bought in kg or litres.
const NEW_LINE = { ingredientId: '', quantity: '', quantityUnit: 'LARGE', totalCost: '' }

/** Helps to notice a typing mistake, e.g. "Rs. 2,600.00 / kg" instead of 260. */
const getUnitCostHint = (line, ingredient) => {
  const cost = Number(line.totalCost)
  if (!ingredient || !(Number(line.quantity) > 0) || !(cost > 0)) {
    return undefined
  }
  const quantity = toBaseQuantity(line.quantity, ingredient.unit, line.quantityUnit)
  return quantity > 0 ? `= ${formatUnitCost(cost / quantity, ingredient.unit)}` : undefined
}

export function PurchaseForm({ suppliers, ingredients }) {
  const createPurchase = useCreatePurchase()
  const navigate = useNavigate()
  const byId = new Map(ingredients.map((ingredient) => [String(ingredient.id), ingredient]))
  const supplierOptions = suppliers
    .filter((supplier) => supplier.active)
    .map((supplier) => ({ value: String(supplier.id), label: supplier.name }))

  const handleSubmit = async (values, formik) => {
    try {
      await createPurchase.mutateAsync({
        supplierId: Number(values.supplierId),
        purchaseDate: values.purchaseDate,
        invoiceNo: values.invoiceNo,
        lines: values.lines.map((line) => ({
          ingredientId: Number(line.ingredientId),
          quantity: toBaseQuantity(line.quantity, byId.get(line.ingredientId).unit, line.quantityUnit),
          totalCost: Number(line.totalCost),
        })),
      })
      toast.success('Purchase saved. Stock is updated.')
      navigate(PATHS.PURCHASES)
    } catch (error) {
      showApiError(error, formik)
    }
  }

  return (
    <Formik
      initialValues={{ supplierId: '', purchaseDate: getToday(), invoiceNo: '', lines: [NEW_LINE] }}
      validationSchema={purchaseSchema}
      onSubmit={handleSubmit}
    >
      {({ values: { lines } }) => (
        <Form className="grid gap-6" noValidate>
          <Card>
            <CardContent className="grid grid-cols-3 items-start gap-4">
              <SelectField
                name="supplierId"
                label="Supplier"
                options={supplierOptions}
                placeholder="Select a supplier"
              />
              <TextField name="purchaseDate" label="Date" type="date" max={getToday()} />
              <TextField name="invoiceNo" label="Invoice number (optional)" autoComplete="off" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="grid gap-5">
              <FieldArray name="lines">
                {({ push, remove }) => (
                  <>
                    {lines.map((line, index) => {
                      const ingredient = byId.get(line.ingredientId)
                      return (
                        // Lines have no id of their own, and values live in Formik, so the index is safe.
                        <div
                          key={index}
                          role="group"
                          aria-label={`Ingredient ${index + 1}`}
                          className="grid grid-cols-[minmax(0,1fr)_16rem_14rem_2.75rem] items-start gap-3"
                        >
                          <SelectField
                            name={`lines[${index}].ingredientId`}
                            label="Ingredient"
                            hideLabel={index > 0}
                            options={getIngredientOptions(ingredients, lines, line.ingredientId)}
                            placeholder="Select an ingredient"
                          />
                          <QuantityField
                            name={`lines[${index}].quantity`}
                            unitName={`lines[${index}].quantityUnit`}
                            label="Quantity bought"
                            hideLabel={index > 0}
                            unit={ingredient?.unit ?? 'G'}
                          />
                          <MoneyField
                            name={`lines[${index}].totalCost`}
                            label="Total cost"
                            hideLabel={index > 0}
                            hint={getUnitCostHint(line, ingredient)}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            className={index === 0 ? 'mt-[1.375rem] size-11' : 'size-11'}
                            aria-label={`Remove ${ingredient?.name ?? `ingredient ${index + 1}`}`}
                            disabled={lines.length === 1}
                            onClick={() => remove(index)}
                          >
                            <Trash2Icon aria-hidden />
                          </Button>
                        </div>
                      )
                    })}
                    <Button
                      type="button"
                      variant="outline"
                      className="h-11 justify-self-start px-4"
                      onClick={() => push(NEW_LINE)}
                    >
                      <PlusIcon aria-hidden />
                      Add ingredient
                    </Button>
                  </>
                )}
              </FieldArray>
            </CardContent>
          </Card>
          <div className="flex items-center justify-end gap-6">
            <p className="text-sm text-muted-foreground">
              Check the numbers first: a saved purchase cannot be edited.
            </p>
            <p className="text-lg font-semibold">
              Total <MoneyText amount={lines.reduce((sum, line) => sum + (Number(line.totalCost) || 0), 0)} />
            </p>
            <SubmitButton>Save purchase</SubmitButton>
          </div>
        </Form>
      )}
    </Formik>
  )
}
