import {
  FiActivity,
  FiClock,
  FiCoffee,
  FiFileText,
  FiMessageCircle,
  FiRefreshCw,
  FiShield,
  FiTarget,
} from 'react-icons/fi'
import { TbBarbell, TbHeadset, TbSalad } from 'react-icons/tb'

/**
 * Todo o conteúdo da landing em um único lugar — trocar copy/preço não exige mexer em componente.
 * Dados fictícios (projeto de exemplo). Preços em centavos.
 */

export const brand = {
  name: 'FORJA',
  suffix: 'Performance',
  whatsapp: 'https://wa.me/5500000000000?text=Quero%20come%C3%A7ar%20na%20consultoria',
  instagram: 'https://instagram.com',
}

export const nav = [
  { label: 'Planos', href: '#planos' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'App', href: '#app' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Dúvidas', href: '#duvidas' },
]

export const hero = {
  badge: 'Vagas abertas para dezembro',
  titleLines: ['Transforme', 'seu corpo', 'com método'],
  highlight: 'seu corpo',
  subtitle:
    'Treino e dieta individualizados, ajustes a cada 15 dias e suporte direto no WhatsApp. A partir de R$ 149/mês.',
  primaryCta: 'Quero começar',
  secondaryCta: 'Ver os planos',
  bullets: ['Dieta flexível', 'Treino para a sua rotina', 'Resposta em até 24h'],
}

export const stats = [
  { value: 4200, suffix: '+', label: 'alunos acompanhados' },
  { value: 9, suffix: ' anos', label: 'de consultoria online' },
  { value: 97, suffix: '%', label: 'renovam o plano' },
  { value: 24, suffix: 'h', label: 'tempo médio de resposta' },
]

export const marquee = [
  'Dieta flexível',
  'Treino personalizado',
  'Suporte no WhatsApp',
  'Ajustes quinzenais',
  'App exclusivo',
  'Time de nutri e educador físico',
]

export const benefits = [
  {
    icon: TbSalad,
    title: 'Dieta que você sustenta',
    text: 'Plano montado com os alimentos que você já come, com substituições para cada refeição e macros calculados na sua realidade.',
  },
  {
    icon: TbBarbell,
    title: 'Treino sob medida',
    text: 'Periodização para o seu tempo, equipamento disponível e nível atual — com vídeo de execução em cada exercício.',
  },
  {
    icon: TbHeadset,
    title: 'Acompanhamento de perto',
    text: 'Dúvida no mercado, no restaurante ou na academia: você fala direto com o time e tem resposta em até 24 horas.',
  },
]

export const included = [
  'Dieta individualizada com lista de substituições',
  'Treino com vídeos de execução',
  'Ajustes a cada 15 dias',
  'Suporte por WhatsApp com o time',
  'Acesso ao app FORJA sem anúncios',
  'Protocolo de suplementação (quando necessário)',
  'Checklist de medidas e fotos de evolução',
  'Sem taxa de adesão e sem fidelidade além do plano',
]

/** monthly = valor mensal do plano, em centavos. O primeiro `featured` vira o destaque visual. */
export const plans = [
  { id: 'anual', name: 'Anual', months: 12, monthly: 14900, featured: true, tag: 'Melhor custo' },
  { id: 'semestral', name: 'Semestral', months: 6, monthly: 17900 },
  { id: 'trimestral', name: 'Trimestral', months: 3, monthly: 20900 },
  { id: 'mensal', name: 'Mensal', months: 1, monthly: 23900 },
]

/**
 * Antes/depois: fotos ILUSTRATIVAS do Unsplash (livres para uso), não são clientes reais.
 * `img()` monta a URL já recortada no tamanho que o card usa.
 */
const img = (id) => `https://images.unsplash.com/${id}?w=620&h=820&fit=crop&q=70`

export const transformations = [
  {
    name: 'Marina S.',
    result: '-14 kg',
    time: '7 meses',
    before: img('photo-1518611012118-696072aa579a'),
    after: img('photo-1594381898411-846e7d193883'),
  },
  {
    name: 'Rafael T.',
    result: '+8 kg de massa',
    time: '4 meses',
    before: img('photo-1517836357463-d25dfeac3438'),
    after: img('photo-1581009146145-b5ef050c2e1e'),
  },
  {
    name: 'Juliana P.',
    result: '-9 kg',
    time: '6 meses',
    before: img('photo-1544367567-0f2fcb009e0b'),
    after: img('photo-1532384748853-8f54a8f476e2'),
  },
  {
    name: 'Diego M.',
    result: 'Primeiro palco',
    time: '10 meses',
    before: img('photo-1571019613454-1cb2f99b2d8b'),
    after: img('photo-1526506118085-60ce8714f8c5'),
  },
  {
    name: 'Carla R.',
    result: '-6 kg pós-parto',
    time: '5 meses',
    before: img('photo-1546483875-ad9014c88eba'),
    after: img('photo-1550345332-09e3ac987658'),
  },
  {
    name: 'Bruno A.',
    result: 'Exames normalizados',
    time: '5 meses',
    before: img('photo-1552674605-db6ffd4facb5'),
    after: img('photo-1583454110551-21f2fa2afe61'),
  },
]

export const steps = [
  {
    title: 'Escolha o plano',
    text: 'Pagamento no PIX com 5% off ou em até 12x no cartão. Acesso liberado na hora.',
  },
  {
    title: 'Responda a anamnese',
    text: 'Um formulário completo sobre rotina, histórico, preferências alimentares e exames.',
  },
  {
    title: 'Receba treino e dieta',
    text: 'Em até 72h seu plano está no app, com vídeo explicando cada decisão do protocolo.',
  },
  {
    title: 'Ajuste e evolua',
    text: 'A cada 15 dias revisamos números, fotos e feedbacks para calibrar o próximo ciclo.',
  },
]

export const appFeatures = [
  'Treino do dia com séries, cargas e histórico',
  'Vídeo de execução em todos os exercícios',
  'Contador de macros com busca de alimentos',
  'Gráficos de peso, medidas e aderência',
  'Chat com o time dentro do app',
]

export const testimonials = [
  {
    name: 'Marina S.',
    result: '-14 kg em 7 meses',
    text: 'Primeira vez que consegui seguir uma dieta sem odiar o processo. Tudo era ajustado na minha rotina de plantão.',
  },
  {
    name: 'Rafael T.',
    result: '+8 kg de massa',
    text: 'Eu treinava há 3 anos sem sair do lugar. Com periodização e dieta certa, mudou tudo em 4 meses.',
  },
  {
    name: 'Juliana P.',
    result: '-9 kg e mantendo',
    text: 'O suporte é o diferencial. Mandei foto do menu do restaurante e me responderam em minutos.',
  },
  {
    name: 'Diego M.',
    result: 'Bodybuilder estreante',
    text: 'Entrei no meu primeiro campeonato com o protocolo deles. Zero achismo, tudo medido.',
  },
  {
    name: 'Carla R.',
    result: '-6 kg no pós-parto',
    text: 'Respeitaram meu tempo e minha amamentação. Treino de 35 minutos que eu realmente consigo fazer.',
  },
  {
    name: 'Bruno A.',
    result: 'Colesterol normalizado',
    text: 'Além da estética, meus exames voltaram ao normal em 5 meses. Vale cada centavo.',
  },
]

/** `icon` é um componente do react-icons — renderizado direto pelo Faq. */
export const faq = [
  {
    icon: FiActivity,
    q: 'Preciso de academia?',
    a: 'Não. Montamos o treino com o que você tem — academia completa, halteres em casa ou só peso do corpo.',
  },
  {
    icon: FiClock,
    q: 'Em quanto tempo recebo meu plano?',
    a: 'Em até 72 horas úteis depois de enviar a anamnese completa.',
  },
  {
    icon: FiCoffee,
    q: 'A dieta é restritiva?',
    a: 'Trabalhamos com dieta flexível: os alimentos que você gosta, dentro dos seus macros, com substituições.',
  },
  {
    icon: FiMessageCircle,
    q: 'Quem responde o meu WhatsApp?',
    a: 'O time de nutricionistas e educadores físicos, com supervisão. Resposta em até 24h em dias úteis.',
  },
  {
    icon: FiFileText,
    q: 'Tem contrato de fidelidade?',
    a: 'Não. Você contrata o período que escolher e renova se quiser. Sem multa, sem taxa de adesão.',
  },
  {
    icon: FiTarget,
    q: 'Serve para quem quer emagrecer e para quem quer ganhar massa?',
    a: 'Sim. O protocolo é construído a partir do seu objetivo, histórico e exames.',
  },
  {
    icon: FiRefreshCw,
    q: 'Posso trocar de plano depois?',
    a: 'Pode fazer upgrade a qualquer momento — o valor pago é abatido no plano novo.',
  },
  {
    icon: FiShield,
    q: 'Como funciona o reembolso?',
    a: 'Você tem 7 dias de garantia a partir da compra, conforme o Código de Defesa do Consumidor.',
  },
]
