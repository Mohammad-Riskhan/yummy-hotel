import { useFormikContext } from 'formik'
import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { MoneyField } from '@/components/form/MoneyField'
import { QuantityField } from '@/components/form/QuantityField'
import { SelectField } from '@/components/form/SelectField'
import { SwitchField } from '@/components/form/SwitchField'
import { TextField } from '@/components/form/TextField'
import {
  getCostUnitLabel,
  toBaseCost,
  toBaseQuantity,
  toInputCost,
  toInputQuantity,
  UNIT_OPTIONS,
} from '@/lib/units'
import { useCreateIngredient, useUpdateIngredient } from '../hooks/useIngredients'
import { ingredientSchema } from '../schemas/ingredientSchemas'

const getInitialValues = (ingredient) => {
  if (!ingredient) {
    return { name: '', unit: 'G', reorderLevel: '', reorderUnit: 'LARGE', cost: '', active: true }
  }
  const reorder = toInputQuantity(ingredient.reorderLevel, ingredient.unit)
  return {
    name: ingredient.name,
    unit: ingredient.unit,
    reorderLevel: reorder.value,
    reorderUnit: reorder.inputUnit,
    cost: toInputCost(ingredient.averageCost, ingredient.unit),
    active: ingredient.active,
  }
}

const toRequest = (values) => ({
  name: values.name,
  unit: values.unit,
  reorderLevel: toBaseQuantity(values.reorderLevel, values.unit, values.reorderUnit),
  averageCost: toBaseCost(values.cost, values.unit),
  active: values.active,
})

function UnitDependentFields({ costLocked }) {
  const { values } = useFormikContext()
  return (
    <>
      <QuantityField
        name="reorderLevel"
        unitName="reorderUnit"
        label="Reorder level"
        hint="You get a low-stock alert at this amount or less."
        unit={values.unit}
      />
      {!costLocked && (
        <MoneyField
          name="cost"
          label={`Cost per ${getCostUnitLabel(values.unit)}`}
          hint="Used to work out profit until your first purchase is recorded."
          suffix={`/ ${getCostUnitLabel(values.unit)}`}
        />
      )}
    </>
  )
}

/** Adds an ingredient, or edits one when `ingredient` is given. */
export function IngredientFormDialog({ ingredient, onClose }) {
  const createIngredient = useCreateIngredient()
  const updateIngredient = useUpdateIngredient()
  // With stock on hand, a known cost comes from purchases.
  const costLocked = Boolean(ingredient) && ingredient.quantity !== 0 && ingredient.averageCost > 0

  const handleSubmit = async (values) => {
    const request = toRequest(values)
    if (ingredient) {
      await updateIngredient.mutateAsync({
        id: ingredient.id,
        ...request,
        averageCost: costLocked ? ingredient.averageCost : request.averageCost,
      })
      toast.success('Ingredient saved.')
    } else {
      await createIngredient.mutateAsync(request)
      toast.success('Ingredient added.')
    }
  }

  return (
    <FormDialog
      title={ingredient ? `Edit ${ingredient.name}` : 'Add ingredient'}
      description={
        ingredient
          ? 'A new cost changes the profit shown for menu items that use this ingredient.'
          : 'Ready-made goods count too, e.g. "Coke 400ml bottle" in pieces.'
      }
      initialValues={getInitialValues(ingredient)}
      validationSchema={ingredientSchema}
      submitLabel={ingredient ? 'Save' : 'Add ingredient'}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <TextField name="name" label="Name" autoComplete="off" />
      <SelectField name="unit" label="Measured by" options={UNIT_OPTIONS} />
      <UnitDependentFields costLocked={costLocked} />
      {ingredient && (
        <SwitchField name="active" label="Active" hint="Inactive ingredients cannot be added to recipes." />
      )}
    </FormDialog>
  )
}
