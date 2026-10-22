export const API_URL = 'http://localhost:1452'

export async function getProducts() {
  const res = await fetch(`${API_URL}/api/products`)
  return res.json()
}

export async function getProduct(id) {
  const res = await fetch(`${API_URL}/api/products/${id}`)
  return res.json()
}
