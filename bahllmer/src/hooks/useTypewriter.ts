import { useState, useEffect } from 'react'

const WORDS = ['Saúde da Pele', 'Dermatologia Estética', 'Rejuvenescimento', 'Bem-Estar da Pele']

export function useTypewriter() {
  const [text, setText] = useState('')

  useEffect(() => {
    let wordIndex = 0
    let charIndex = 0
    let deleting = false
    let wait = 0
    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      const word = WORDS[wordIndex]
      if (wait > 0) { wait--; timer = setTimeout(tick, 50); return }

      if (!deleting) {
        setText(word.slice(0, ++charIndex))
        if (charIndex === word.length) { deleting = true; wait = 36; timer = setTimeout(tick, 80); return }
      } else {
        setText(word.slice(0, --charIndex))
        if (charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % WORDS.length; wait = 4; timer = setTimeout(tick, 80); return }
      }
      timer = setTimeout(tick, deleting ? 36 : 74)
    }

    timer = setTimeout(tick, 800)
    return () => clearTimeout(timer)
  }, [])

  return text
}
