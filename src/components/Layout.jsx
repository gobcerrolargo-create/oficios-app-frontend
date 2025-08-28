import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X, User, LogOut, Heart, Search, Briefcase } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Layout = ({ children, currentUser, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const menuItems = currentUser ? [
    { 
      label: currentUser.user_type === 'worker' ? 'Mi Perfil' : 'Buscar', 
      icon: currentUser.user_type === 'worker' ? Briefcase : Search,
      href: currentUser.user_type === 'worker' ? '/worker-profile' : '/search'
    },
    ...(currentUser.user_type === 'client' ? [
      { label: 'Favoritos', icon: Heart, href: '/favorites' }
    ] : []),
  ] : []

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">Oficios Locales</span>
              </motion.div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-4">
              {currentUser ? (
                <>
                  {menuItems.map((item) => (
                    <Button
                      key={item.label}
                      variant="ghost"
                      className="flex items-center space-x-2 hover:bg-blue-50"
                      onClick={() => window.location.href = item.href}
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </Button>
                  ))}
                  <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-200">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-600" />
                      <span className="text-sm text-gray-700">
                        {currentUser.user_type === 'worker' ? 'Trabajador' : 'Cliente'}
                      </span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={onLogout}
                      className="flex items-center space-x-2"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Salir</span>
                    </Button>
                  </div>
                </>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    onClick={() => window.location.href = '/login'}
                  >
                    Iniciar Sesión
                  </Button>
                  <Button
                    onClick={() => window.location.href = '/register'}
                  >
                    Registrarse
                  </Button>
                </div>
              )}
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMobileMenu}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-200"
            >
              <div className="px-4 py-2 space-y-2">
                {currentUser ? (
                  <>
                    {menuItems.map((item) => (
                      <Button
                        key={item.label}
                        variant="ghost"
                        className="w-full justify-start flex items-center space-x-2"
                        onClick={() => {
                          window.location.href = item.href
                          setIsMobileMenuOpen(false)
                        }}
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </Button>
                    ))}
                    <div className="pt-2 border-t border-gray-200">
                      <div className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700">
                        <User className="w-4 h-4" />
                        <span>{currentUser.user_type === 'worker' ? 'Trabajador' : 'Cliente'}</span>
                      </div>
                      <Button
                        variant="outline"
                        className="w-full justify-start flex items-center space-x-2"
                        onClick={() => {
                          onLogout()
                          setIsMobileMenuOpen(false)
                        }}
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Salir</span>
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => {
                        window.location.href = '/login'
                        setIsMobileMenuOpen(false)
                      }}
                    >
                      Iniciar Sesión
                    </Button>
                    <Button
                      className="w-full justify-start"
                      onClick={() => {
                        window.location.href = '/register'
                        setIsMobileMenuOpen(false)
                      }}
                    >
                      Registrarse
                    </Button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2024 Oficios Locales. Conectando vecinos con trabajadores de confianza.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout

