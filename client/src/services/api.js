import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL?.trim()

if (!baseURL && import.meta.env.DEV) {
  console.warn(
    'VITE_API_BASE_URL is not configured. Set it in client/.env before making API requests.',
  )
}

const api = axios.create({
  baseURL: baseURL || undefined,
  withCredentials: true,
})

export default api
