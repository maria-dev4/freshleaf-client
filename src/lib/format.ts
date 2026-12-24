export const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Ready for Delivery',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
]

export const money = (value: number) => `৳${value.toLocaleString('en-US')}`

export const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })

export const statusClasses: Record<string, string> = {
  Pending: 'bg-sun/50 text-ink',
  Confirmed: 'bg-secondary text-ink',
  'Ready for Delivery': 'bg-mint text-ink',
  'Out for Delivery': 'bg-peach/60 text-ink',
  Delivered: 'bg-primary text-ink',
  Cancelled: 'bg-red-100 text-red-800',
  Paid: 'bg-primary text-ink',
  Unpaid: 'bg-orange-100 text-orange-900',
  Processing: 'bg-primary/60 text-ink',
}