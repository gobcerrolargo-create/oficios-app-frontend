import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { 
  Search, 
  MapPin, 
  Star, 
  Phone, 
  Heart,
  Filter,
  Loader2
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

const SearchPage = () => {
  const { getAuthHeaders } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProfession, setSelectedProfession] = useState('')
  const [radius, setRadius] = useState([10])
  const [minRating, setMinRating] = useState([0])
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [location, setLocation] = useState(null)
  const [workers, setWorkers] = useState([])
  const [professions, setProfessions] = useState([])
  const [loading, setLoading] = useState(false)
  const [locationLoading, setLocationLoading] = useState(false)

  useEffect(() => {
    fetchProfessions()
    getCurrentLocation()
  }, [])

  const fetchProfessions = async () => {
    try {
      const response = await fetch('/api/professions')
      if (response.ok) {
        const data = await response.json()
        setProfessions(data)
      }
    } catch (error) {
      console.error('Error fetching professions:', error)
    }
  }

  const getCurrentLocation = () => {
    setLocationLoading(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          })
          setLocationLoading(false)
        },
        (error) => {
          console.error('Error getting location:', error)
          setLocationLoading(false)
        }
      )
    } else {
      setLocationLoading(false)
    }
  }

  const searchWorkers = async () => {
    if (!location) {
      alert('Por favor permite el acceso a tu ubicación para buscar trabajadores cerca de ti')
      return
    }

    setLoading(true)
    try {
      const params = new URLSearchParams({
        latitude: location.latitude.toString(),
        longitude: location.longitude.toString(),
        radius: radius[0].toString(),
        min_rating: minRating[0].toString()
      })

      if (selectedProfession) {
        params.append('profession_id', selectedProfession)
      }

      if (priceRange[0] > 0) {
        params.append('min_price', priceRange[0].toString())
      }

      if (priceRange[1] < 1000) {
        params.append('max_price', priceRange[1].toString())
      }

      const response = await fetch(`/api/workers/search?${params}`)
      if (response.ok) {
        const data = await response.json()
        setWorkers(data)
      } else {
        console.error('Error searching workers')
      }
    } catch (error) {
      console.error('Error searching workers:', error)
    } finally {
      setLoading(false)
    }
  }

  const addToFavorites = async (workerId) => {
    try {
      const response = await fetch(`/api/favorites/${workerId}`, {
        method: 'POST',
        headers: {
          ...getAuthHeaders(),
          'Content-Type': 'application/json'
        }
      })

      if (response.ok) {
        // Actualizar el estado local o mostrar notificación
        alert('Trabajador agregado a favoritos')
      }
    } catch (error) {
      console.error('Error adding to favorites:', error)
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Buscar Trabajadores
          </h1>
          <p className="text-gray-600">
            Encuentra profesionales cerca de tu ubicación
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filtros */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filtros
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Profesión */}
                <div>
                  <Label htmlFor="profession">Profesión</Label>
                  <Select value={selectedProfession} onValueChange={setSelectedProfession}>
                    <SelectTrigger>
                      <SelectValue placeholder="Todas las profesiones" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Todas las profesiones</SelectItem>
                      {professions.map((profession) => (
                        <SelectItem key={profession.id} value={profession.id.toString()}>
                          {profession.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Radio de búsqueda */}
                <div>
                  <Label>Radio de búsqueda: {radius[0]} km</Label>
                  <Slider
                    value={radius}
                    onValueChange={setRadius}
                    max={50}
                    min={1}
                    step={1}
                    className="mt-2"
                  />
                </div>

                {/* Rating mínimo */}
                <div>
                  <Label>Rating mínimo: {minRating[0]} estrellas</Label>
                  <Slider
                    value={minRating}
                    onValueChange={setMinRating}
                    max={5}
                    min={0}
                    step={0.5}
                    className="mt-2"
                  />
                </div>

                {/* Rango de precios */}
                <div>
                  <Label>Rango de precios: ${priceRange[0]} - ${priceRange[1]}</Label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={1000}
                    min={0}
                    step={50}
                    className="mt-2"
                  />
                </div>

                {/* Ubicación */}
                <div>
                  <Label>Ubicación</Label>
                  <div className="flex items-center gap-2 mt-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    {locationLoading ? (
                      <span className="text-sm text-gray-500">Obteniendo ubicación...</span>
                    ) : location ? (
                      <span className="text-sm text-green-600">Ubicación detectada</span>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={getCurrentLocation}
                      >
                        Obtener ubicación
                      </Button>
                    )}
                  </div>
                </div>

                <Button 
                  onClick={searchWorkers} 
                  className="w-full"
                  disabled={loading || !location}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Buscando...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Buscar
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Resultados */}
          <div className="lg:col-span-3">
            {workers.length === 0 && !loading ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No hay resultados
                  </h3>
                  <p className="text-gray-600">
                    Ajusta los filtros o busca en un área más amplia
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {workers.map((worker) => (
                  <motion.div
                    key={worker.worker_id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-xl font-semibold text-gray-900">
                                {worker.name}
                              </h3>
                              {worker.is_verified && (
                                <Badge variant="secondary" className="bg-green-100 text-green-800">
                                  Verificado
                                </Badge>
                              )}
                            </div>

                            <div className="flex items-center gap-2 mb-2">
                              {renderStars(worker.rating)}
                              <span className="text-sm text-gray-600">
                                {worker.rating.toFixed(1)} ({worker.review_count} reseñas)
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-3">
                              {worker.professions.map((profession, index) => (
                                <Badge key={index} variant="outline">
                                  {profession}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {worker.distance ? `${worker.distance} km` : 'Distancia no disponible'}
                              </div>
                              {worker.estimated_price && (
                                <div>
                                  Precio estimado: {worker.estimated_price}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => addToFavorites(worker.worker_id)}
                            >
                              <Heart className="w-4 h-4" />
                            </Button>
                            <Button size="sm">
                              <Phone className="w-4 h-4 mr-2" />
                              Contactar
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchPage

