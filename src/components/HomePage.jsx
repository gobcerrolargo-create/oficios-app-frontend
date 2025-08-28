import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Search, 
  Briefcase, 
  Star, 
  MapPin, 
  Phone, 
  Shield,
  Users,
  Clock,
  CheckCircle
} from 'lucide-react'

const HomePage = ({ currentUser }) => {
  const features = [
    {
      icon: Search,
      title: 'Encuentra Rápido',
      description: 'Busca trabajadores por oficio y ubicación en segundos'
    },
    {
      icon: Star,
      title: 'Reseñas Reales',
      description: 'Lee opiniones de otros clientes para elegir con confianza'
    },
    {
      icon: MapPin,
      title: 'Cerca de Ti',
      description: 'Encuentra profesionales en tu zona con geolocalización'
    },
    {
      icon: Shield,
      title: 'Verificados',
      description: 'Trabajadores con teléfono e identidad verificada'
    }
  ]

  const professions = [
    'Electricista', 'Plomero', 'Albañil', 'Carpintero', 
    'Pintor', 'Cerrajero', 'Jardinero', 'Limpieza'
  ]

  const stats = [
    { number: '500+', label: 'Trabajadores' },
    { number: '1000+', label: 'Servicios Realizados' },
    { number: '4.8', label: 'Rating Promedio' },
    { number: '24/7', label: 'Disponibilidad' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Conecta con{' '}
              <span className="text-yellow-300">Trabajadores</span>
              <br />
              de tu Zona
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto"
            >
              La plataforma que une a vecinos que ofrecen servicios con personas que necesitan soluciones rápidas y confiables
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              {!currentUser ? (
                <>
                  <Button
                    size="lg"
                    className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 text-lg"
                    onClick={() => window.location.href = '/register?type=client'}
                  >
                    <Search className="w-5 h-5 mr-2" />
                    Buscar Servicios
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-700 px-8 py-3 text-lg"
                    onClick={() => window.location.href = '/register?type=worker'}
                  >
                    <Briefcase className="w-5 h-5 mr-2" />
                    Ofrecer Servicios
                  </Button>
                </>
              ) : (
                <Button
                  size="lg"
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 text-lg"
                  onClick={() => window.location.href = currentUser.user_type === 'client' ? '/search' : '/worker-profile'}
                >
                  {currentUser.user_type === 'client' ? (
                    <>
                      <Search className="w-5 h-5 mr-2" />
                      Buscar Servicios
                    </>
                  ) : (
                    <>
                      <Briefcase className="w-5 h-5 mr-2" />
                      Mi Perfil
                    </>
                  )}
                </Button>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir Oficios Locales?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Facilitamos la conexión entre trabajadores calificados y clientes que necesitan servicios de calidad
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Professions Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Servicios Disponibles
            </h2>
            <p className="text-xl text-gray-600">
              Encuentra profesionales en una amplia variedad de oficios
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {professions.map((profession, index) => (
              <motion.div
                key={profession}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 text-center border border-blue-100 hover:border-blue-300 transition-colors cursor-pointer"
              >
                <span className="text-gray-800 font-medium">{profession}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Cómo Funciona?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Para Clientes */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Para Clientes
              </h3>
              <div className="space-y-6">
                {[
                  { icon: Search, text: 'Busca el servicio que necesitas' },
                  { icon: MapPin, text: 'Filtra por ubicación y precio' },
                  { icon: Star, text: 'Lee reseñas y compara perfiles' },
                  { icon: Phone, text: 'Contacta directamente al trabajador' }
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center space-x-4"
                  >
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-gray-700">{step.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Para Trabajadores */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Para Trabajadores
              </h3>
              <div className="space-y-6">
                {[
                  { icon: Users, text: 'Crea tu perfil profesional' },
                  { icon: Briefcase, text: 'Publica tus servicios y precios' },
                  { icon: MapPin, text: 'Define tu zona de cobertura' },
                  { icon: CheckCircle, text: 'Recibe contactos de clientes' }
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center space-x-4"
                  >
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-gray-700">{step.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            ¿Listo para comenzar?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl mb-8 text-blue-100"
          >
            Únete a nuestra comunidad y conecta con trabajadores de confianza en tu zona
          </motion.p>

          {!currentUser && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3"
                onClick={() => window.location.href = '/register'}
              >
                Registrarse Gratis
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-700 px-8 py-3"
                onClick={() => window.location.href = '/login'}
              >
                Iniciar Sesión
              </Button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  )
}

export default HomePage

