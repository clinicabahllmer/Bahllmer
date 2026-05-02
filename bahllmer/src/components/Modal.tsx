import { useState } from 'react'
import { X } from 'lucide-react'
import { cn, buildWhatsAppLink, getTrackingParams } from '@/lib/utils'

const TRATAMENTOS = [
  'Consulta Dermatológica',
  'Toxina Botulínica',
  'Preenchimento Facial',
  'Bioestimuladores',
  'Skinbooster',
  'Laser / Luz',
  'Microagulhamento',
  'Peeling Químico',
  'Tratamento Capilar',
  'Outro',
]

interface ModalProps {
  open: boolean
  onClose: () => void
}

export function Modal({ open, onClose }: ModalProps) {
  const [nome,      setNome]      = useState('')
  const [whatsapp,  setWhatsapp]  = useState('')
  const [email,     setEmail]     = useState('')
  const [tratamento, setTratamento] = useState('')
  const [mensagem,  setMensagem]  = useState('')

  const handleSubmit = () => {
    if (!nome.trim() || !whatsapp.trim()) {
      alert('Por favor, preencha nome e WhatsApp.')
      return
    }

    // TODO: save lead to Supabase here
    // const tracking = getTrackingParams()
    // await supabase.from('leads').insert({ nome, whatsapp, email, tratamento, mensagem, ...tracking })

    const url = buildWhatsAppLink(nome, tratamento, mensagem)
    window.open(url, '_blank')
    onClose()
  }

  return (
    <div
      className={cn(
        'fixed inset-0 bg-black/60 backdrop-blur-xl z-[300] flex items-center justify-center p-6 transition-opacity duration-350',
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      )}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={cn(
          'bg-white rounded-[20px] p-[2.4rem] w-full max-w-[460px] relative transition-all duration-400',
          open ? 'scale-100 translate-y-0' : 'scale-[0.97] translate-y-4'
        )}
        style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)' }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#86868B] hover:bg-[#E8E8ED] transition-colors"
        >
          <X size={14} />
        </button>

        <h2 className="text-[1.45rem] font-[300] tracking-[-0.035em] text-[#1D1D1F] mb-1">
          Agendar Consulta
        </h2>
        <p className="text-[0.83rem] font-[300] text-[#6E6E73] mb-7">
          Preencha os dados e entraremos em contato em até 2 horas úteis.
        </p>

        <div className="space-y-4">
          <Field label="Nome Completo">
            <input className="form-input" type="text" placeholder="Seu nome" value={nome} onChange={(e) => setNome(e.target.value)} />
          </Field>
          <Field label="WhatsApp">
            <input className="form-input" type="tel" placeholder="(83) 9 0000-0000" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
          </Field>
          <Field label="E-mail">
            <input className="form-input" type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <Field label="Tratamento de Interesse">
            <select className="form-input" value={tratamento} onChange={(e) => setTratamento(e.target.value)}>
              <option value="">Selecione...</option>
              {TRATAMENTOS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Mensagem (opcional)">
            <input className="form-input" type="text" placeholder="Sua queixa ou dúvida" value={mensagem} onChange={(e) => setMensagem(e.target.value)} />
          </Field>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-[#1D1D1F] text-white py-[0.88rem] rounded-[9px] text-[0.88rem] font-[500] mt-5 hover:bg-[#3A3A3C] transition-colors"
        >
          Confirmar Agendamento →
        </button>
        <p className="text-[0.68rem] text-[#86868B] text-center mt-3 font-[300]">
          Seus dados estão protegidos e não serão compartilhados.
        </p>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          padding: 0.72rem 0.95rem;
          border: 0.5px solid #D2D2D7;
          border-radius: 9px;
          font-size: 0.88rem;
          color: #1D1D1F;
          background: white;
          font-family: inherit;
          transition: border-color 0.2s;
          outline: none;
          appearance: none;
          letter-spacing: -0.01em;
        }
        .form-input:focus { border-color: #1D1D1F; }
      `}</style>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[0.67rem] font-[500] tracking-[0.08em] uppercase text-[#6E6E73] mb-[0.35rem]">
        {label}
      </label>
      {children}
    </div>
  )
}
