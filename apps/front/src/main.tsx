import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style/index.css'
import App from './components/welcome.tsx'
import Navbar from './components/navbar.tsx'
import Footer from './components/footer.tsx'
import Especiality from './components/especiality.tsx'
import Reviews from './components/reviews.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Navbar />
    <App />
    <Especiality />
    <Reviews />
    <Footer />
  </StrictMode>
)

