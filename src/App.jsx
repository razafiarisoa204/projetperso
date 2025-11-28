// App.jsx
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  useLocation,
  Navigate   // CETTE LIGNE ÉTAIT MANQUANTE !
} from 'react-router-dom'

import Navbar from './Component/Navbar'
import Footer from './accueil/Footer'

import Page from './accueil/Page'
import Service from './accueil/Service'
import Objectif from './accueil/Objectif'
import Apropos from './accueil/Apropos'
import Connexion from './connexion/Connexion'
import Inscription from './connexion/Inscription'



// Layout qui cache Navbar + Footer sur login/register
function Layout() {
  const location = useLocation()

  const hideNavbarAndFooter = 
    location.pathname === '/login' || 
    location.pathname === '/register'

  return (
    <>
      {!hideNavbarAndFooter && <Navbar />}

      <Routes>
        <Route path="/" element={<Page />} />
        <Route path="/services" element={<Service />} />
        <Route path="/objectifs" element={<Objectif />} />
        <Route path="/apropos" element={<Apropos />} />
        <Route path="/login" element={<Connexion />} />
        <Route path="/register" element={<Inscription />} />
    
        {/* Page 404 → retour à l'accueil */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!hideNavbarAndFooter && <Footer />}
    </>
  )
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  )
}