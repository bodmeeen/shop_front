import { ref, watch, computed } from 'vue'

export interface CartItem {
  id: number
  title: string
  price: number
  category_id: number
  quantity: number // Кількість у кошику
  stock: number    // Залишок на складі
  image_url?: string | null
}

export interface AddToCartResult {
  added: boolean
  reason?: 'out_of_stock' | 'max_stock'
  stock?: number
}

function loadSavedCart(): CartItem[] {
  const savedCart = localStorage.getItem('my_cart')
  if (!savedCart) return []
  try {
    const parsed = JSON.parse(savedCart)
    if (!Array.isArray(parsed)) return []
    return parsed.map((item: any) => ({
      ...item,
      quantity: Math.max(1, Number(item.quantity) || 1),
      stock: typeof item.stock === 'number' && item.stock > 0 ? item.stock : Math.max(1, Number(item.quantity) || 1),
    }))
  } catch {
    localStorage.removeItem('my_cart')
    return []
  }
}

const cart = ref<CartItem[]>(loadSavedCart())

watch(
  cart,
  (newCart) => {
    localStorage.setItem('my_cart', JSON.stringify(newCart))
  },
  { deep: true }
)

const cartCount = computed(() =>
  cart.value.reduce((sum, item) => sum + item.quantity, 0)
)

function addToCart(product: {
  id: number
  title: string
  price: number
  category_id: number
  quantity: number
  image_url?: string | null
}): AddToCartResult {
  const availableStock = Number(product.quantity) || 0
  if (availableStock <= 0) {
    return { added: false, reason: 'out_of_stock', stock: 0 }
  }

  const existingItem = cart.value.find((item) => item.id === product.id)

  if (existingItem) {
    existingItem.stock = availableStock
    if (existingItem.quantity >= availableStock) {
      return { added: false, reason: 'max_stock', stock: availableStock }
    }
    existingItem.quantity += 1
    return { added: true, stock: availableStock }
  }

  cart.value.push({
    id: product.id,
    title: product.title,
    price: product.price,
    category_id: product.category_id,
    image_url: product.image_url ?? null,
    stock: availableStock,
    quantity: 1,
  })
  return { added: true, stock: availableStock }
}

function increaseQuantity(item: CartItem): AddToCartResult {
  const existingItem = cart.value.find((c) => c.id === item.id)
  if (!existingItem) return { added: false }

  if (existingItem.quantity >= existingItem.stock) {
    return { added: false, reason: 'max_stock', stock: existingItem.stock }
  }
  existingItem.quantity += 1
  return { added: true, stock: existingItem.stock }
}

function decreaseQuantity(product: { id: number }) {
  const existingItem = cart.value.find((item) => item.id === product.id)
  if (existingItem) {
    if (existingItem.quantity > 1) {
      existingItem.quantity -= 1
    } else {
      removeFromCart(product)
    }
  }
}

function removeFromCart(product: { id: number }) {
  cart.value = cart.value.filter((item) => item.id !== product.id)
}

function clearCart() {
  cart.value = []
}

export function useCart() {
  return {
    cart,
    cartCount,
    addToCart,
    increaseQuantity,
    clearCart,
    removeFromCart,
    decreaseQuantity,
  }
}
