import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import CreatePokemon from './pages/CreatePokemon.jsx'
import Gallery from './pages/Gallery.jsx'
import PokemonDetail from './pages/PokemonDetail.jsx'
import EditPokemon from './pages/EditPokemon.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          <Route path="create" element={<CreatePokemon />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="pokemon/:id" element={<PokemonDetail key={window.location.pathname} />} />
          <Route path="edit/:id" element={<EditPokemon />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)