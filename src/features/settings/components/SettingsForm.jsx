import { Form, Formik } from 'formik'
import { toast } from 'sonner'
import { getMenuImageUrl } from '@/api/menuApi'
import { ImageUpload } from '@/components/common/ImageUpload'
import { MoneyField } from '@/components/form/MoneyField'
import { SelectField } from '@/components/form/SelectField'
import { SubmitButton } from '@/components/form/SubmitButton'
import { TextField } from '@/components/form/TextField'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { showApiError } from '@/lib/formErrors'
import { useRemoveLogo, useUpdateSettings, useUploadLogo } from '../hooks/useSettings'
import { settingsSchema } from '../schemas/settingsSchema'

const PAPER_WIDTHS = [
  { value: '80', label: '80 mm' },
  { value: '58', label: '58 mm' },
]

const DAY_STARTS = [
  { value: '0', label: 'Midnight' },
  ...Array.from({ length: 11 }, (_, index) => ({
    value: String(index + 1),
    label: `${index + 1}:00 AM`,
  })),
]

function Section({ title, children }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-5">{children}</CardContent>
    </Card>
  )
}

export function SettingsForm({ settings }) {
  const updateSettings = useUpdateSettings()
  const uploadLogo = useUploadLogo()
  const removeLogo = useRemoveLogo()

  const handleSubmit = async (values, formik) => {
    try {
      await updateSettings.mutateAsync({
        ...values,
        cashierDiscountLimit: Number(values.cashierDiscountLimit),
        deliveryCharge: Number(values.deliveryCharge),
        paperWidth: Number(values.paperWidth),
        dayStartHour: Number(values.dayStartHour),
      })
      toast.success('Settings saved.')
    } catch (error) {
      showApiError(error, formik)
    }
  }

  return (
    <Formik
      initialValues={{
        restaurantName: settings.restaurantName,
        address: settings.address ?? '',
        phone: settings.phone ?? '',
        billFooter: settings.billFooter ?? '',
        cashierDiscountLimit: String(settings.cashierDiscountLimit),
        deliveryCharge: settings.deliveryCharge.toFixed(2),
        paperWidth: String(settings.paperWidth),
        dayStartHour: String(settings.dayStartHour),
      }}
      validationSchema={settingsSchema}
      onSubmit={handleSubmit}
    >
      <Form className="grid max-w-5xl gap-6" noValidate>
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <Section title="On the bill">
            <ImageUpload
              src={settings.logoPath && getMenuImageUrl(settings.logoPath)}
              alt="Restaurant logo"
              noun="logo"
              onUpload={uploadLogo.mutateAsync}
              onRemove={() => removeLogo.mutateAsync()}
            />
            <TextField name="restaurantName" label="Restaurant name" autoComplete="off" />
            <TextField name="address" label="Address (optional)" autoComplete="off" />
            <TextField name="phone" label="Phone (optional)" type="tel" autoComplete="off" />
            <TextField name="billFooter" label="Message at the bottom (optional)" autoComplete="off" />
            <SelectField name="paperWidth" label="Receipt paper width" options={PAPER_WIDTHS} />
          </Section>
          <Section title="Selling">
            <TextField
              name="cashierDiscountLimit"
              label="Cashier discount limit (%)"
              hint="A larger total discount needs a manager."
              inputMode="decimal"
              autoComplete="off"
            />
            <MoneyField
              name="deliveryCharge"
              label="Usual delivery charge"
              hint="Can be changed on each delivery."
            />
            <SelectField
              name="dayStartHour"
              label="New business day starts at"
              hint="Sales before this time count for the day before. Choose a time when the shop is always closed."
              options={DAY_STARTS}
            />
          </Section>
        </div>
        <div>
          <SubmitButton>Save settings</SubmitButton>
        </div>
      </Form>
    </Formik>
  )
}
