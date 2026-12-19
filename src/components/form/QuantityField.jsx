import { useField } from 'formik'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { findInputUnit, getInputUnits } from '@/lib/units'
import { FormField } from './FormField'

/**
 * Number with a unit choice, e.g. 1.5 kg. `unit` is the ingredient's base unit (G, ML or PCS).
 * The chosen unit is saved in the form field `unitName`. Convert with toBaseQuantity on submit.
 */
export function QuantityField({ name, unitName, label, hint, unit, hideLabel }) {
  const [unitField, , unitHelpers] = useField(unitName)
  const options = getInputUnits(unit)
  const selected = findInputUnit(unit, unitField.value)

  return (
    <FormField name={name} label={label} hint={hint} hideLabel={hideLabel}>
      {({ field, inputProps }) => (
        <div className="flex gap-2">
          <Input
            className="h-11 min-w-0 flex-1 tabular-nums"
            inputMode="decimal"
            autoComplete="off"
            {...field}
            {...inputProps}
          />
          {options.length > 1 ? (
            <Select value={selected.value} onValueChange={(value) => unitHelpers.setValue(value)}>
              <SelectTrigger className="w-20 data-[size=default]:h-11" aria-label={`Unit for ${label}`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value} className="min-h-11">
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <span className="flex h-11 w-20 items-center px-3 text-muted-foreground">{selected.label}</span>
          )}
        </div>
      )}
    </FormField>
  )
}
