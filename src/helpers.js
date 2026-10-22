import { API_URL } from './api'
import noPhoto from './assets/img/no-photo.svg'

export function imageUrl(path) {
  return `${API_URL}/${path}`
}

export function onImageError(event) {
  event.target.src = noPhoto
}

export function getPrice(product) {
  return product.discount_price || product.price
}

export function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽'
}

export function charText(char) {
  if (char.unit_type === 'значение') return char.value
  return `${char.value} ${char.unit_type}`
}

export function getChar(product, name) {
  const char = product.characteristics.find((c) => c.characteristic === name)
  return char ? charText(char) : ''
}

export function productTitle(product) {
  let title = product.name
  const memory = getChar(product, 'Объем встроенной памяти')
  if (memory) title += ' ' + memory
  if (product.color !== 'none') title += ' ' + product.color
  return title
}

export function uniqueBy(list, key) {
  return list.filter((p, i) => list.findIndex((x) => x[key] === p[key]) === i)
}
