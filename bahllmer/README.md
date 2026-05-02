# Bahllmer Dermatologia — Site Institucional

## Stack
- React 18 + Vite + TypeScript
- Tailwind CSS v3
- Framer Motion (disponível para animações futuras)
- React Router DOM v6
- Lucide React (ícones)

---

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`

---

## Como importar no Lovable

1. Crie um novo projeto no Lovable
2. Escolha **"Import from GitHub"** ou **"Upload ZIP"**
3. Faça upload do arquivo `.zip` deste projeto
4. O Lovable detectará automaticamente a stack React + Vite + Tailwind

---

## Como inserir imagens reais

Substitua os placeholders nos componentes:

### Foto dos médicos (seção Sobre)
Em `src/pages/Home.tsx`, localize o comentário:
```tsx
{/* Substitua por <img src="/images/foto-doutores.jpg" ... /> */}
```
Coloque a imagem em `public/images/foto-doutores.jpg` e substitua o bloco pelo `<img>`.

### Fotos dos tópicos (Formação / Atualização / Atendimento)
Cada `<div className="foto-slot">` pode ser substituído por:
```tsx
<img
  src="/images/formacao.jpg"
  alt="Dr. Alexander durante especialização"
  className="w-full aspect-video object-cover rounded-[10px]"
/>
```

### Fotos de Resultados (Antes/Depois)
Em cada card de resultado, substitua os dois `<div>` de placeholder por:
```tsx
<img src="/images/resultado-botox-antes.jpg" alt="Antes" className="w-full h-full object-cover" />
<img src="/images/resultado-botox-depois.jpg" alt="Depois" className="w-full h-full object-cover" />
```

---

## Integração com Supabase (leads)

No arquivo `src/components/Modal.tsx`, localize o comentário:
```ts
// TODO: save lead to Supabase here
```

Instale o cliente:
```bash
npm install @supabase/supabase-js
```

Crie `src/lib/supabase.ts`:
```ts
import { createClient } from '@supabase/supabase-js'
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)
```

Crie `.env`:
```
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=SUA-ANON-KEY
```

---

## Endereços das unidades

Em `src/pages/Home.tsx`, função `Localizacao()`, substitua:
```
Rua [Nome da Rua], Nº [Número]
Bairro [Bairro] · CEP [00000-000]
```
pelos endereços reais e atualize os links do Google Maps.

---

## Próximas páginas

Os routes já estão criados em `src/App.tsx` (comentados).
Descomente conforme for construindo:
- `/sobre` — bio completa dos médicos
- `/tratamentos/:slug` — página individual por tratamento  
- `/blog` e `/blog/:slug` — listagem e post
- `/admin` — CRM com Kanban (requer autenticação Supabase)
