import axios from 'axios'
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' })
export async function getSchemes() {
  const { data } = await api.get('/schemes')
  return data
}
export async function findEligibleSchemes(profile) {
  const { data } = await api.post('/schemes/eligible', profile)
  return data
}
