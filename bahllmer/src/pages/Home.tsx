import { useEffect } from 'react'
import { captureTrackingParams } from '@/lib/utils'
import { Header }        from '@/components/Header'
import { Hero }          from '@/components/Hero'
import { WhatsAppFloat } from '@/components/WhatsAppFloat'
import { Modal }         from '@/components/Modal'
import { useScrollFadeUp } from '@/hooks/useScrollFadeUp'
import { useState }      from 'react'

/* ── inline section components (can be split into files later) ── */

function Numbers() {
  const ref = useScrollFadeUp()
  return (
    <div ref={ref} id="nums" className="bg-[#1D1D1F] py-12 px-10">
      <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 text-center">
        {[
          { value: '5k+', label: 'Pacientes Atendidos' },
          { value: '12+', label: 'Anos de Experiência' },
          { value: '15+', label: 'Tratamentos'         },
          { value: '2',   label: 'Unidades na Paraíba' },
        ].map((item, i) => (
          <div key={i} className="px-6 border-r border-white/8 last:border-r-0 py-4 md:py-0 border-b md:border-b-0 last-of-type:border-b-0 fade-up">
            <div className="text-[2.8rem] font-[200] tracking-[-0.04em] text-white leading-none">
              {item.value}
            </div>
            <p className="text-[0.68rem] font-normal text-white/38 mt-2 tracking-[0.05em]">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

const DORES = [
  { n: '01', title: 'Acne e Cicatrizes',   desc: 'Tratamento multidisciplinar com protocolos clínicos e estéticos para todos os graus de acne.'           },
  { n: '02', title: 'Melasma e Manchas',   desc: 'Protocolos avançados de uniformização do tom e tratamento de hiperpigmentações.'                        },
  { n: '03', title: 'Flacidez e Firmeza',  desc: 'Bioestimuladores e tecnologias de última geração para firmeza e contorno facial.'                       },
  { n: '04', title: 'Envelhecimento',      desc: 'Tratamentos preventivos e corretivos para pele jovem e saudável em qualquer fase.'                      },
  { n: '05', title: 'Queda Capilar',       desc: 'Diagnóstico e tratamento da alopecia com terapias tópicas, injetáveis e laser.'                         },
  { n: '06', title: 'Dermatologia Clínica',desc: 'Diagnóstico de rosácea, dermatite, psoríase, eczema e demais dermatoses.'                               },
]

function Dores({ onOpenModal }: { onOpenModal: () => void }) {
  const ref = useScrollFadeUp()
  return (
    <section ref={ref} id="dores" className="bg-[#F5F5F7] pt-28 pb-0 px-10">
      <div className="max-w-[1200px] mx-auto fade-up">
        <span className="s-label">Entendemos você</span>
        <h2 className="text-[clamp(2rem,3.8vw,3.2rem)] font-[300] tracking-[-0.035em] leading-[1.1] text-[#1D1D1F] mb-4">
          Sua pele merece <strong className="font-[500]">cuidado especializado</strong>
        </h2>
        <p className="text-[0.97rem] font-[300] text-[#6E6E73] max-w-[480px] leading-[1.8]">
          Cada queixa tem uma solução dermatológica segura e eficaz — com diagnóstico preciso e protocolos individualizados.
        </p>
      </div>
      <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#D2D2D7]">
        {DORES.map((d) => (
          <button
            key={d.n}
            onClick={onOpenModal}
            className="fade-up bg-white p-[2.4rem] text-left relative group hover:bg-[#F5F5F7] transition-colors duration-250"
          >
            <div className="text-[0.68rem] font-[500] text-[#86868B] tracking-[0.1em] mb-[1.4rem]">{d.n}</div>
            <h3 className="text-[1.05rem] font-[500] text-[#1D1D1F] mb-2 tracking-[-0.02em]">{d.title}</h3>
            <p className="text-[0.85rem] font-[300] text-[#6E6E73] leading-[1.75]">{d.desc}</p>
            <span className="absolute top-[2.4rem] right-[2.4rem] text-[0.78rem] text-[#D2D2D7] group-hover:text-[#1D1D1F] group-hover:translate-x-[2px] group-hover:-translate-y-[2px] transition-all duration-220">↗</span>
          </button>
        ))}
      </div>
    </section>
  )
}

const FEAT_PHOTOS: { num: string; title: string; desc: string; caption: string }[] = [
  { num: '01', title: 'Formação de Excelência',  desc: 'Residência médica em Dermatologia, especializações em procedimentos estéticos avançados e dermatoscopia digital.',          caption: 'Ex: "Dr. Alexander durante especialização em São Paulo, 2022"'              },
  { num: '02', title: 'Atualização Contínua',    desc: 'Participação em congressos nacionais e internacionais, trazendo os protocolos mais modernos da dermatologia.',             caption: 'Ex: "Dra. Camilla no Congresso Brasileiro de Dermatologia, 2024"'          },
  { num: '03', title: 'Atendimento Humanizado',  desc: 'Cada paciente recebe um plano individualizado com total clareza sobre diagnóstico e opções terapêuticas.',                caption: 'Ex: "Ambiente da clínica em Campina Grande"'                              },
]

function Sobre({ onOpenModal }: { onOpenModal: () => void }) {
  const ref = useScrollFadeUp()
  return (
    <section ref={ref} id="sobre" className="py-28 px-10">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-20 items-start">

        {/* Placeholder foto principal */}
        <div className="fade-up aspect-[4/5] bg-[#F5F5F7] rounded-[4px] overflow-hidden flex items-end justify-center relative">
          {/* Substitua por <img src="/images/foto-doutores.jpg" className="w-full h-full object-cover" alt="Dr. Alexander e Dra. Camilla Bahllmer" /> */}
          <div className="w-full h-full bg-gradient-to-b from-[#F5F5F7] via-[#E8E8ED] to-[#D2D2D7] flex items-end justify-center">
            <div className="w-[52%] h-[78%] bg-gradient-to-b from-[#D2D2D7] to-[#86868B] rounded-[100px_100px_0_0] relative overflow-hidden">
              <div className="absolute top-[13%] left-1/2 -translate-x-1/2 w-[34%] aspect-square rounded-full bg-[#E8E8ED]" />
            </div>
          </div>
        </div>

        <div className="fade-up">
          <span className="s-label">Quem somos</span>
          <h2 className="text-[clamp(2rem,3.8vw,3.2rem)] font-[300] tracking-[-0.035em] leading-[1.1] text-[#1D1D1F] mb-4">
            Dr. Alexander &amp; <strong className="font-[500]">Dra. Camilla Bahllmer</strong>
          </h2>
          <p className="text-[0.97rem] font-[300] text-[#6E6E73] leading-[1.8]">
            Especialistas em Dermatologia Clínica e Estética com formação de excelência e atualização contínua. Atendem em João Pessoa e Campina Grande com protocolos internacionais e escuta humanizada.
          </p>

          {/* CRM chips */}
          <div className="flex gap-2 flex-wrap mt-5">
            {['Dr. Alexander · CRM 14.638', 'Dra. Camilla · CRM 12.842', 'Afiliados SBD'].map((chip) => (
              <span key={chip} className="bg-[#F5F5F7] border border-[#D2D2D7]/50 rounded-full px-[0.85rem] py-[0.28rem] text-[0.7rem] font-normal text-[#6E6E73]">
                {chip}
              </span>
            ))}
          </div>

          {/* Features com slots de foto */}
          <div className="mt-8 border-t border-[#E8E8ED]">
            {FEAT_PHOTOS.map((feat) => (
              <div key={feat.num} className="py-7 border-b border-[#E8E8ED]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-[#1D1D1F] flex items-center justify-center text-[0.6rem] font-[600] text-white flex-shrink-0">
                    {feat.num}
                  </div>
                  <h4 className="text-[0.9rem] font-[500] text-[#1D1D1F] tracking-[-0.015em]">{feat.title}</h4>
                </div>
                <p className="text-[0.83rem] font-[300] text-[#6E6E73] leading-[1.75] mb-5">{feat.desc}</p>
                {/* Foto slot — substitua pelo <img> quando tiver a foto */}
                <div className="foto-slot group">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#86868B" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                  <span className="text-[0.68rem] text-[#86868B]">Inserir foto · 16:9</span>
                </div>
                <p className="mt-2 text-[0.75rem] font-[300] text-[#86868B] text-center italic">{feat.caption}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-3 flex-wrap mt-8">
            <button
              onClick={onOpenModal}
              className="bg-[#1D1D1F] text-white px-[1.9rem] py-[0.82rem] rounded-full text-[0.88rem] font-[500] hover:bg-[#3A3A3C] hover:scale-[1.02] transition-all duration-250"
            >
              Agendar Consulta
            </button>
            <a href="https://instagram.com/camillabahllmer" target="_blank" rel="noopener noreferrer"
              className="text-[0.83rem] font-normal text-[#6E6E73] py-[0.82rem] hover:text-[#1D1D1F] transition-colors"
            >
              @camillabahllmer ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

const TRATAMENTOS = [
  { n:'01', title:'Toxina Botulínica',      desc:'Suavização de rugas com naturalidade e precisão.'               },
  { n:'02', title:'Preenchimento Facial',   desc:'Restauração de volumes com ácido hialurônico.'                  },
  { n:'03', title:'Bioestimuladores',       desc:'Estimulação de colágeno para firmeza progressiva.'              },
  { n:'04', title:'Skinbooster',            desc:'Hidratação profunda com microinjeções de HA.'                   },
  { n:'05', title:'Laser e Luz',            desc:'Tecnologia laser para manchas, vasos e rejuvenescimento.'       },
  { n:'06', title:'Microagulhamento',       desc:'Indução de colágeno para cicatrizes e textura.'                 },
  { n:'07', title:'Peelings Químicos',      desc:'Renovação celular com formulações personalizadas.'              },
  { n:'08', title:'Tratamento Capilar',     desc:'Mesoterapia, PRP e laser para queda capilar.'                   },
  { n:'09', title:'Dermatologia Clínica',   desc:'Consultas e tratamento de dermatoses com precisão.'             },
]

function Tratamentos() {
  const ref = useScrollFadeUp()
  return (
    <section ref={ref} id="tratamentos" className="bg-black pt-28 pb-0 px-10">
      <div className="max-w-[1200px] mx-auto flex items-end justify-between flex-wrap gap-6 fade-up">
        <div>
          <span className="s-label text-white/30">Procedimentos</span>
          <h2 className="text-[clamp(2rem,3.8vw,3.2rem)] font-[300] tracking-[-0.035em] leading-[1.1] text-white">
            Tratamentos <strong className="font-[500]">Especializados</strong>
          </h2>
        </div>
        <button className="mb-2 bg-transparent text-white border border-white/30 px-[1.9rem] py-[0.82rem] rounded-full text-[0.88rem] font-[500] hover:border-white transition-colors">
          Ver Todos →
        </button>
      </div>
      <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px">
        {TRATAMENTOS.map((t) => (
          <div key={t.n} className="fade-up bg-black border border-white/5 p-[2.4rem] group hover:bg-[#3A3A3C] transition-colors cursor-pointer">
            <div className="text-[0.63rem] font-[500] text-white/22 tracking-[0.12em] mb-[1.4rem]">{t.n}</div>
            <h3 className="text-[0.97rem] font-[500] text-white mb-2 tracking-[-0.015em]">{t.title}</h3>
            <p className="text-[0.8rem] font-[300] text-white/42 leading-[1.7]">{t.desc}</p>
            <p className="mt-4 text-[0.72rem] font-[500] text-white/28 group-hover:text-white/65 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all">
              Saiba mais →
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

const DEPOS = [
  { init:'AM', name:'Ana Maria S.',  proc:'Botox + Bioestimulador',  text:'"Minha pele foi completamente transformada. O Dr. Alexander tem uma sensibilidade impressionante — entendeu minha queixa e propôs um plano que mudou minha autoestima."' },
  { init:'PC', name:'Patrícia C.',   proc:'Tratamento de Melasma',   text:'"Tratei meu melasma crônico com a Dra. Camilla e o resultado foi além das expectativas. Profissionalismo, cuidado e resultados reais."'                              },
  { init:'RN', name:'Rodrigo N.',    proc:'Tratamento de Acne',      text:'"Fui para uma consulta de acne e saí com um protocolo completo que resolveu um problema de anos. A estrutura da clínica é impecável."'                              },
  { init:'JL', name:'Juliana L.',    proc:'Preenchimento Labial',    text:'"Preenchimento feito com cuidado e naturalidade. A Dra. Camilla tem um olhar artístico incrível e respeita o que o paciente quer."'                                   },
]

function Depoimentos() {
  const [idx, setIdx] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let p = 0
    const interval = setInterval(() => {
      p += 100 / 60
      setProgress(Math.min(p, 100))
      if (p >= 100) { setIdx((i) => (i + 1) % DEPOS.length); p = 0; setProgress(0) }
    }, 100)
    return () => clearInterval(interval)
  }, [idx])

  const d = DEPOS[idx]

  return (
    <section id="depoimentos" className="bg-black py-28 px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center">
          <span className="s-label text-white/30">Depoimentos</span>
          <h2 className="text-[clamp(2rem,3.8vw,3.2rem)] font-[300] tracking-[-0.035em] leading-[1.1] text-white">
            O que dizem nossos <strong className="font-[500]">pacientes</strong>
          </h2>
        </div>
        <div className="max-w-[700px] mx-auto mt-20 text-center">
          <div className="flex justify-center gap-1 mb-7 text-[0.82rem] text-white">★★★★★</div>
          <p className="text-[clamp(1.15rem,2.2vw,1.45rem)] font-[200] leading-[1.65] text-white tracking-[-0.025em] mb-9">
            {d.text}
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-[38px] h-[38px] rounded-full bg-[#3A3A3C] flex items-center justify-center text-[0.72rem] font-[500] text-white border border-white/12">
              {d.init}
            </div>
            <div className="text-left">
              <p className="text-[0.85rem] font-[500] text-white">{d.name}</p>
              <p className="text-[0.72rem] text-white/38 mt-0.5">{d.proc}</p>
            </div>
          </div>
          <div className="flex gap-1 justify-center mt-10">
            {DEPOS.map((_, i) => (
              <button key={i} onClick={() => { setIdx(i); setProgress(0) }}
                className={`h-[5px] rounded-full transition-all duration-300 ${i === idx ? 'w-[18px] bg-white' : 'w-[5px] bg-white/18'}`}
              />
            ))}
          </div>
          <div className="w-[160px] h-px bg-white/8 mx-auto mt-8 overflow-hidden">
            <div className="h-full bg-white/35 transition-[width_0.1s_linear]" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </section>
  )
}

const RESULTADOS = [
  { tag:'Toxina Botulínica',       title:'Suavização de rugas glabelares',  desc:'Resultado natural após aplicação única, sem downtime.',           sessions:'1 sessão · 14 dias',   dr:'Dr. Alexander' },
  { tag:'Tratamento de Melasma',   title:'Uniformização do tom facial',     desc:'Protocolo combinado com peeling e despigmentantes tópicos.',      sessions:'3 sessões · 90 dias',  dr:'Dra. Camilla'  },
  { tag:'Bioestimulador de Colágeno', title:'Firmeza e redefinição de contorno', desc:'Bioremodelação progressiva com Sculptra em 2 sessões.',     sessions:'2 sessões · 60 dias',  dr:'Dr. Alexander' },
]

function Resultados() {
  const ref = useScrollFadeUp()
  return (
    <section ref={ref} id="resultados" className="bg-[#F5F5F7] py-28 px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 fade-up">
          <div>
            <span className="s-label">Resultados</span>
            <h2 className="text-[clamp(2rem,3.8vw,3.2rem)] font-[300] tracking-[-0.035em] leading-[1.1] text-[#1D1D1F]">
              Transformações <strong className="font-[500]">Reais</strong>
            </h2>
          </div>
          <button className="bg-transparent text-[#1D1D1F] border border-black/22 px-[1.9rem] py-[0.82rem] rounded-full text-[0.88rem] font-[500] hover:border-black transition-colors">
            Ver Mais →
          </button>
        </div>
        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {RESULTADOS.map((r) => (
            <div key={r.title} className="fade-up bg-white rounded-[16px] overflow-hidden border border-[#E8E8ED] hover:-translate-y-[3px] hover:shadow-[0_16px_48px_rgba(0,0,0,0.07)] transition-all duration-300 cursor-pointer">
              {/* Antes / Depois — substitua pelos <img> reais */}
              <div className="grid grid-cols-2 h-[200px]">
                {['Antes','Depois'].map((label, i) => (
                  <div key={label} className={`flex items-center justify-center flex-col gap-2 relative ${i === 0 ? 'bg-[#F5F5F7] border-r border-[#E8E8ED]' : 'bg-[#E8E8ED]'}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D2D2D7" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                    </svg>
                    <span className="text-[0.6rem] text-[#86868B] font-[300]">Foto</span>
                    <span className="absolute bottom-2 left-2 text-[0.58rem] font-[600] tracking-[0.1em] uppercase text-white bg-black/55 px-2 py-[0.2rem] rounded">{label}</span>
                  </div>
                ))}
              </div>
              <div className="p-[1.4rem]">
                <div className="text-[0.62rem] font-[500] tracking-[0.15em] uppercase text-[#86868B] mb-1">{r.tag}</div>
                <h3 className="text-[0.98rem] font-[500] text-[#1D1D1F] mb-1 tracking-[-0.02em]">{r.title}</h3>
                <p className="text-[0.8rem] font-[300] text-[#6E6E73] leading-[1.7]">{r.desc}</p>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-[#F5F5F7]">
                  <span className="text-[0.7rem] text-[#86868B] font-[300]">{r.sessions}</span>
                  <span className="text-[0.72rem] font-[500] text-[#1D1D1F]">{r.dr}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 bg-white rounded-[12px] p-[1.2rem_1.6rem] flex items-center gap-4 border border-[#E8E8ED] fade-up">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#86868B" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <p className="text-[0.78rem] font-[300] text-[#6E6E73] leading-[1.7]">
            Fotos publicadas com autorização expressa dos pacientes, seguindo as diretrizes do CFM.
          </p>
        </div>
      </div>
    </section>
  )
}

const BLOG_POSTS = [
  { bg:'#EBEBED', tag:'Dermatologia Estética', title:'Bioestimuladores de colágeno: quando indicar?', desc:'Entenda como funcionam Sculptra, Radiesse e Ellansé e para quem são indicados.', time:'5 min · Mai 2025' },
  { bg:'#E5E5EA', tag:'Cuidados com a Pele',   title:'Protetor solar: como usar do jeito certo',      desc:'A quantidade ideal, FPS correto e os erros mais comuns na aplicação do filtro.',   time:'4 min · Abr 2025' },
  { bg:'#D8D8DC', tag:'Dermatologia Clínica',  title:'Melasma: tratamento, causas e prevenção',       desc:'O que causa o melasma e como tratar com a combinação certa de protocolos.',        time:'6 min · Mar 2025' },
]

function Blog() {
  const ref = useScrollFadeUp()
  return (
    <section ref={ref} id="blog" className="bg-[#F5F5F7] py-28 px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 fade-up">
          <div><span className="s-label">Conteúdo</span><h2 className="text-[clamp(2rem,3.8vw,3.2rem)] font-[300] tracking-[-0.035em] leading-[1.1] text-[#1D1D1F]">Blog &amp; <strong className="font-[500]">Artigos</strong></h2></div>
          <button className="bg-transparent text-[#1D1D1F] border border-black/22 px-[1.9rem] py-[0.82rem] rounded-full text-[0.88rem] font-[500] hover:border-black transition-colors">Ver Todos →</button>
        </div>
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((p) => (
            <div key={p.title} className="fade-up cursor-pointer group hover:-translate-y-[3px] transition-transform duration-280">
              <div className="aspect-[16/10] rounded-[10px] mb-4" style={{ background: p.bg }} />
              <div className="text-[0.62rem] font-[500] tracking-[0.14em] uppercase text-[#86868B] mb-1">{p.tag}</div>
              <h3 className="text-[1rem] font-[500] text-[#1D1D1F] mb-1 leading-[1.35] tracking-[-0.02em]">{p.title}</h3>
              <p className="text-[0.82rem] font-[300] text-[#6E6E73] leading-[1.7]">{p.desc}</p>
              <div className="flex justify-between items-center mt-3 pt-3 border-t border-[#E8E8ED]">
                <span className="text-[0.7rem] text-[#86868B] font-[300]">{p.time}</span>
                <span className="text-[0.72rem] font-[500] text-[#1D1D1F]">Ler →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const FAQS = [
  { q:'Quanto tempo dura uma consulta?',              a:'As consultas têm duração média de 30 a 50 minutos, com foco em diagnóstico detalhado e elaboração de plano personalizado.'                               },
  { q:'Os procedimentos estéticos são seguros?',      a:'Sim. Todos realizados por médicos dermatologistas com produtos registrados na Anvisa e protocolos baseados em evidências científicas.'                   },
  { q:'Em quanto tempo vejo resultados?',             a:'Botox: 7–14 dias. Bioestimuladores: 1–3 meses progressivamente. Peelings e laser mostram melhora logo após as primeiras sessões.'                       },
  { q:'A clínica atende pelo plano de saúde?',        a:'Atendemos consultas clínicas particulares com emissão de guias para reembolso de alguns planos. Procedimentos estéticos são particulares.'               },
  { q:'Qual o período de recuperação?',               a:'Botox e preenchimentos: sem recuperação. Peelings médios: 3–5 dias. Laser: varia conforme intensidade. Orientamos cada paciente individualmente.'        },
  { q:'Como é feito o agendamento?',                  a:'Pelo formulário do site ou via WhatsApp (83) 2153-2841. Atendemos em João Pessoa e Campina Grande, segunda a sábado.'                                    },
]

function FAQ({ onOpenModal }: { onOpenModal: () => void }) {
  const ref = useScrollFadeUp()
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section ref={ref} id="faq" className="bg-white py-28 px-10">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-[1fr_1.8fr] gap-20 items-start">
        <div className="fade-up">
          <span className="s-label">Dúvidas</span>
          <h2 className="text-[clamp(2rem,3.8vw,3.2rem)] font-[300] tracking-[-0.035em] leading-[1.1] text-[#1D1D1F]">
            Perguntas <strong className="font-[500]">Frequentes</strong>
          </h2>
          <p className="text-[0.97rem] font-[300] text-[#6E6E73] leading-[1.8] mt-3">
            Tire suas dúvidas sobre tratamentos, resultados e atendimento.
          </p>
          <div className="flex flex-col gap-3 mt-9">
            <button onClick={onOpenModal} className="bg-[#1D1D1F] text-white px-[1.9rem] py-[0.82rem] rounded-full text-[0.88rem] font-[500] hover:bg-[#3A3A3C] transition-colors">
              Agendar Consulta
            </button>
            <a href="https://wa.me/558321532841" target="_blank" rel="noopener noreferrer"
              className="text-[0.82rem] font-normal text-[#6E6E73] py-[0.4rem] hover:text-[#1D1D1F] transition-colors">
              WhatsApp (83) 2153-2841 ↗
            </a>
          </div>
        </div>
        <div className="fade-up border-t border-[#E8E8ED]">
          {FAQS.map((faq, i) => (
            <div key={i} className="border-b border-[#E8E8ED]">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 py-[1.3rem] text-[0.9rem] font-normal text-[#1D1D1F] text-left hover:text-[#6E6E73] transition-colors"
              >
                {faq.q}
                <span className={`w-[22px] h-[22px] rounded-full flex-shrink-0 flex items-center justify-center text-[0.88rem] border border-[#D2D2D7] transition-all duration-300 ${open === i ? 'bg-[#1D1D1F] text-white border-[#1D1D1F] rotate-45' : 'bg-[#F5F5F7] text-[#6E6E73]'}`}>
                  +
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-400 ${open === i ? 'max-h-[300px]' : 'max-h-0'}`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)' }}>
                <p className="pb-[1.3rem] text-[0.84rem] font-[300] text-[#6E6E73] leading-[1.85]">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Localizacao() {
  const ref = useScrollFadeUp()
  const units = [
    { city: 'João Pessoa, PB',    label: 'João Pessoa',    addr: 'Rua [Nome da Rua], Nº [Número]\nBairro [Bairro] · CEP [00000-000]', maps: 'https://maps.google.com' },
    { city: 'Campina Grande, PB', label: 'Campina Grande', addr: 'Rua [Nome da Rua], Nº [Número]\nBairro [Bairro] · CEP [00000-000]', maps: 'https://maps.google.com' },
  ]
  return (
    <section ref={ref} id="localizacao" className="bg-[#1D1D1F] py-28 px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center max-w-[600px] mx-auto fade-up">
          <span className="s-label text-white/32">Onde estamos</span>
          <h2 className="text-[clamp(2rem,3.8vw,3.2rem)] font-[300] tracking-[-0.035em] leading-[1.1] text-white">
            Duas unidades <strong className="font-[500]">na Paraíba</strong>
          </h2>
          <p className="text-[0.97rem] font-[300] text-white/42 leading-[1.8] mt-3">
            Atendemos nas principais cidades com estrutura completa e equipe especializada.
          </p>
        </div>
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {units.map((u) => (
            <div key={u.city} className="fade-up bg-white/4 border border-white/8 rounded-[16px] overflow-hidden hover:bg-white/7 transition-colors">
              {/* Map placeholder */}
              <div className="h-[220px] bg-[#3A3A3C] relative overflow-hidden flex items-center justify-center border-b border-white/6">
                <div className="absolute inset-0 opacity-15"
                  style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)', backgroundSize: '32px 32px' }} />
                <div className="relative z-10 flex flex-col items-center gap-1">
                  <div className="w-4 h-4 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.15)]" />
                  <div className="w-px h-6 bg-white/30" />
                  <span className="text-[0.62rem] font-[500] text-white/50 tracking-[0.08em] uppercase">{u.label}</span>
                </div>
              </div>
              <div className="p-[1.6rem]">
                <h3 className="text-[1.05rem] font-[500] text-white tracking-[-0.02em] mb-1">{u.city}</h3>
                <p className="text-[0.82rem] font-[300] text-white/42 leading-[1.7] mb-4 whitespace-pre-line">{u.addr}</p>
                <div className="mb-4">
                  <p className="text-[0.75rem] font-[300] text-white/35 mb-1">Segunda a Sexta · 8h às 18h</p>
                  <p className="text-[0.75rem] font-[300] text-white/35">Sábado · 8h às 13h</p>
                </div>
                <div className="flex gap-2">
                  <a href={u.maps} target="_blank" rel="noopener noreferrer"
                    className="flex-1 text-center bg-white/8 border border-white/10 text-white/70 rounded-[8px] py-[0.55rem] text-[0.75rem] font-normal hover:bg-white/14 hover:text-white transition-colors">
                    Ver no Mapa ↗
                  </a>
                  <a href="https://wa.me/558321532841" target="_blank" rel="noopener noreferrer"
                    className="flex-1 text-center bg-[rgba(37,211,102,0.15)] border border-[rgba(37,211,102,0.2)] text-white/75 rounded-[8px] py-[0.55rem] text-[0.75rem] font-normal hover:bg-[rgba(37,211,102,0.25)] transition-colors">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTAFinal({ onOpenModal }: { onOpenModal: () => void }) {
  const ref = useScrollFadeUp()
  return (
    <section ref={ref} id="contato" className="bg-[#F5F5F7] py-28 px-10 text-center">
      <div className="max-w-[1200px] mx-auto fade-up">
        <span className="s-label">Dê o primeiro passo</span>
        <h2 className="text-[clamp(2rem,3.8vw,3.2rem)] font-[300] tracking-[-0.035em] leading-[1.1] text-[#1D1D1F] max-w-[620px] mx-auto mb-5">
          Sua pele mais saudável, <strong className="font-[500]">luminosa e confiante</strong>
        </h2>
        <p className="text-[0.97rem] font-[300] text-[#6E6E73] max-w-[460px] mx-auto leading-[1.8]">
          Agende com Dr. Alexander ou Dra. Camilla e descubra o plano ideal para a sua pele.
        </p>
        <div className="flex gap-3 justify-center flex-wrap mt-10">
          <button onClick={onOpenModal} className="bg-[#1D1D1F] text-white px-[1.9rem] py-[0.82rem] rounded-full text-[0.88rem] font-[500] hover:bg-[#3A3A3C] hover:scale-[1.02] transition-all duration-250">
            Agendar Consulta
          </button>
          <a href="https://wa.me/558321532841" target="_blank" rel="noopener noreferrer"
            className="bg-white text-[#1D1D1F] border border-[#D2D2D7]/50 px-[1.9rem] py-[0.82rem] rounded-full text-[0.88rem] font-[500] hover:border-black transition-colors">
            Fale pelo WhatsApp
          </a>
        </div>
        <p className="mt-10 text-[0.7rem] text-[#86868B] font-[300] tracking-[0.08em] uppercase">
          João Pessoa · Campina Grande · Paraíba
        </p>
      </div>
    </section>
  )
}

function Footer() {
  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return (
    <footer className="bg-[#1D1D1F] pt-16 pb-8 px-10">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-16">
        <div>
          <div className="logo-name text-white">Bahllmer</div>
          <div className="logo-sub text-white/28">Dermatologia</div>
          <p className="text-[0.8rem] font-[300] text-white/32 leading-[1.8] mt-4 max-w-[240px]">
            Referência em Dermatologia Clínica e Estética na Paraíba. Cuidado humano, tecnologia de ponta e resultados que transformam.
          </p>
          <div className="flex gap-5 mt-5">
            <a href="https://instagram.com/bahllmer" target="_blank" rel="noopener noreferrer" className="text-[0.75rem] text-white/35 hover:text-white transition-colors">@bahllmer</a>
            <a href="https://instagram.com/camillabahllmer" target="_blank" rel="noopener noreferrer" className="text-[0.75rem] text-white/35 hover:text-white transition-colors">@camillabahllmer</a>
          </div>
        </div>
        {[
          { title:'Clínica',     links:[{l:'Sobre os Médicos', id:'sobre'},{l:'Resultados',id:'resultados'},{l:'Blog',id:'blog'},{l:'FAQ',id:'faq'}] },
          { title:'Tratamentos', links:[{l:'Toxina Botulínica'},{l:'Preenchimento'},{l:'Bioestimuladores'},{l:'Laser'},{l:'Dermatologia Clínica'}] },
          { title:'Contato',     links:[{l:'João Pessoa, PB'},{l:'Campina Grande, PB'},{l:'(83) 2153-2841',href:'tel:08321532841'},{l:'WhatsApp',href:'https://wa.me/558321532841'}] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-[0.62rem] font-[500] tracking-[0.18em] uppercase text-white/28 mb-4">{col.title}</h4>
            {col.links.map((link) => (
              'id' in link
                ? <button key={link.l} onClick={() => goTo(link.id!)} className="block text-[0.8rem] font-[300] text-white/46 hover:text-white transition-colors mb-2">{link.l}</button>
                : 'href' in link
                  ? <a key={link.l} href={link.href} className="block text-[0.8rem] font-[300] text-white/46 hover:text-white transition-colors mb-2">{link.l}</a>
                  : <span key={link.l} className="block text-[0.8rem] font-[300] text-white/46 mb-2">{link.l}</span>
            ))}
          </div>
        ))}
      </div>
      <div className="max-w-[1200px] mx-auto border-t border-white/7 pt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[0.7rem] font-[300] text-white/22">© 2025 Clínica Bahllmer · Todos os direitos reservados</p>
        <p className="text-[0.7rem] font-[300] text-white/22">CRM Dr. Alexander: 14.638 · CRM Dra. Camilla: 12.842</p>
      </div>
    </footer>
  )
}

/* ── HOME PAGE ───────────────────────────────────────────────── */
export function Home() {
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    captureTrackingParams()
  }, [])

  return (
    <>
      <Header onOpenModal={() => setModalOpen(true)} />
      <main>
        <Hero          onOpenModal={() => setModalOpen(true)} />
        <Numbers />
        <Dores         onOpenModal={() => setModalOpen(true)} />
        <Sobre         onOpenModal={() => setModalOpen(true)} />
        <Resultados />
        <Tratamentos />
        <Depoimentos />
        <Blog />
        <FAQ           onOpenModal={() => setModalOpen(true)} />
        <Localizacao />
        <CTAFinal      onOpenModal={() => setModalOpen(true)} />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
