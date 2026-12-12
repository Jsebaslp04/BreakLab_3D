import { AppRouter } from './componentes/Router/AppRouter'
import { TopBanner } from './componentes/TopBanner'
import { Menu } from './componentes/Menu'
import { Footer } from './componentes/Footer'
import { WhatsAppButton } from './componentes/WhatsAppButton'
import { CartProvider } from './componentes/context/CartContext'
import { ErrorBoundary } from './componentes/ErrorBoundary'
import { MagicParticles } from './componentes/MagicParticles'
import { ExtruderCursor } from './componentes/ExtruderCursor'
import styles from './App.module.css'

function App() {

  return (
    <CartProvider>
      <MagicParticles />
      <ExtruderCursor />
      <TopBanner />
      <Menu />
      <main id="main-content">
        <ErrorBoundary>
          <AppRouter />
        </ErrorBoundary>
      </main>
      <Footer />
      <WhatsAppButton />
    </CartProvider>
  )
}

export default App
