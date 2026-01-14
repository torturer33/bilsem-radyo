import { Clock, Users, Calendar } from 'lucide-react'

// Demo program verileri - implementasyon sırasında güncellenecek
const programs = [
  {
    id: 1,
    name: 'Sabah Rüzgarı',
    description: 'Güne enerjik başlayın! En hit parçalar ve sohbetler.',
    day: 'Pazartesi - Cuma',
    time: '08:00 - 10:00',
    hosts: 'Ahmet Yılmaz, Zeynep Kaya',
    color: 'from-orange-500/20 to-red-500/20'
  },
  {
    id: 2,
    name: 'Öğle Arası',
    description: 'Öğle tatilinde eşlik edin. Dinleti ve istek şarkılar.',
    day: 'Pazartesi - Cuma',
    time: '12:00 - 13:00',
    hosts: 'Mehmet Demir',
    color: 'from-blue-500/20 to-cyan-500/20'
  },
  {
    id: 3,
    name: 'Bilim Sohbetleri',
    description: 'Bilim dünyasından son gelişmeler ve röportajlar.',
    day: 'Salı',
    time: '15:00 - 16:00',
    hosts: 'Elif Şahin, Can Öztürk',
    color: 'from-purple-500/20 to-pink-500/20'
  },
  {
    id: 4,
    name: 'Müzik Saati',
    description: 'Türkçe rock ve pop seçkileri.',
    day: 'Çarşamba',
    time: '17:00 - 19:00',
    hosts: 'DJ Arda',
    color: 'from-green-500/20 to-emerald-500/20'
  },
  {
    id: 5,
    name: 'Kitap Köşesi',
    description: 'Okuma tavsiyeleri ve yazar röportajları.',
    day: 'Perşembe',
    time: '14:00 - 15:00',
    hosts: 'Ayşe Yıldız',
    color: 'from-yellow-500/20 to-orange-500/20'
  },
  {
    id: 6,
    name: 'Hafta Sonu Partisi',
    description: 'Cuma akşamı eğlence garantisi!',
    day: 'Cuma',
    time: '20:00 - 22:00',
    hosts: 'DJ Ece, DJ Mert',
    color: 'from-red-500/20 to-pink-500/20'
  },
  {
    id: 7,
    name: 'Pazar Sabahı',
    description: 'Hafif müzikler ve keyifli sohbetler.',
    day: 'Pazar',
    time: '10:00 - 12:00',
    hosts: 'Selin Arslan',
    color: 'from-teal-500/20 to-cyan-500/20'
  },
  {
    id: 8,
    name: 'Spor Saati',
    description: 'Spor dünyasından son haberler ve yorumlar.',
    day: 'Cumartesi',
    time: '16:00 - 18:00',
    hosts: 'Emre Kara, Burak Yılmaz',
    color: 'from-indigo-500/20 to-blue-500/20'
  },
]

export default function Programlar() {
  return (
    <div className="min-h-screen bg-bg-primary pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Program<span className="text-accent">larımız</span>
          </h1>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Haftanın her günü farklı programlar ve içeriklerle sizlerleyiz.
          </p>
        </div>

        {/* Program Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 p-8 bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl border border-accent/20 text-center">
          <h3 className="text-xl font-semibold text-white mb-2">
            Kendi Programını Oluşturmak İster Misin?
          </h3>
          <p className="text-text-secondary mb-4">
            BİLSEM Radyo'ya katıl ve kendi programını yap!
          </p>
          <a
            href="mailto:radio@bilsem.edu.tr"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-xl font-medium hover:bg-accent-glow transition-all"
          >
            Başvur
          </a>
        </div>
      </div>
    </div>
  )
}

function ProgramCard({ program }) {
  return (
    <div className="group bg-bg-secondary rounded-2xl p-6 border border-white/5 hover:border-accent/30 transition-all card-hover overflow-hidden">
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-0 group-hover:opacity-50 transition-opacity`} />

      <div className="relative">
        {/* Program Name */}
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">
          {program.name}
        </h3>

        {/* Description */}
        <p className="text-text-secondary text-sm mb-4">
          {program.description}
        </p>

        {/* Details */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Calendar className="w-4 h-4 text-accent" />
            <span>{program.day}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Clock className="w-4 h-4 text-accent" />
            <span>{program.time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Users className="w-4 h-4 text-accent" />
            <span>{program.hosts}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
