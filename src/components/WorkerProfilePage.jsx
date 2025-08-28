import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  MapPin, 
  Briefcase, 
  Plus,
  Edit,
  Save,
  X,
  Star,
  Loader2
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

const WorkerProfilePage = () => {
  const { getAuthHeaders, currentUser } = useAuth()
  const [profile, setProfile] = useState(null)
  const [professions, setProfessions] = useState([])
  const [offers, setOffers] = useState([])
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingProfile, setEditingProfile] = useState(false)
  const [editingOffer, setEditingOffer] = useState(null)
  const [newOffer, setNewOffer] = useState({
    profession_id: '',
    title: '',
    description: '',
    min_price: '',
    max_price: ''
  })

  const [profileForm, setProfileForm] = useState({
    name: '',
    bio: '',
    address_reference: '',
    latitude: '',
    longitude: '',
    coverage_radius: 10,
    professions: []
  })

  useEffect(() => {
    fetchProfessions()
    fetchWorkerProfile()
    fetchOffers()
    fetchReviews()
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

  const fetchWorkerProfile = async () => {
    try {
      const response = await fetch(`/api/worker/${currentUser.user_id}`)
      if (response.ok) {
        const data = await response.json()
        setProfile(data)
        setProfileForm({
          name: data.name || '',
          bio: data.bio || '',
          address_reference: data.address_reference || '',
          latitude: data.latitude || '',
          longitude: data.longitude || '',
          coverage_radius: data.coverage_radius || 10,
          professions: data.professions?.map(p => p.id) || []
        })
      }
    } catch (error) {
      console.error('Error fetching worker profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchOffers = async () => {
    try {
      const response = await fetch(`/api/worker/${currentUser.user_id}/offers`)
      if (response.ok) {
        const data = await response.json()
        setOffers(data)
      }
    } catch (error) {
      console.error('Error fetching offers:', error)
    }
  }

  const fetchReviews = async () => {
    try {
      const response = await fetch(`/api/worker/${currentUser.user_id}/reviews`)
      if (response.ok) {
        const data = await response.json()
        setReviews(data)
      }
    } catch (error) {
      console.error('Error fetching reviews:', error)
    }
  }

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setProfileForm(prev => ({
            ...prev,
            latitude: position.coords.latitude.toString(),
            longitude: position.coords.longitude.toString()
          }))
        },
        (error) => {
          console.error('Error getting location:', error)
          alert('No se pudo obtener la ubicación')
        }
      )
    }
  }

  const saveProfile = async () => {
    try {
      const response = await fetch('/api/worker/profile', {
        method: 'POST',
        headers: {
          ...getAuthHeaders(),
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...profileForm,
          latitude: parseFloat(profileForm.latitude),
          longitude: parseFloat(profileForm.longitude)
        })
      })

      if (response.ok) {
        setEditingProfile(false)
        fetchWorkerProfile()
        alert('Perfil actualizado exitosamente')
      } else {
        alert('Error al actualizar el perfil')
      }
    } catch (error) {
      console.error('Error saving profile:', error)
      alert('Error al actualizar el perfil')
    }
  }

  const createOffer = async () => {
    try {
      const response = await fetch('/api/offers', {
        method: 'POST',
        headers: {
          ...getAuthHeaders(),
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...newOffer,
          profession_id: parseInt(newOffer.profession_id),
          min_price: newOffer.min_price ? parseFloat(newOffer.min_price) : null,
          max_price: newOffer.max_price ? parseFloat(newOffer.max_price) : null
        })
      })

      if (response.ok) {
        setNewOffer({
          profession_id: '',
          title: '',
          description: '',
          min_price: '',
          max_price: ''
        })
        fetchOffers()
        alert('Oferta creada exitosamente')
      } else {
        alert('Error al crear la oferta')
      }
    } catch (error) {
      console.error('Error creating offer:', error)
      alert('Error al crear la oferta')
    }
  }

  const updateOffer = async (offerId, offerData) => {
    try {
      const response = await fetch(`/api/offers/${offerId}`, {
        method: 'PUT',
        headers: {
          ...getAuthHeaders(),
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(offerData)
      })

      if (response.ok) {
        setEditingOffer(null)
        fetchOffers()
        alert('Oferta actualizada exitosamente')
      } else {
        alert('Error al actualizar la oferta')
      }
    } catch (error) {
      console.error('Error updating offer:', error)
      alert('Error al actualizar la oferta')
    }
  }

  const deleteOffer = async (offerId) => {
    if (confirm('¿Estás seguro de que quieres eliminar esta oferta?')) {
      try {
        const response = await fetch(`/api/offers/${offerId}`, {
          method: 'DELETE',
          headers: getAuthHeaders()
        })

        if (response.ok) {
          fetchOffers()
          alert('Oferta eliminada exitosamente')
        } else {
          alert('Error al eliminar la oferta')
        }
      } catch (error) {
        console.error('Error deleting offer:', error)
        alert('Error al eliminar la oferta')
      }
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
            Mi Perfil de Trabajador
          </h1>
          <p className="text-gray-600">
            Gestiona tu información profesional y ofertas de servicios
          </p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList>
            <TabsTrigger value="profile">Perfil</TabsTrigger>
            <TabsTrigger value="offers">Mis Ofertas</TabsTrigger>
            <TabsTrigger value="reviews">Reseñas</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Información del Perfil
                  </CardTitle>
                  <Button
                    variant={editingProfile ? "outline" : "default"}
                    onClick={() => setEditingProfile(!editingProfile)}
                  >
                    {editingProfile ? (
                      <>
                        <X className="w-4 h-4 mr-2" />
                        Cancelar
                      </>
                    ) : (
                      <>
                        <Edit className="w-4 h-4 mr-2" />
                        Editar
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {editingProfile ? (
                  <>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Nombre</Label>
                        <Input
                          id="name"
                          value={profileForm.name}
                          onChange={(e) => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="coverage_radius">Radio de cobertura (km)</Label>
                        <Input
                          id="coverage_radius"
                          type="number"
                          value={profileForm.coverage_radius}
                          onChange={(e) => setProfileForm(prev => ({ ...prev, coverage_radius: parseInt(e.target.value) }))}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="bio">Biografía</Label>
                      <Textarea
                        id="bio"
                        value={profileForm.bio}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, bio: e.target.value }))}
                        placeholder="Describe tu experiencia y servicios..."
                      />
                    </div>

                    <div>
                      <Label htmlFor="address">Dirección de referencia</Label>
                      <Input
                        id="address"
                        value={profileForm.address_reference}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, address_reference: e.target.value }))}
                      />
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="latitude">Latitud</Label>
                        <Input
                          id="latitude"
                          value={profileForm.latitude}
                          onChange={(e) => setProfileForm(prev => ({ ...prev, latitude: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="longitude">Longitud</Label>
                        <Input
                          id="longitude"
                          value={profileForm.longitude}
                          onChange={(e) => setProfileForm(prev => ({ ...prev, longitude: e.target.value }))}
                        />
                      </div>
                      <div className="flex items-end">
                        <Button onClick={getCurrentLocation} variant="outline">
                          <MapPin className="w-4 h-4 mr-2" />
                          Obtener ubicación
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label>Profesiones</Label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                        {professions.map((profession) => (
                          <div key={profession.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={`profession-${profession.id}`}
                              checked={profileForm.professions.includes(profession.id)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setProfileForm(prev => ({
                                    ...prev,
                                    professions: [...prev.professions, profession.id]
                                  }))
                                } else {
                                  setProfileForm(prev => ({
                                    ...prev,
                                    professions: prev.professions.filter(id => id !== profession.id)
                                  }))
                                }
                              }}
                            />
                            <Label htmlFor={`profession-${profession.id}`} className="text-sm">
                              {profession.name}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button onClick={saveProfile} className="w-full">
                      <Save className="w-4 h-4 mr-2" />
                      Guardar Cambios
                    </Button>
                  </>
                ) : (
                  <>
                    {profile ? (
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold text-lg">{profile.name}</h3>
                          <p className="text-gray-600">{profile.bio}</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label>Dirección</Label>
                            <p className="text-gray-700">{profile.address_reference || 'No especificada'}</p>
                          </div>
                          <div>
                            <Label>Radio de cobertura</Label>
                            <p className="text-gray-700">{profile.coverage_radius} km</p>
                          </div>
                        </div>

                        <div>
                          <Label>Profesiones</Label>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {profile.professions?.map((profession) => (
                              <Badge key={profession.id} variant="secondary">
                                {profession.name}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label>Rating promedio</Label>
                            <div className="flex items-center gap-2">
                              {renderStars(profile.average_rating)}
                              <span>{profile.average_rating.toFixed(1)}</span>
                            </div>
                          </div>
                          <div>
                            <Label>Total de reseñas</Label>
                            <p className="text-gray-700">{profile.review_count}</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <p className="text-gray-600 mb-4">No tienes un perfil de trabajador configurado</p>
                        <Button onClick={() => setEditingProfile(true)}>
                          Crear Perfil
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="offers">
            <div className="space-y-6">
              {/* Crear nueva oferta */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Nueva Oferta
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="new-profession">Profesión</Label>
                      <Select value={newOffer.profession_id} onValueChange={(value) => setNewOffer(prev => ({ ...prev, profession_id: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona una profesión" />
                        </SelectTrigger>
                        <SelectContent>
                          {professions.map((profession) => (
                            <SelectItem key={profession.id} value={profession.id.toString()}>
                              {profession.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="new-title">Título</Label>
                      <Input
                        id="new-title"
                        value={newOffer.title}
                        onChange={(e) => setNewOffer(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Ej: Instalación eléctrica residencial"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="new-description">Descripción</Label>
                    <Textarea
                      id="new-description"
                      value={newOffer.description}
                      onChange={(e) => setNewOffer(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe el servicio que ofreces..."
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="new-min-price">Precio mínimo</Label>
                      <Input
                        id="new-min-price"
                        type="number"
                        value={newOffer.min_price}
                        onChange={(e) => setNewOffer(prev => ({ ...prev, min_price: e.target.value }))}
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <Label htmlFor="new-max-price">Precio máximo</Label>
                      <Input
                        id="new-max-price"
                        type="number"
                        value={newOffer.max_price}
                        onChange={(e) => setNewOffer(prev => ({ ...prev, max_price: e.target.value }))}
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <Button onClick={createOffer} disabled={!newOffer.profession_id || !newOffer.title}>
                    <Plus className="w-4 h-4 mr-2" />
                    Crear Oferta
                  </Button>
                </CardContent>
              </Card>

              {/* Lista de ofertas */}
              <div className="space-y-4">
                {offers.map((offer) => (
                  <Card key={offer.id}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold">{offer.title}</h3>
                          <p className="text-gray-600 mt-1">{offer.description}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                            <span>
                              Precio: ${offer.min_price || 0} - ${offer.max_price || 0}
                            </span>
                            <Badge variant={offer.is_active ? "default" : "secondary"}>
                              {offer.is_active ? "Activa" : "Inactiva"}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => deleteOffer(offer.id)}>
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reviews">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5" />
                  Reseñas de Clientes
                </CardTitle>
              </CardHeader>
              <CardContent>
                {reviews.length === 0 ? (
                  <div className="text-center py-8">
                    <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Aún no tienes reseñas</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b pb-4 last:border-b-0">
                        <div className="flex items-center gap-2 mb-2">
                          {renderStars(review.rating)}
                          <span className="text-sm text-gray-500">
                            {new Date(review.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default WorkerProfilePage

