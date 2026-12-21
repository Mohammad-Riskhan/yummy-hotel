import { BanknoteIcon, CreditCardIcon, QrCodeIcon } from 'lucide-react'

export const PAYMENT_METHODS = {
  CASH: { label: 'Cash', icon: BanknoteIcon },
  CARD: { label: 'Card', icon: CreditCardIcon },
  QR_TRANSFER: { label: 'QR / transfer', icon: QrCodeIcon },
}

export const PAYMENT_METHOD_OPTIONS = Object.entries(PAYMENT_METHODS).map(([value, { label }]) => ({
  value,
  label,
}))
