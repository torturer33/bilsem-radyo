import { Radio, Instagram, Mail, Github } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Radio className="w-6 h-6 text-white" fill="white" />
              </div>
              <span className="text-xl font-bold text-white">BİLSEM Radyo</span>
            </div>
            <p className="text-text-secondary text-sm">
              Öğrencilerden öğrencilere 🎙️<br />
              BİLSEM tarafından kurulan, tamamen öğrenci yönetimli radyo istasyonu.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li><a href="/" className="hover:text-accent transition-colors">Ana Sayfa</a></li>
              <li><a href="/programlar" className="hover:text-accent transition-colors">Programlar</a></li>
              <li><a href="/podcast" className="hover:text-accent transition-colors">Podcast</a></li>
              <li><a href="/hakkimizda" className="hover:text-accent transition-colors">Hakkımızda</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">İletişim</h3>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-bg-primary rounded-lg flex items-center justify-center text-text-secondary hover:text-accent hover:bg-white/5 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:radio@bilsem.edu.tr"
                className="w-10 h-10 bg-bg-primary rounded-lg flex items-center justify-center text-text-secondary hover:text-accent hover:bg-white/5 transition-all"
                aria-label="E-posta"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-bg-primary rounded-lg flex items-center justify-center text-text-secondary hover:text-accent hover:bg-white/5 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-text-secondary">
          <p>&copy; {new Date().getFullYear()} BİLSEM Radyo. Tüm hakları saklıdır.</p>
          <p className="mt-1">Made with ❤️ by students</p>
        </div>
      </div>
    </footer>
  )
}
