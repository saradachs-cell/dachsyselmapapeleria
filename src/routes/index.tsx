import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: DachsSelma,
})

function DachsSelma() {
  return (
    <div style={{ fontFamily: "'Work Sans', sans-serif", color: 'var(--text-dark)', backgroundColor: 'var(--white-off)' }}>
      <Header />
      <HeroSection />
      <ReservationsSection />
      <AboutSection />
      <ServicesSection />
      <Footer />
    </div>
  )
}

function Header() {
  return (
    <header style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      background: 'rgba(248, 247, 244, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--gray-light)',
    }}>
      <nav style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1.5rem 2rem',
      }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1.8rem',
          fontWeight: 600,
          color: 'var(--blue-dark)',
          letterSpacing: '-0.5px',
        }}>
          Dachs <span style={{ color: 'var(--green-dark)' }}>&</span> Selma
        </div>
        <NavLinks />
      </nav>
    </header>
  )
}

function NavLinks() {
  const links = [
    { href: '#servicios', label: 'Servicios' },
    { href: '#sobre-mi', label: 'Sobre mí' },
    { href: '#contacto', label: 'Contacto' },
  ]

  return (
    <ul style={{ listStyle: 'none', display: 'flex', gap: '3rem' }} className="hidden md:flex">
      {links.map(({ href, label }) => (
        <li key={href}>
          <a
            href={href}
            onClick={(e) => {
              e.preventDefault()
              document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
            style={{
              textDecoration: 'none',
              color: 'var(--text-dark)',
              fontSize: '0.95rem',
              fontWeight: 400,
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--green-dark)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dark)')}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}

function HeroSection() {
  return (
    <section style={{
      marginTop: 80,
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '4rem 2rem',
    }}>
      <div style={{
        position: 'absolute',
        top: '-50%',
        right: '-10%',
        width: 800,
        height: 800,
        background: 'radial-gradient(circle, var(--accent) 0%, rgba(168, 213, 186, 0.3) 100%)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite',
        pointerEvents: 'none',
      }} />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(30px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>

      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: 800,
        textAlign: 'center',
        animation: 'fadeInUp 1s ease-out',
      }}>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
          fontWeight: 400,
          color: 'var(--blue-dark)',
          marginBottom: '1.5rem',
          lineHeight: 1.2,
          letterSpacing: '-1px',
        }}>
          Mucho más que{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--green-dark)' }}>una librería</em>
        </h1>

        <p style={{ fontSize: '1.2rem', color: 'var(--text-dark)', marginBottom: '1rem', fontWeight: 300, letterSpacing: '0.3px' }}>
          Un espacio donde los libros y la papelería creativa se encuentran con tu bienestar
        </p>

        <p style={{ fontSize: '1rem', marginBottom: '2rem', fontWeight: 500 }}>
          Próxima apertura en agosto, 2026
        </p>

        <a
          href="#reservas"
          onClick={(e) => {
            e.preventDefault()
            document.querySelector('#reservas')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }}
          style={{
            display: 'inline-block',
            padding: '1.2rem 2.8rem',
            background: 'var(--green-dark)',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '1rem',
            borderRadius: 50,
            transition: 'all 0.3s ease',
            border: '2px solid var(--green-dark)',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget
            el.style.background = 'transparent'
            el.style.color = 'var(--green-dark)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget
            el.style.background = 'var(--green-dark)'
            el.style.color = 'white'
          }}
        >
          Reserva aquí tus Libros de Texto
        </a>
      </div>
    </section>
  )
}

function ReservationsSection() {
  return (
    <section id="reservas" style={{
      background: 'linear-gradient(135deg, var(--accent) 0%, rgba(168, 213, 186, 0.2) 100%)',
      padding: '5rem 2rem',
    }}>
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(2rem, 4vw, 2.5rem)',
          color: 'var(--blue-dark)',
          marginBottom: '2rem',
          fontWeight: 400,
        }}>
          Que la vuelta al cole no te quite el sueño
        </h2>

        <p style={{
          fontSize: '1.4rem',
          fontFamily: "'Cormorant Garamond', serif",
          color: 'var(--blue-dark)',
          marginBottom: '3rem',
          fontWeight: 400,
          fontStyle: 'italic',
        }}>
          Envíanos tu lista de libros de texto y nosotros nos encargamos del resto. Te avisamos cuando esté todo listo para recoger.
        </p>

        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="https://forms.gle/tgcoe7aTZxhKmfoT9"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '1.2rem 2.8rem',
              background: 'var(--green-dark)',
              color: 'white',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '1rem',
              borderRadius: 50,
              transition: 'all 0.3s ease',
              border: '2px solid var(--green-dark)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.background = 'transparent'
              el.style.color = 'var(--green-dark)'
              el.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.background = 'var(--green-dark)'
              el.style.color = 'white'
              el.style.transform = 'translateY(0)'
            }}
          >
            Rellenar Formulario
          </a>

          <a
            href="https://wa.me/34XXXXXXXXX?text=Hola%20Dachs%20%26%20Selma%2C%20me%20gustar%C3%ADa%20reservar%20mis%20libros%20de%20texto"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '1.2rem 2.8rem',
              background: 'transparent',
              color: 'var(--blue-dark)',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '1rem',
              borderRadius: 50,
              transition: 'all 0.3s ease',
              border: '2px solid var(--blue-dark)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.background = 'var(--blue-dark)'
              el.style.color = 'white'
              el.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.background = 'transparent'
              el.style.color = 'var(--blue-dark)'
              el.style.transform = 'translateY(0)'
            }}
          >
            Enviar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="sobre-mi" style={{
      background: 'white',
      padding: '5rem 2rem',
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '4rem',
        alignItems: 'center',
      }}>
        <div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(1.8rem, 3vw, 2.2rem)',
            color: 'var(--blue-dark)',
            marginBottom: '2rem',
            fontWeight: 400,
          }}>
            Hola, soy Sara.
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-dark)', marginBottom: '1.5rem', lineHeight: 1.8, fontWeight: 300 }}>
            Seguramente me habrás visto estos días entre cajas y pintura, preparando lo que pronto será nuestro nuevo punto de encuentro.
          </p>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-dark)', marginBottom: '1.5rem', lineHeight: 1.8, fontWeight: 300 }}>
            Tener mi propia papelería ha sido un sueño que me acompaña desde mis años de universidad. Para mí, un cuaderno en blanco no es solo papel; es una oportunidad para organizar el caos, volcar emociones o empezar un proyecto nuevo.
          </p>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-dark)', marginBottom: '1.5rem', lineHeight: 1.8, fontWeight: 300 }}>
            Como psicóloga, entiendo el poder que tiene la escritura y la creatividad en nuestro bienestar. Por eso, este espacio nace con una intención clara: no solo quiero ofrecerte el mejor material escolar o los libros de texto para el próximo curso, sino crear un lugar donde encuentres recursos que te ayuden a expresarte y a cuidarte.
          </p>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-dark)', lineHeight: 1.8, fontWeight: 300 }}>
            Dachs & Selma es mi sueño hecho realidad, y estoy deseando que formes parte de él.
          </p>
        </div>

        <div style={{
          background: 'var(--accent)',
          padding: '2.5rem',
          borderRadius: 8,
          color: 'white',
          fontSize: '1.1rem',
          lineHeight: 1.8,
          fontWeight: 300,
        }}>
          <p>
            <strong style={{ fontWeight: 600 }}>¡Nos vemos muy pronto entre estanterías!</strong>
          </p>
        </div>
      </div>
    </section>
  )
}

