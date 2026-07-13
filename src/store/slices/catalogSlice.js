import { createSlice } from '@reduxjs/toolkit'
import { brownHoodie, redHoodie, whiteHoodie, blueHoodie } from '@/assets/products'

const initialState = {
  products: [
    {
      id: 'p-1',
      name: 'Woven Raffia Tote',
      vendor: 'Lagos Leather Co.',
      vendorId: 'v-1001',
      price: 24500,
      category: 'Fashion',
      rating: 4.6,
      reviewCount: 38,
      description: 'Hand-woven raffia tote with a leather-trimmed strap. Made in small batches.',
    },
    {
      id: 'p-2',
      name: 'Noise-Isolating Earbuds',
      vendor: 'Everstock Electronics',
      vendorId: 'v-1002',
      price: 38900,
      originalPrice: 54900,
      category: 'Electronics',
      rating: 4.3,
      reviewCount: 112,
      description: '30-hour battery life, USB-C fast charge, IPX5 water resistance.',
    },
    {
      id: 'p-3',
      name: 'Ceramic Pour-Over Set',
      vendor: 'Kiln & Co.',
      vendorId: 'v-1003',
      price: 15900,
      category: 'Home',
      rating: 4.8,
      reviewCount: 61,
      // Real image via Cloudinary's public "demo" cloud — see lib/cloudinary.js.
      // Products without an `image` fall back to a category icon in ProductThumb.
      image: 'sample',
      description: 'Hand-thrown ceramic dripper and matching carafe, 500ml capacity.',
    },
    {
      id: 'p-4',
      name: 'Shea & Oat Body Cream',
      vendor: 'Bare Botanicals',
      vendorId: 'v-1004',
      price: 8500,
      originalPrice: 12000,
      category: 'Beauty',
      rating: 4.7,
      reviewCount: 204,
      description: 'Whipped shea butter with colloidal oat, fragrance-free, for sensitive skin.',
    },
    {
      id: 'p-5',
      name: 'Everyday Canvas Sneakers',
      vendor: 'Field & Form',
      vendorId: 'v-1005',
      price: 21000,
      originalPrice: 28000,
      category: 'Fashion',
      rating: 4.4,
      reviewCount: 87,
      image: 'ai/model_plain_sweatshirt',
      description: 'Low-top canvas sneakers with a recycled-rubber sole. True to size.',
    },
    {
      id: 'p-6',
      name: 'Mechanical Keyboard — 65%',
      vendor: 'Everstock Electronics',
      vendorId: 'v-1002',
      price: 54000,
      category: 'Electronics',
      rating: 4.5,
      reviewCount: 76,
      description: 'Hot-swappable switches, PBT keycaps, USB-C detachable cable.',
    },
    {
      id: 'p-7',
      name: 'Linen Table Runner',
      vendor: 'Kiln & Co.',
      vendorId: 'v-1003',
      price: 9200,
      category: 'Home',
      rating: 4.9,
      reviewCount: 29,
      description: 'Stonewashed linen, 180cm, machine washable.',
    },
    {
      id: 'p-8',
      name: 'Trail-Ready Backpack 22L',
      vendor: 'Field & Form',
      vendorId: 'v-1005',
      price: 32500,
      originalPrice: 41000,
      category: 'Sports',
      rating: 4.5,
      reviewCount: 54,
      description: 'Weatherproof shell, padded laptop sleeve, side water-bottle pockets.',
    },
    {
      id: 'p-9',
      name: 'Classic Pullover Hoodie — Sand',
      vendor: 'Field & Form',
      vendorId: 'v-1005',
      price: 19500,
      category: 'Fashion',
      rating: 4.7,
      reviewCount: 44,
      image: brownHoodie,
      description: 'Heavyweight fleece pullover with a kangaroo pocket and drawstring hood.',
    },
    {
      id: 'p-10',
      name: 'Classic Pullover Hoodie — Burgundy',
      vendor: 'Field & Form',
      vendorId: 'v-1005',
      price: 19500,
      originalPrice: 24000,
      category: 'Fashion',
      rating: 4.8,
      reviewCount: 61,
      image: redHoodie,
      description: 'Heavyweight fleece pullover with a kangaroo pocket and drawstring hood.',
    },
    {
      id: 'p-11',
      name: 'Classic Pullover Hoodie — White',
      vendor: 'Field & Form',
      vendorId: 'v-1005',
      price: 19500,
      category: 'Fashion',
      rating: 4.6,
      reviewCount: 29,
      image: whiteHoodie,
      description: 'Heavyweight fleece pullover with a kangaroo pocket and drawstring hood.',
    },
    {
      id: 'p-12',
      name: 'Classic Pullover Hoodie — Sky Blue',
      vendor: 'Field & Form',
      vendorId: 'v-1005',
      price: 19500,
      category: 'Fashion',
      rating: 4.7,
      reviewCount: 33,
      image: blueHoodie,
      description: 'Heavyweight fleece pullover with a kangaroo pocket and drawstring hood.',
    },
  ],
  cart: [], // { productId, quantity }
  productReviews: [
    { id: 'pr-1', productId: 'p-1', rating: 5, comment: 'Better quality than I expected for the price — the strap is genuinely sturdy leather.', author: 'Ijeoma A.', createdAt: '2026-06-28T10:00:00Z' },
    { id: 'pr-2', productId: 'p-1', rating: 4, comment: 'Lovely tote, arrived a bit later than the estimate said.', author: 'Tunde O.', createdAt: '2026-06-30T10:00:00Z' },
    { id: 'pr-3', productId: 'p-2', rating: 4, comment: 'Battery life claim checks out. Bass is a little light for my taste.', author: 'Femi K.', createdAt: '2026-07-02T10:00:00Z' },
    { id: 'pr-4', productId: 'p-3', rating: 5, comment: 'The carafe pours perfectly, zero drips. Beautiful glaze in person.', author: 'Chiamaka N.', createdAt: '2026-07-04T10:00:00Z' },
    { id: 'pr-5', productId: 'p-4', rating: 5, comment: 'Cleared up the dry patches on my hands within a week.', author: 'Bola S.', createdAt: '2026-07-01T10:00:00Z' },
  ],
  vendorReviews: [
    { vendorId: 'v-1001', customerId: 'c-1', rating: 5, comment: 'Fast dispatch and the packaging was lovely — felt like a gift.', orderId: 'o-101', createdAt: '2026-06-29T10:00:00Z' },
    { vendorId: 'v-1002', customerId: 'c-2', rating: 4, comment: 'Good communication when my delivery was delayed a day.', orderId: 'o-102', createdAt: '2026-07-03T10:00:00Z' },
  ],
  orders: [
    { id: 'o-101', productId: 'p-1', quantity: 1, status: 'Delivered', placedAt: '2026-06-27T09:00:00Z' },
    { id: 'o-102', productId: 'p-2', quantity: 1, status: 'In transit', placedAt: '2026-07-03T09:00:00Z' },
    { id: 'o-103', productId: 'p-4', quantity: 2, status: 'Processing', placedAt: '2026-07-08T09:00:00Z' },
  ],
}

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {
    addToCart(state, action) {
      const existing = state.cart.find((c) => c.productId === action.payload)
      if (existing) existing.quantity += 1
      else state.cart.push({ productId: action.payload, quantity: 1 })
    },
    removeFromCart(state, action) {
      state.cart = state.cart.filter((c) => c.productId !== action.payload)
    },
    addVendorReview(state, action) {
      state.vendorReviews.push({ ...action.payload, createdAt: new Date().toISOString() })
    },
    addProductReview(state, action) {
      state.productReviews.push({
        id: `pr-${Date.now()}`,
        ...action.payload,
        createdAt: new Date().toISOString(),
      })
    },
    clearCart(state) {
      state.cart = []
    },
  },
})

export const { addToCart, removeFromCart, addVendorReview, addProductReview, clearCart } =
  catalogSlice.actions
export default catalogSlice.reducer
