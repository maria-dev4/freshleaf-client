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