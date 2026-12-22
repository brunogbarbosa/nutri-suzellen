# Suzellen — Nutricionista em Recife e online

Site institucional de Suzellen (@suzellennutri), nutricionista em
Recife (PE) e online, antropometrista e graduanda em Educação Física
(5/8, conforme o perfil). Focos do perfil: estratégia e
individualidade, sem extremismo, respeitando história, rotina e
escolhas. Nome completo e CRN não constam no perfil — não foram
inventados.

Base: template Editorial Oliva Premium (Next.js App Router, TypeScript,
fontes locais Cormorant Garamond + Instrument Sans), personalizado com
paleta ameixa profundo, roxo, marrom/cobre, areia rosada e marfim (das
fotos dela: conjunto roxo do ensaio, blusa marrom e fundo claro) e
monograma S. Nav sem sombra/gradiente escuro no hero.

## Contato e pendências

- **WhatsApp confirmado:** +55 81 98886-7566, seguindo o link da bio
  do Instagram (bit.ly/suzellennutricionista → wa.link →
  api.whatsapp.com/send?phone=5581988867566). Os CTAs usam esse número
  com mensagens pré-preenchidas (ver `lib/site.ts`).
- Pendências antes de divulgar: confirmar com a profissional nome
  completo, CRN, endereço do atendimento presencial em Recife,
  horários e detalhes do acompanhamento. Nenhum desses dados foi
  inventado.

## Desenvolvimento

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL`
   com a URL pública final para metadados absolutos.
3. Deploy a partir da branch `main`.
