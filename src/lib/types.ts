export type Product = {
  _id: string
  name: string
  description: string
  image: string
  category: string
  unit: string
  price: number
  discountPrice: number
  finalPrice: number
  stock: number
  store: string
  storeName: string
}

export type CartItem = {
  product: Product
  quantity: number
}

export type OrderItem = {
  product: string
  name: string
  image: string
  unit: string
  price: number
  unitPrice: number
  quantity: number
}

export type Order = {
  _id: string
  orderNumber: string
  customerName: string
  storeName: string
  items: OrderItem[]
  subtotal: number
  discount: number
  deliveryCharge: number
  total: number
  delivery: { name: string; phone: string; address: string }
  paymentMethod: 'cod' | 'stripe'
  paymentStatus: 'Paid' | 'Unpaid'
  status: string
  createdAt: string
}

export type Transaction = {
  _id: string
  orderNumber: string
  customerName: string
  amount: number
  method: 'cod' | 'stripe'
  status: 'Paid' | 'Unpaid'
  transactionId: string
  createdAt: string
}

export type ChartPoint = { name: string; value: number }
export type TrendPoint = { date: string; value: number }