const services = [
  {
    icon: '📚',
    title: 'Libros de Texto y Material Escolar',
    description: 'Todo lo que necesitas para el curso, sin complicaciones. Desde lo imprescindible hasta esos detalles que hacen la diferencia en tu mochila.',
  },
  {
    icon: '✨',
    title: 'Papelería para el Bienestar',
    description: 'Cuadernos y agendas cuidadosamente seleccionados. Herramientas para escribir tus pensamientos, tus metas, tu historia. Porque la forma también importa.',
  },
  {
    icon: '🌱',
    title: 'Lectura Seleccionada',
    description: 'Libros que abren puertas. Recomendaciones personales basadas en lo que de verdad necesitas leer ahora mismo, no lo que se vende más.',
  },
]

function ServicesSection() {
  return (
    <section id="servicios" style={{
      background: 'var(--white-off)',
      padding: '5rem 2rem',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(2rem, 4vw, 2.5rem)',
          color: 'var(--blue-dark)',
          marginBottom: '3rem',
          fontWeight: 400,
        }}>
          Lo que encontrarás aquí
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '3rem',
        }}>
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div
      style={{
        background: 'white',
        padding: '2.5rem',
        borderRadius: 8,
        textAlign: 'center',
        transition: 'all 0.3s ease',
        border: '1px solid var(--gray-light)',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        el.style.transform = 'translateY(-8px)'
        el.style.boxShadow = '0 20px 40px rgba(44, 62, 80, 0.1)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = 'none'
      }}
    >
      <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{icon}</div>
      <h3 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '1.6rem',
        color: 'var(--blue-dark)',
        marginBottom: '1rem',
        fontWeight: 400,
      }}>
        {title}
      </h3>
      <p style={{ color: 'var(--text-dark)', fontSize: '0.95rem', lineHeight: 1.7, fontWeight: 300 }}>
        {description}
      </p>
    </div>
  )
}

