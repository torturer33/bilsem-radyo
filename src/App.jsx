import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import MobilePlayer from './components/MobilePlayer'
import Home from './pages/Home'
import Programlar from './pages/Programlar'
import Podcast from './pages/Podcast'
import Hakkimizda from './pages/Hakkimizda'
import { RadioPlayerProvider } from './contexts/RadioPlayerContext'

function App() {
  return (
    <Router basename="/bilsem-radyo">
      <RadioPlayerProvider>
        <div className="min-h-screen flex flex-col">
          <Navbar />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/programlar" element={<Programlar />} />
              <Route path="/podcast" element={<Podcast />} />
              <Route path="/hakkimizda" element={<Hakkimizda />} />
            </Routes>
          </main>

          <Footer />
          <MobilePlayer />
        </div>
      </RadioPlayerProvider>
    </Router>
  )
}

export default App
