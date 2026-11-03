import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_STRAPI_URL || 'https://personal-portfolio-backend-qz1o.onrender.com',
  headers: { 'Content-Type': 'application/json' },
  timeout: 60000,
})

export default api