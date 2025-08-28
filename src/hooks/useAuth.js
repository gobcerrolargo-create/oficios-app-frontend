import { useState, useEffect } from 'react'

const API_BASE_URL = '/api'

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Verificar si hay un token guardado
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('userData')
    
    if (token && userData) {
      try {
        setCurrentUser(JSON.parse(userData))
      } catch (error) {
        console.error('Error parsing user data:', error)
        localStorage.removeItem('token')
        localStorage.removeItem('userData')
      }
    }
    
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error en el inicio de sesión')
      }

      // Guardar token y datos del usuario
      localStorage.setItem('token', data.token)
      localStorage.setItem('userData', JSON.stringify({
        user_id: data.user_id,
        user_type: data.user_type,
        email: email
      }))

      setCurrentUser({
        user_id: data.user_id,
        user_type: data.user_type,
        email: email
      })

      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const register = async (email, password, phoneNumber, userType) => {
    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          phone_number: phoneNumber,
          user_type: userType
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error en el registro')
      }

      // Guardar token y datos del usuario
      localStorage.setItem('token', data.token)
      localStorage.setItem('userData', JSON.stringify({
        user_id: data.user_id,
        user_type: data.user_type,
        email: email
      }))

      setCurrentUser({
        user_id: data.user_id,
        user_type: data.user_type,
        email: email
      })

      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userData')
    setCurrentUser(null)
  }

  const getAuthHeaders = () => {
    const token = localStorage.getItem('token')
    return token ? { 'Authorization': `Bearer ${token}` } : {}
  }

  return {
    currentUser,
    loading,
    login,
    register,
    logout,
    getAuthHeaders
  }
}