function Footer() {
  return (
    <footer id="contacto" style={{
      background: 'var(--blue-dark)',
      color: 'white',
      padding: '4rem 2rem',
      textAlign: 'center',
      marginTop: '6rem',
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '3rem',
        marginBottom: '3rem',
        textAlign: 'left',
      }}>
        <FooterSection title="Contacto">
          <p style={{ fontSize: '0.9rem', lineHeight: 1.8, fontWeight: 300, opacity: 0.9 }}>
            📞 +34 XXX XXX XXX<br />
            📧 hola@dachsyselma.com<br />
            💬{' '}
            <a
              href="https://wa.me/34XXXXXXXXX"
              style={{ color: 'var(--accent)', textDecoration: 'none' }}
            >
              Escríbenos por WhatsApp
            </a>
          </p>
        </FooterSection>

        <FooterSection title="Ubicación">
          <p style={{ fontSize: '0.9rem', lineHeight: 1.8, fontWeight: 300, opacity: 0.9 }}>
            Calle [Tu Calle], nº [Número]<br />
            [Tu Localidad], [Provincia]<br />
            <em style={{ fontSize: '0.85rem', opacity: 0.8 }}>Abierto a partir de agosto 2026</em>
          </p>
        </FooterSection>

        <FooterSection title="Síguenos">
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'flex-start' }}>
            {[
              { href: 'https://instagram.com', label: 'Instagram', icon: '📷' },
              { href: 'https://facebook.com', label: 'Facebook', icon: 'f' },
              { href: 'https://tiktok.com', label: 'TikTok', icon: '🎵' },
            ].map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                title={label}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 40,
                  height: 40,
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  borderRadius: '50%',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  fontSize: '1.2rem',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.background = 'var(--accent)'
                  el.style.transform = 'translateY(-3px)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.background = 'rgba(255, 255, 255, 0.1)'
                  el.style.transform = 'translateY(0)'
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </FooterSection>
      </div>

      <div style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        paddingTop: '2rem',
        fontSize: '0.9rem',
        opacity: 0.8,
      }}>
        <p>&copy; 2026 Dachs & Selma. Hecho con cuidado y mucho café. ☕</p>
      </div>
    </footer>
  )
}

function FooterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '1.3rem',
        marginBottom: '1.5rem',
        fontWeight: 400,
      }}>
        {title}
      </h4>
      {children}
    </div>
  )
}
