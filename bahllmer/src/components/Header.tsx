import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface HeaderProps {
  onOpenModal: () => void
}

const NAV_LINKS = [
  { label: 'Sobre',        id: 'sobre'       },
  { label: 'Tratamentos',  id: 'tratamentos'  },
  { label: 'Resultados',   id: 'resultados'   },
  { label: 'Blog',         id: 'blog'         },
  { label: 'FAQ',          id: 'faq'          },
  { label: 'Localização',  id: 'localizacao'  },
]

export function Header({ onOpenModal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 px-10 transition-all duration-500',
        scrolled
          ? 'bg-white/85 backdrop-blur-xl border-b border-black/8'
          : 'bg-black/80 backdrop-blur-xl'
      )}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between h-[60px]">

        {/* Logo + Nav agrupados à esquerda */}
        <div className="flex items-center gap-[2.8rem]">

          {/* Logo */}
          <button onClick={() => goTo('hero')} className="flex flex-col items-center cursor-pointer">
            <span
              className={cn('logo-name transition-colors duration-300', scrolled ? 'text-[#1D1D1F]' : 'text-white')}
            >
              Bahllmer
            </span>
            <span
              className={cn('logo-sub transition-colors duration-300', scrolled ? 'text-[#86868B]' : 'text-white/38')}
            >
              Dermatologia
            </span>
          </button>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-[1.8rem]">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => goTo(link.id)}
                className={cn(
                  'text-[0.78rem] font-normal tracking-[-0.01em] transition-colors duration-200 cursor-pointer',
                  scrolled ? 'text-[#6E6E73] hover:text-[#1D1D1F]' : 'text-white/65 hover:text-white'
                )}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* CTA Button */}
        <button
          onClick={onOpenModal}
          className={cn(
            'text-[0.78rem] font-medium px-[1.2rem] py-[0.48rem] rounded-full transition-all duration-250 whitespace-nowrap',
            scrolled
              ? 'bg-[#1D1D1F] text-white hover:bg-[#3A3A3C]'
              : 'bg-white text-[#1D1D1F] hover:bg-[#E8E8ED]'
          )}
        >
          Agendar Consulta
        </button>
      </div>
    </header>
  )
}
