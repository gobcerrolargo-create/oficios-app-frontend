import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './components/HomePage'
import LoginPage from './components/LoginPage'
import RegisterPage from './components/RegisterPage'
import SearchPage from './components/SearchPage'
import WorkerProfilePage from './components/WorkerProfilePage'
import FavoritesPage from './components/FavoritesPage'
import { useAuth } from './hooks/useAuth'
import './App.css'

function App() {
  const { currentUser, loading, login, register, logout } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <Router>
      <Routes>
        {/* Rutas públicas */}
        <Route 
          path="/" 
          element={
            <Layout currentUser={currentUser} onLogout={logout}>
              <HomePage currentUser={currentUser} />
            </Layout>
          } 
        />
        
        <Route 
          path="/login" 
          element={
            currentUser ? (
              <Navigate to="/" replace />
            ) : (
              <LoginPage onLogin={login} />
            )
          } 
        />
        
        <Route 
          path="/register" 
          element={
            currentUser ? (
              <Navigate to="/" replace />
            ) : (
              <RegisterPage onRegister={register} />
            )
          } 
        />

        {/* Rutas protegidas - por ahora redirigen al home */}
        <Route 
          path="/search" 
          element={
            currentUser ? (
              <Layout currentUser={currentUser} onLogout={logout}>
                <SearchPage />
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />

        <Route 
          path="/worker-profile" 
          element={
            currentUser && currentUser.user_type === 'worker' ? (
              <Layout currentUser={currentUser} onLogout={logout}>
                <WorkerProfilePage />
              </Layout>
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />

        <Route 
          path="/favorites" 
          element={
            currentUser && currentUser.user_type === 'client' ? (
              <Layout currentUser={currentUser} onLogout={logout}>
                <FavoritesPage />
              </Layout>
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />

        {/* Ruta catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App

