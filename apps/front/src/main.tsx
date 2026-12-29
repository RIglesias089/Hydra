import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './style/index.css'
/*Varaibles para ventana de inicio */
import Welcome from './components/welcome.tsx'
import Navbar from './components/navbar.tsx'
import Footer from './components/footer.tsx'
import Especiality from './components/especiality.tsx'
import Reviews from './components/reviews.tsx'
import Products from './components/ProductoDetalle.tsx'
/*FIN Varaibles para ventana de inicio */

/* <App />
    <Especiality />
    <Reviews />
*/
import Termos from './components/termos.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"
        element={
          <>
          <Welcome />
          <Especiality />
          <Reviews />
          </>
        }/>
        <Route path='/termos' element={<Termos />}/>
        <Route path='/products/:id' element={<Products/>}/>
        
      </Routes>
    </BrowserRouter>
    <Footer />
  </StrictMode>
)

