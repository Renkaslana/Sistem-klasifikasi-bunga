import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
})

export async function predictFlower(imageFile) {
  const formData = new FormData()
  formData.append('image', imageFile)

  try {
    const response = await api.post('/api/predict', formData)
    return response.data
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.message || 'Failed to identify flower'
      )
    } else if (error.request) {
      throw new Error('Unable to connect to server. Please check your connection.')
    } else {
      throw new Error('An unexpected error occurred')
    }
  }
}

export async function healthCheck() {
  try {
    const response = await api.get('/api/health')
    return response.data
  } catch (error) {
    throw new Error('API health check failed')
  }
}

