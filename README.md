# FORJA Performance — landing de vendas (exemplo)

Landing page de consultoria fitness com React 19, Vite, Tailwind v4, Motion e react-icons.
Conteúdo, marca e preços são **fictícios** — serve como referência de layout e animação.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # cálculos de preço (node:test)
npm run build
```

## Estrutura

```
src/
  data/content.js     todo o copy, planos, FAQ e ícones — editar aqui, não nos componentes
  lib/price.js        matemática de preço em centavos (PIX, parcelas, economia) + teste
  lib/motion.js       variants compartilhados (fadeUp, scaleIn, stagger, revealOnce)
  components/ui/      Reveal, Button, SectionHeading, Counter
  components/         uma seção por arquivo, na ordem em que aparecem no App.jsx
```

## Animações

| Onde | Efeito |
|---|---|
| Topo da página | barra de progresso de scroll (`useScroll` + `useSpring`) |
| Canto inferior | anel com a % da página lida (`useMotionTemplate` + conic-gradient), clica e volta ao topo |
| Navbar | fixa, entra de cima, ganha blur/borda ao rolar; no mobile abre painel em tela cheia com stagger e travando o scroll do body |
| Hero | título em stagger por linha, parallax no scroll, card com tilt 3D no mouse, badges flutuando, glow pulsando |
| Faixa | marquee infinito |
| Benefícios | reveal em stagger, hover elevando o card, ícone girando |
| Números | contadores animam ao entrar na tela |
| Planos | pill de pagamento com `layoutId`, preço trocando com `AnimatePresence`, badge pulsando |
| Antes e depois | galeria vertical: seção alta + conteúdo sticky, a coluna de cards sobe no Y conforme a página rola (distância medida, não em %), com recorte esmaecido nas pontas e zoom lento nas fotos |
| Como funciona | linha vertical que preenche conforme o scroll da seção |
| App | mockup flutuando, telas em crossfade automático |
| Depoimentos | grid em stagger, hover com leve rotação |
| FAQ | acordeão com altura animada, ícone por pergunta e `+` girando 135° |
| CTA final | gradiente cônico girando no fundo |

## Mobile

- header fixo + `scroll-margin-top` nas âncoras (o conteúdo não fica escondido atrás dele);
- planos e depoimentos viram carrossel com snap horizontal (`snap-row` em `index.css`) — rolagem nativa, com inércia;
- reveal dispara com 15% do bloco visível, senão blocos altos nunca animam em tela de celular;
- ícones vêm do `react-icons` (sem emoji).

Tudo respeita `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">` em `main.jsx`.
