import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Heart, 
  Star, 
  MapPin, 
  Phone, 
  Trash2,
  Loader2
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

const FavoritesPage = () => {
  const { getAuthHeaders } = useAuth()
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFavorites()
  }, [])

  const fetchFavorites = async () => {
    try {
      const response = await fetch('/api/favorites', {
        headers: getAuthHeaders()
      })
      if (response.ok) {
        const data = await response.json()
        setFavorites(data)
      }
    } catch (error) {
      console.error('Error fetching favorites:', error)
    } finally {
      setLoading(false)
    }
  }

  const removeFromFavorites = async (workerId) => {
    try {
      const response = await fetch(`/api/favorites/${workerId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      })

      if (response.ok) {
        setFavorites(favorites.filter(fav => fav.worker_id !== workerId))
      } else {
        alert('Error al eliminar de favoritos')
      }
    } catch (error) {
      console.error('Error removing from favorites:', error)
      alert('Error al eliminar de favoritos')
    }
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) 
            ? 'text-yellow-400 fill-current' 
            : 'text-gray-300'
        }`}
      />
    ))
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Mis Favoritos
          </h1>
          <p className="text-gray-600">
            Trabajadores que has guardado para contactar más tarde
          </p>
        </div>

        {favorites.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No tienes favoritos aún
              </h3>
              <p className="text-gray-600 mb-6">
                Busca trabajadores y agrégalos a favoritos para encontrarlos fácilmente
              </p>
              <Button onClick={() => window.location.href = '/search'}>
                Buscar Trabajadores
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((favorite) => (
              <motion.div
                key={favorite.worker_id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="hover:shadow-lg transition-shadow h-full">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {favorite.worker_name}
                      </h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromFavorites(favorite.worker_id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      {renderStars(favorite.average_rating || 0)}
                      <span className="text-sm text-gray-600">
                        {(favorite.average_rating || 0).toFixed(1)} ({favorite.review_count || 0} reseñas)
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {favorite.professions?.map((profession, index) => (
                        <Badge key={index} variant="outline">
                          {profession}
                        </Badge>
                      ))}
                    </div>

                    <div className="space-y-2 mb-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>Radio: {favorite.coverage_radius || 10} km</span>
                      </div>
                      {favorite.address_reference && (
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{favorite.address_reference}</span>
                        </div>
                      )}
                    </div>

                    {favorite.bio && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {favorite.bio}
                      </p>
                    )}

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <Phone className="w-4 h-4 mr-2" />
                        Contactar
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.location.href = `/worker/${favorite.worker_id}`}
                      >
                        Ver Perfil
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default FavoritesPage

