import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Layout from './Layout.jsx'
import Home from './pages/Home.jsx'
import WhoWeAre from './pages/WhoWeAre.jsx'
import ChampionsHall from './pages/ChampionsHall.jsx'
import Standings from './pages/Standings.jsx'
import Bylaws from './pages/Bylaws.jsx'
import Events from './pages/Events.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/who-we-are" element={<WhoWeAre />} />
          <Route path="/champions-hall" element={<ChampionsHall />} />
          <Route path="/standings" element={<Standings />} />
          <Route path="/bylaws" element={<Bylaws />} />
          <Route path="/events" element={<Events />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
