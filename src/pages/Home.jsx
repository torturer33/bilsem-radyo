import { ArrowRight, Headphones, Calendar, Mic2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Player from '../components/Player'

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-16 pb-8">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-bg-secondary/50" />

        <div className="relative max-w-4xl mx-auto w-full">
          {/* Hero Content */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Canlı Yayında
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
              BİLSEM <span className="gradient-text">Radyo</span>
            </h1>

            <p className="text-xl sm:text-2xl text-text-secondary mb-2">
              Öğrencilerden öğrencilere 🎙️
            </p>

            <p className="text-text-secondary max-w-xl mx-auto">
              7/24 canlı yayın, podcastler ve özel programlarla BİLSEM'in sesi sizlerle.
            </p>
          </div>

          {/* Player */}
          <div className="max-w-md mx-auto">
            <Player />
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <QuickLink
              to="/programlar"
              icon={<Calendar className="w-5 h-5" />}
              title="Programlar"
              description="Yayın akışı"
            />
            <QuickLink
              to="/podcast"
              icon={<Headphones className="w-5 h-5" />}
              title="Podcast"
              description="Kaçırdıkların"
            />
            <QuickLink
              to="/hakkimizda"
              icon={<Mic2 className="w-5 h-5" />}
              title="Hakkımızda"
              description="Kimiz?"
            />
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 bg-bg-secondary rounded-xl border border-white/5 hover:border-accent/30 transition-all card-hover"
            >
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent mb-3 group-hover:bg-accent group-hover:text-white transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                  <path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <h3 className="font-semibold text-white">Instagram</h3>
              <p className="text-sm text-text-secondary">Takip et</p>
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-bg-secondary/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Neden BİLSEM Radyo?</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Öğrenci yönetimli radyomuzla tanışın
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard
              icon={<Mic2 className="w-8 h-8" />}
              title="Öğrenci Yönetimli"
              description="Tüm programlar ve içerikler öğrencilerimiz tarafından hazırlanır."
            />
            <FeatureCard
              icon={<Headphones className="w-8 h-8" />}
              title="7/24 Yayın"
              description="Günün her saatinde sizinle birlikteyiz."
            />
            <FeatureCard
              icon={<Calendar className="w-8 h-8" />}
              title="Çeşitli Programlar"
              description="Müzik, talk show, eğitim ve daha fazlası."
            />
          </div>
        </div>
      </section>
    </div>
  )
}

function QuickLink({ to, icon, title, description }) {
  return (
    <Link
      to={to}
      className="group p-4 bg-bg-secondary rounded-xl border border-white/5 hover:border-accent/30 transition-all card-hover"
    >
      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent mb-3 group-hover:bg-accent group-hover:text-white transition-all">
        {icon}
      </div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="text-sm text-text-secondary">{description}</p>
    </Link>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="p-6 bg-bg-primary rounded-2xl border border-white/5">
      <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-text-secondary">{description}</p>
    </div>
  )
}
