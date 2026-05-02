import { useTypewriter } from '@/hooks/useTypewriter'

interface HeroProps {
  onOpenModal: () => void
}

export function Hero({ onOpenModal }: HeroProps) {
  const text = useTypewriter()

  const goTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center text-center bg-black overflow-hidden px-8"
    >
      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')] bg-[length:180px]" />

      {/* Content */}
      <div className="relative z-10 max-w-[860px] pt-[60px] fade-up visible">
        <p className="text-[0.68rem] font-normal tracking-[0.2em] uppercase text-white/38 mb-8">
          Clínica Bahllmer — João Pessoa · Campina Grande
        </p>

        <h1 className="text-[clamp(2.8rem,6.5vw,6rem)] font-[200] leading-[1.04] tracking-[-0.04em] text-white mb-6">
          Especialistas em
          <strong className="font-[500] block">
            <span>{text}</span>
            <span className="tw-cursor" />
          </strong>
        </h1>

        <p className="text-[1.05rem] font-[300] text-white/50 max-w-[500px] mx-auto mb-12 leading-[1.75] tracking-[-0.01em]">
          Dr. Alexander Bahllmer e Dra. Camilla Bahllmer — dermatologistas com
          protocolos clínicos de excelência e tecnologia de ponta.
        </p>

        <div className="flex gap-3 justify-center flex-wrap">
          <button
            onClick={onOpenModal}
            className="bg-white text-[#1D1D1F] px-[1.9rem] py-[0.82rem] rounded-full text-[0.88rem] font-[500] transition-all duration-250 hover:bg-[#E8E8ED] hover:scale-[1.02]"
          >
            Agendar Consulta
          </button>
          <button
            onClick={() => goTo('sobre')}
            className="bg-transparent text-white border border-white/30 px-[1.9rem] py-[0.82rem] rounded-full text-[0.88rem] font-[500] transition-all duration-250 hover:border-white"
          >
            Conheça a Clínica
          </button>
        </div>
      </div>

      {/* Scroll hint */}
      <button
        onClick={() => goTo('nums')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer"
      >
        <span className="text-[0.58rem] tracking-[0.2em] uppercase text-white/28">Rolar</span>
        <div className="scroll-arrow" />
      </button>
    </section>
  )
}
