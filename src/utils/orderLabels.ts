export const ORDER_STATUS_OPTIONS = [
  { value: 'new', label: 'Нове' },
  { value: 'confirmed', label: 'Підтверджено' },
  { value: 'processing', label: 'В обробці' },
  { value: 'shipped', label: 'Відправлено' },
  { value: 'delivered', label: 'Доставлено' },
  { value: 'cancelled', label: 'Скасовано' },
] as const

export const PAYMENT_STATUS_OPTIONS = [
  { value: 'unpaid', label: 'Не оплачено' },
  { value: 'paid', label: 'Оплачено' },
  { value: 'refunded', label: 'Повернено' },
] as const

export const DELIVERY_METHOD_OPTIONS = [
  { value: 'nova_poshta', label: 'Нова Пошта', placeholder: 'м. Київ, відділення №12 або поштомат' },
  { value: 'ukrposhta', label: 'Укрпошта', placeholder: 'м. Львів, індекс 79000, відділення №5' },
  { value: 'pickup', label: 'Самовивіз', placeholder: 'Зручний час або коментар (необов\'язково)' },
] as const

export const PAYMENT_METHOD_OPTIONS = [
  { value: 'cod', label: 'Післяплата при отриманні', hint: 'Оплата готівкою або карткою у відділенні пошти' },
  { value: 'iban', label: 'Оплата за реквізитами (IBAN)', hint: 'Менеджер надішле реквізити ФОП після підтвердження замовлення' },
] as const

export function getOrderStatusLabel(status?: string | null): string {
  if (!status) return '—'
  const found = ORDER_STATUS_OPTIONS.find((opt) => opt.value === status.toLowerCase())
  return found ? found.label : status
}

export function getOrderStatusBadgeClass(status?: string | null): string {
  switch ((status || '').toLowerCase()) {
    case 'new':
      return 'bg-yellow-100 text-yellow-800'
    case 'confirmed':
      return 'bg-indigo-100 text-indigo-800'
    case 'processing':
    case 'в обробці':
      return 'bg-blue-100 text-blue-800'
    case 'shipped':
      return 'bg-purple-100 text-purple-800'
    case 'delivered':
    case 'доставлено':
      return 'bg-green-100 text-green-800'
    case 'cancelled':
    case 'скасовано':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export function getPaymentStatusLabel(status?: string | null): string {
  if (!status) return 'Не оплачено'
  const found = PAYMENT_STATUS_OPTIONS.find((opt) => opt.value === status.toLowerCase())
  return found ? found.label : status
}

export function getPaymentStatusBadgeClass(status?: string | null): string {
  switch ((status || '').toLowerCase()) {
    case 'paid':
      return 'bg-emerald-100 text-emerald-800'
    case 'refunded':
      return 'bg-slate-200 text-slate-700'
    default:
      return 'bg-amber-100 text-amber-800'
  }
}

export function getDeliveryMethodLabel(method?: string | null): string {
  const found = DELIVERY_METHOD_OPTIONS.find((opt) => opt.value === method)
  return found ? found.label : method || 'Нова Пошта'
}

export function getPaymentMethodLabel(method?: string | null): string {
  const found = PAYMENT_METHOD_OPTIONS.find((opt) => opt.value === method)
  return found ? found.label : method || 'Післяплата при отриманні'
}

export function formatOrderDate(dateString?: string | null): string {
  if (!dateString) return '—'
  const safeDateString = dateString.includes('T')
    ? dateString
    : dateString.replace(' ', 'T') + 'Z'
  const date = new Date(safeDateString)
  if (Number.isNaN(date.getTime())) return dateString
  return date.toLocaleString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
