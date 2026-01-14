import { Radio, Users, Target, Heart, Mail } from 'lucide-react'

export default function Hakkimizda() {
  return (
    <div className="min-h-screen bg-bg-primary pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Hakkımız<span className="text-accent">da</span>
          </h1>
          <p className="text-text-secondary max-w-2xl mx-auto">
            BİLSEM Radyo'nun hikayesi ve misyonu
          </p>
        </div>

        {/* Hero Section */}
        <div className="bg-bg-secondary rounded-2xl p-8 mb-8 border border-white/5">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center">
              <Radio className="w-8 h-8 text-white" fill="white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">BİLSEM Radyo</h2>
              <p className="text-text-secondary">Öğrencilerden öğrencilere 🎙️</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">
            BİLSEM Radyo, BİLSEM (Bilim ve Sanat Eğitim Merkezleri) öğrencileri tarafından
            kurulan ve yönetilen tamamen öğrenci odaklı bir radyo istasyonudur. 2024 yılında
            kurulan radyomuz, öğrencilerimizin sesini duyurmak ve kültürel zenginliğimizi
            paylaşmak amacıyla yayına başlamıştır.
          </p>
        </div>

        {/* Misyon & Vizyon */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-bg-secondary rounded-2xl p-6 border border-white/5">
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-4">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Misyonumuz</h3>
            <p className="text-text-secondary leading-relaxed">
              Öğrencilerimize ifade özgürlüğü sağlamak, yeteneklerini sergilemek ve
              topluluk bilinci oluşturmak için modern bir iletişim platformu sunmak.
            </p>
          </div>

          <div className="bg-bg-secondary rounded-2xl p-6 border border-white/5">
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-4">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Değerlerimiz</h3>
            <p className="text-text-secondary leading-relaxed">
              Öğrenci odaklılık, yaratıcılık, topluluk, inclusiveness ve sürekli gelişim.
            </p>
          </div>
        </div>

        {/* Ekibimiz */}
        <div className="bg-bg-secondary rounded-2xl p-8 mb-8 border border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-6 h-6 text-accent" />
            <h3 className="text-xl font-semibold text-white">Ekibimiz</h3>
          </div>
          <p className="text-text-secondary mb-6">
            Radyomuz tamamıyla öğrenci gönüllüler tarafından yönetilmektedir.
            Her kademede öğrencilerimiz aktif rol oynamaktadır.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <TeamRole title="Program Direktörü" name="Ahmet Yılmaz" />
            <TeamRole title="Teknik Sorumlu" name="Mehmet Demir" />
            <TeamRole title="İçerik Editörü" name="Zeynep Kaya" />
            <TeamRole title="Podcast Koordinatörü" name="Elif Şahin" />
          </div>
        </div>

        {/* İletişim */}
        <div className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-8 border border-accent/20">
          <div className="flex items-center gap-3 mb-4">
            <Mail className="w-6 h-6 text-accent" />
            <h3 className="text-xl font-semibold text-white">İletişime Geçin</h3>
          </div>
          <p className="text-text-secondary mb-6">
            Program önerileri, iş birlikleri ve sorularınız için bize ulaşın.
          </p>
          <a
            href="mailto:radio@bilsem.edu.tr"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-xl font-medium hover:bg-accent-glow transition-all"
          >
            <Mail className="w-4 h-4" />
            Bize E-posta Gönderin
          </a>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center text-sm text-text-secondary">
          <p>&copy; {new Date().getFullYear()} BİLSEM Radyo. Tüm hakları saklıdır.</p>
          <p className="mt-1">Made with ❤️ by students</p>
        </div>
      </div>
    </div>
  )
}

function TeamRole({ title, name }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-bg-primary rounded-xl">
      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent font-semibold">
        {name.charAt(0)}
      </div>
      <div>
        <p className="text-white font-medium">{name}</p>
        <p className="text-text-secondary text-sm">{title}</p>
      </div>
    </div>
  )
}
