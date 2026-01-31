'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Download,
  Play,
  Lock,
  Truck,
  CheckCircle2,
  Shield,
  Zap,
  Users,
  Github,
  Twitter,
  Linkedin,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function SivarChainLanding() {
  const [activeTab, setActiveTab] = useState('vendedores')

  const roles = {
    vendedores: {
      title: 'Para Vendedores',
      icon: '🏪',
      description:
        'Vende más sin miedo a estafas. Genera links de pago seguros con escrow inteligente.',
      features: [
        'Links de pago protegidos con Smart Contracts',
        'Recibe dinero al instante tras confirmación de entrega',
        'Sin comisiones ocultas',
      ],
    },
    encomenderos: {
      title: 'Para Encomenderos',
      icon: '🛵',
      description:
        'Gana dinero extra en tus rutas diarias hacia el interior del país.',
      features: [
        'Comisión por cada entrega',
        'Flexibilidad de horarios y rutas',
        'Seguimiento GPS en tiempo real',
      ],
    },
    tiendas: {
      title: 'Para Tiendas (Casilleros)',
      icon: '🏬',
      description:
        'Monetiza tu espacio recibiendo paquetes de vecinos y clientes.',
      features: [
        'Ingresos adicionales por recepción de paquetes',
        'Sistema de almacenamiento seguro',
        'Notificaciones automáticas a clientes',
      ],
    },
  }

  const howItWorks = [
    {
      number: '1',
      title: 'Pago en Escrow',
      description:
        'El comprador paga, pero el dinero se protege en la Blockchain hasta confirmar la entrega.',
      icon: '🔒',
    },
    {
      number: '2',
      title: 'Logística Colaborativa',
      description:
        'Una red descentralizada de encomenderos y casilleros mueve tu paquete de forma segura.',
      icon: '🚚',
    },
    {
      number: '3',
      title: 'Entrega y Liberación',
      description:
        'Al escanear el QR de entrega, el vendedor recibe su pago al instante en USDC.',
      icon: '✓',
    },
  ]

  const products = [
    {
      id: 1,
      name: 'Laptop Gaming',
      price: '$899',
      image: '💻',
      verified: true,
    },
    {
      id: 2,
      name: 'Ropa Importada',
      price: '$45',
      image: '👕',
      verified: true,
    },
    {
      id: 3,
      name: 'Repuestos Auto',
      price: '$120',
      image: '⚙️',
      verified: true,
    },
    {
      id: 4,
      name: 'Accesorios Tech',
      price: '$30',
      image: '🎧',
      verified: true,
    },
    {
      id: 5,
      name: 'Zapatos Deportivos',
      price: '$85',
      image: '👟',
      verified: true,
    },
    {
      id: 6,
      name: 'Herramientas Pro',
      price: '$200',
      image: '🔧',
      verified: true,
    },
  ]

  const technologies = [
    { name: 'Polygon', icon: '⛓️' },
    { name: 'Base', icon: '🌐' },
    { name: 'Vudy', icon: '💳' },
    { name: 'PAQ Wallet', icon: '🏦' },
    { name: 'USDC', icon: '💵' },
    { name: 'React Native', icon: '⚛️' },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <motion.section
        className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(https://cdn-pro.elsalvador.com/wp-content/uploads/2024/04/metrogalerias-ventas-por-encomiendas-comercio-21.jpg)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Dark overlay for text readability */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/90 to-background/80"></div>
        {/* Background gradient elements */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {/* Left content */}
            <motion.div variants={fadeInUp} className="space-y-6">
              <div>
                <motion.div
                  className="mb-4 inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-sm font-medium text-accent">
                    📱 App Móvil - Beta Disponible
                  </span>
                </motion.div>
                <h1 className="text-5xl sm:text-6xl font-bold leading-tight text-balance">
                  La App de Logística Descentralizada para{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">
                    El Salvador
                  </span>
                </h1>
              </div>

              <p className="text-xl text-muted-foreground leading-relaxed">
                Descarga SivarChain en tu celular. La primera app logística que protege tu dinero con Smart Contracts. Vende, envía y gana en El Salvador desde tu móvil.
              </p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 pt-4"
                variants={fadeInUp}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    className="w-full sm:w-auto gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Download className="w-5 h-5" />
                    Descargar App (Beta)
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto gap-2 border-accent/30 hover:bg-accent/10 text-accent bg-transparent"
                  >
                    <Play className="w-5 h-5" />
                    Ver Demo
                  </Button>
                </motion.div>
              </motion.div>

              {/* Stats */}
              <motion.div
                className="grid grid-cols-3 gap-4 pt-8"
                variants={fadeInUp}
              >
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-accent">1000+</p>
                  <p className="text-sm text-muted-foreground">Usuarios Beta</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-accent">$50K+</p>
                  <p className="text-sm text-muted-foreground">Volumen</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-accent">24h</p>
                  <p className="text-sm text-muted-foreground">Soporte</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right side - Mockup visualization */}
            <motion.div
              variants={fadeInUp}
              className="relative h-96 lg:h-full lg:min-h-96"
            >
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Animated phone frame mockup */}
                <motion.div
                  className="relative w-48 h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl border-8 border-card p-3 shadow-2xl"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <div className="w-full h-full bg-gradient-to-b from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center border border-primary/20">
                    <div className="text-center space-y-4">
                      <div className="text-5xl">🗺️</div>
                      <p className="text-sm font-semibold text-accent">
                        SivarChain App
                      </p>
                      <p className="text-xs text-muted-foreground">
                        El Salvador
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Decorative elements */}
                <motion.div
                  className="absolute top-10 right-10 w-20 h-20 bg-accent/10 rounded-lg border border-accent/20 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                >
                  <Shield className="w-10 h-10 text-accent" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="mx-auto max-w-6xl">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Cómo Funciona
            </h2>
            <p className="text-xl text-muted-foreground">
              El flujo de confianza que protege cada transacción
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {howItWorks.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="relative group"
              >
                {/* Connector line */}
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[40%] h-0.5 bg-gradient-to-r from-primary/50 to-transparent"></div>
                )}

                <div className="relative p-6 rounded-xl bg-background border border-primary/20 hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-primary/20">
                  {/* Number badge */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-background text-lg">
                    {step.number}
                  </div>

                  <div className="text-4xl mb-4 mt-4">{step.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Roles Section */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="mx-auto max-w-6xl">
          <motion.div
            className="text-center mb-12"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Para Quién es SivarChain
            </h2>
            <p className="text-xl text-muted-foreground">
              Una plataforma diseñada para todos los actores de la logística
            </p>
          </motion.div>

          {/* Tabs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-12 justify-center"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {Object.entries(roles).map(([key, role]) => (
              <motion.button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === key
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                    : 'bg-card border border-primary/20 text-foreground hover:border-accent/50'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {role.icon} {role.title}
              </motion.button>
            ))}
          </motion.div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            className="grid md:grid-cols-2 gap-8 items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="space-y-6">
              <h3 className="text-3xl font-bold">
                {roles[activeTab as keyof typeof roles].title}
              </h3>
              <p className="text-lg text-muted-foreground">
                {roles[activeTab as keyof typeof roles].description}
              </p>
              <div className="space-y-3">
                {roles[activeTab as keyof typeof roles].features.map(
                  (feature, i) => (
                    <motion.div
                      key={i}
                      className="flex gap-3 items-start"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <span className="text-muted-foreground">{feature}</span>
                    </motion.div>
                  ),
                )}
              </div>
              <Button className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                Empezar Ahora <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            <motion.div
              className="relative h-80 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/20 flex items-center justify-center"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="text-center space-y-4">
                <div className="text-7xl">
                  {roles[activeTab as keyof typeof roles].icon}
                </div>
                <p className="text-sm text-muted-foreground">
                  {roles[activeTab as keyof typeof roles].title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Marketplace Preview */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="mx-auto max-w-6xl">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Marketplace en tu Celular
            </h2>
            <p className="text-xl text-muted-foreground">
              Dentro de la app: explora miles de productos verificados y protegidos con Smart Contracts
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                variants={fadeInUp}
                className="group relative p-6 rounded-xl bg-background border border-primary/20 hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-primary/20 cursor-pointer"
                whileHover={{ y: -5 }}
              >
                <div className="text-6xl mb-4 text-center group-hover:scale-110 transition-transform">
                  {product.image}
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-lg text-balance">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-accent">
                      {product.price}
                    </span>
                    {product.verified && (
                      <div className="px-2 py-1 bg-accent/20 rounded-lg border border-accent/50 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-accent" />
                        <span className="text-xs text-accent font-semibold">
                          Verificado
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Escrow badge */}
                <div className="mt-4 pt-4 border-t border-primary/10">
                  <p className="text-xs text-muted-foreground flex items-center gap-2">
                    <Lock className="w-3 h-3" /> Protegido con Escrow
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Technology Stack */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="mx-auto max-w-6xl">
          <motion.div
            className="text-center mb-12"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Infraestructura Web3 + Fintech para El Salvador
            </h2>
            <p className="text-lg text-muted-foreground">
              Pagos en USDC con trazabilidad total. Vudy y PAQ Wallet aseguran que tu dinero llegue a tiempo.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {technologies.map((tech, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="p-6 rounded-lg bg-card border border-primary/20 hover:border-accent/50 transition-all text-center group hover:shadow-lg hover:shadow-primary/20"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {tech.icon}
                </div>
                <p className="font-semibold">{tech.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Business Model Section */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50 border-t border-primary/20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="mx-auto max-w-6xl">
          <motion.div
            className="text-center mb-12"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Modelo de Negocio Transparente
            </h2>
            <p className="text-lg text-muted-foreground">
              Ganamos 1% por cada paquete que se mueve en la plataforma
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div
              variants={fadeInUp}
              className="p-8 rounded-lg bg-background border border-primary/20 hover:border-accent/50 transition-all"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-3">Para Ti es Gratis</h3>
              <p className="text-muted-foreground">
                Usa la plataforma sin costo. Tu dinero está protegido en Smart Contracts sin comisiones ocultas.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="p-8 rounded-lg bg-background border border-accent/20 hover:border-accent/50 transition-all"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-5xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3">Nuestro Modelo</h3>
              <p className="text-muted-foreground">
                Ganamos 1% por cada transacción. A mayor volumen de paquetes, más sostenible es el sistema.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="p-8 rounded-lg bg-background border border-primary/20 hover:border-accent/50 transition-all"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-xl font-bold mb-3">Escalable</h3>
              <p className="text-muted-foreground">
                Nuestro crecimiento depende del tuyo. Mientras más comerciantes usen SivarChain, mejor para todos.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="mx-auto max-w-4xl">
          <motion.div
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-card to-accent/20 border border-primary/30 p-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-10"></div>

            <Zap className="w-12 h-12 text-accent mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              ¿Listo para comenzar?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Únete a la revolución de la logística descentralizada en El
              Salvador
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={fadeInUp}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <Download className="w-5 h-5" />
                  Descargar Ahora
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-primary/50 hover:bg-primary/10 text-primary bg-transparent"
                >
                  Leer Whitepaper
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        className="border-t border-primary/20 bg-card/50 py-12 px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Shield className="w-6 h-6 text-accent" /> SivarChain
              </h3>
              <p className="text-sm text-muted-foreground">
                Logística descentralizada para El Salvador
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Producto</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition">
                    Características
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition">
                    Precios
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition">
                    Seguridad
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition">
                    Acerca de
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Síguenos</h4>
              <div className="flex gap-4">
                <motion.a
                  href="#"
                  className="text-muted-foreground hover:text-accent transition"
                  whileHover={{ scale: 1.2 }}
                >
                  <Twitter className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#"
                  className="text-muted-foreground hover:text-accent transition"
                  whileHover={{ scale: 1.2 }}
                >
                  <Github className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#"
                  className="text-muted-foreground hover:text-accent transition"
                  whileHover={{ scale: 1.2 }}
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
          </div>

          <div className="border-t border-primary/10 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>© 2026 SivarChain. Todos los derechos reservados.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-accent transition">
                Privacidad
              </a>
              <a href="#" className="hover:text-accent transition">
                Términos
              </a>
              <a href="#" className="hover:text-accent transition">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}
