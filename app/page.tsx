import content from '../content.json'

interface Service {
  title: string
  desc: string
}

interface HistoryItem {
  year: string
  event: string
}

interface Contact {
  address: string
  phone: string
  email: string
}

interface Content {
  companyName: string
  tagline: string
  about: string
  services: Service[]
  history: HistoryItem[]
  contact: Contact
}

const data = content as Content

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Nav */}
      <nav style={{ backgroundColor: 'var(--color-primary)' }} className="sticky top-0 z-50 shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="text-white font-bold text-lg">{data.companyName}</span>
          <div className="flex gap-6 text-white text-sm">
            <a href="#about" className="hover:opacity-80 transition-opacity">소개</a>
            <a href="#services" className="hover:opacity-80 transition-opacity">서비스</a>
            <a href="#history" className="hover:opacity-80 transition-opacity">연혁</a>
            <a href="#contact" className="hover:opacity-80 transition-opacity">연락처</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ backgroundColor: 'var(--color-primary)' }} className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{data.companyName}</h1>
          {data.tagline && (
            <p style={{ color: 'var(--color-accent)' }} className="text-xl md:text-2xl font-medium">
              {data.tagline}
            </p>
          )}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 style={{ color: 'var(--color-primary)' }} className="text-3xl font-bold mb-8 text-center">
            회사 소개
          </h2>
          {data.about && (
            <p className="text-gray-600 text-lg leading-relaxed text-center max-w-2xl mx-auto">
              {data.about}
            </p>
          )}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 style={{ color: 'var(--color-primary)' }} className="text-3xl font-bold mb-12 text-center">
            서비스
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.services.map((service, idx) => (
              <div
                key={idx}
                className="rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div
                  style={{ backgroundColor: 'var(--color-accent)' }}
                  className="w-10 h-10 rounded-full mb-4 flex items-center justify-center"
                >
                  <span className="text-white font-bold text-sm">{idx + 1}</span>
                </div>
                <h3 style={{ color: 'var(--color-primary)' }} className="text-xl font-semibold mb-2">
                  {service.title}
                </h3>
                {service.desc && <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section id="history" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 style={{ color: 'var(--color-primary)' }} className="text-3xl font-bold mb-12 text-center">
            연혁
          </h2>
          <div className="relative border-l-2 ml-8" style={{ borderColor: 'var(--color-primary)' }}>
            {data.history.map((item, idx) => (
              <div key={idx} className="mb-8 pl-8 relative">
                <div
                  className="absolute -left-3 w-5 h-5 rounded-full border-2 border-white"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                />
                <span
                  style={{ color: 'var(--color-accent)' }}
                  className="text-sm font-bold uppercase tracking-wide"
                >
                  {item.year}
                </span>
                <p className="text-gray-700 mt-1 font-medium">{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 style={{ color: 'var(--color-primary)' }} className="text-3xl font-bold mb-12 text-center">
            연락처
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            {data.contact.address && (
              <div className="text-center p-6 rounded-xl bg-gray-50">
                <div style={{ color: 'var(--color-primary)' }} className="text-2xl mb-3">📍</div>
                <p className="text-sm text-gray-500 mb-1 font-medium">주소</p>
                <p className="text-gray-700 text-sm">{data.contact.address}</p>
              </div>
            )}
            {data.contact.phone && (
              <div className="text-center p-6 rounded-xl bg-gray-50">
                <div style={{ color: 'var(--color-primary)' }} className="text-2xl mb-3">📞</div>
                <p className="text-sm text-gray-500 mb-1 font-medium">전화</p>
                <p className="text-gray-700 text-sm">{data.contact.phone}</p>
              </div>
            )}
            {data.contact.email && (
              <div className="text-center p-6 rounded-xl bg-gray-50">
                <div style={{ color: 'var(--color-primary)' }} className="text-2xl mb-3">✉️</div>
                <p className="text-sm text-gray-500 mb-1 font-medium">이메일</p>
                <p className="text-gray-700 text-sm">{data.contact.email}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: 'var(--color-primary)' }} className="py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-white text-sm opacity-80">
            © {new Date().getFullYear()} {data.companyName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
