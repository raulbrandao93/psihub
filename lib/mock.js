// In-memory mock data for the PsiHub prototype.
export const currentUser = {
  name: 'Dra. Elena Martins',
  firstName: 'Elena',
  crp: '06/123456',
  email: 'elena@psihub.com.br',
  avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face',
  plan: 'Pro',
};

export const specialties = [
  'Ansiedade', 'Depressão', 'Relacionamentos', 'Traumas', 'Fobias',
  'TOC', 'Luto', 'Autoestima', 'Burnout', 'Adolescentes', 'Casais',
];

export const approaches = ['TCC', 'Psicanálise', 'Humanista', 'Gestalt', 'Sistêmica', 'ACT'];

export const psychologists = [
  {
    id: 'p1',
    name: 'Dra. Mariana Costa',
    bio: 'Atendimento humanizado para adultos com foco em ansiedade, burnout e desenvolvimento de carreira.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
    specialties: ['Ansiedade', 'Burnout', 'Autoestima'],
    approaches: ['TCC', 'ACT'],
    price: 180, rating: 4.9, reviews: 128, nextSlot: 'Hoje, 19:00',
    city: 'São Paulo', format: ['Online', 'Presencial'],
  },
  {
    id: 'p2',
    name: 'Dr. Rafael Lima',
    bio: 'Psicanalista, especialista em luto, traumas e processos de transição.',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    specialties: ['Luto', 'Traumas', 'Depressão'],
    approaches: ['Psicanálise'],
    price: 220, rating: 4.8, reviews: 86, nextSlot: 'Amanhã, 08:00',
    city: 'Rio de Janeiro', format: ['Online'],
  },
  {
    id: 'p3',
    name: 'Dra. Beatriz Ferreira',
    bio: 'Casais, relacionamentos e terapia sistêmica. +12 anos de experiência.',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face',
    specialties: ['Casais', 'Relacionamentos'],
    approaches: ['Sistêmica'],
    price: 260, rating: 5.0, reviews: 204, nextSlot: 'Qui, 21:00',
    city: 'Belo Horizonte', format: ['Online', 'Presencial'],
  },
  {
    id: 'p4',
    name: 'Dr. Caio Mendes',
    bio: 'TCC para adolescentes e jovens adultos. Foco em TOC, fobias e ansiedade social.',
    avatar: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400&h=400&fit=crop&crop=face',
    specialties: ['TOC', 'Fobias', 'Adolescentes'],
    approaches: ['TCC'],
    price: 150, rating: 4.7, reviews: 61, nextSlot: 'Sex, 14:00',
    city: 'Curitiba', format: ['Online'],
  },
  {
    id: 'p5',
    name: 'Dra. Juliana Rocha',
    bio: 'Humanista, com especialização em autoestima e desenvolvimento pessoal.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
    specialties: ['Autoestima', 'Ansiedade'],
    approaches: ['Humanista', 'Gestalt'],
    price: 170, rating: 4.9, reviews: 152, nextSlot: 'Seg, 10:00',
    city: 'Porto Alegre', format: ['Online', 'Presencial'],
  },
  {
    id: 'p6',
    name: 'Dr. André Souza',
    bio: 'Atendimento TCC focado em depressão, ansiedade e transtornos do humor.',
    avatar: 'https://images.unsplash.com/photo-1615109398623-88346a601842?w=400&h=400&fit=crop&crop=face',
    specialties: ['Depressão', 'Ansiedade'],
    approaches: ['TCC'],
    price: 140, rating: 4.6, reviews: 44, nextSlot: 'Hoje, 20:30',
    city: 'Fortaleza', format: ['Online'],
  },
];

export const patients = [
  { id: 'pt1', name: 'Elena Richardson', age: 34, since: '2024-02-03', sessions: 28, status: 'Ativo', phone: '+55 11 98765-4321', nextSession: '2026-04-22 19:00', lastMood: 'Neutro' },
  { id: 'pt2', name: 'Marcos Oliveira', age: 42, since: '2023-09-12', sessions: 51, status: 'Ativo', phone: '+55 11 99876-1122', nextSession: '2026-04-23 18:00', lastMood: 'Melhor' },
  { id: 'pt3', name: 'Carolina Braga', age: 28, since: '2024-11-01', sessions: 12, status: 'Ativo', phone: '+55 11 97654-5566', nextSession: '2026-04-22 20:00', lastMood: 'Ansiosa' },
  { id: 'pt4', name: 'Rodrigo Antunes', age: 37, since: '2025-01-19', sessions: 7, status: 'Pausado', phone: '+55 11 98888-7777', nextSession: null, lastMood: 'Pior' },
  { id: 'pt5', name: 'Fernanda Dias', age: 25, since: '2025-03-14', sessions: 4, status: 'Ativo', phone: '+55 11 96655-1010', nextSession: '2026-04-24 08:00', lastMood: 'Neutro' },
];

export const appointments = [
  { id: 'a1', patient: 'Elena Richardson', when: '2026-04-22 19:00', duration: 50, type: 'Individual', status: 'Confirmado', channel: 'Online' },
  { id: 'a2', patient: 'Carolina Braga', when: '2026-04-22 20:00', duration: 50, type: 'Individual', status: 'Confirmado', channel: 'Online' },
  { id: 'a3', patient: 'Marcos Oliveira', when: '2026-04-23 18:00', duration: 50, type: 'Individual', status: 'Pendente pagamento', channel: 'Presencial' },
  { id: 'a4', patient: 'Fernanda Dias', when: '2026-04-24 08:00', duration: 50, type: 'Avaliação inicial', status: 'Confirmado', channel: 'Online' },
  { id: 'a5', patient: 'Marcos Oliveira', when: '2026-04-25 18:00', duration: 50, type: 'Individual', status: 'Confirmado', channel: 'Presencial' },
];

export const revenueSeries = [
  { label: 'Seg', value: 540 }, { label: 'Ter', value: 760 },
  { label: 'Qua', value: 640 }, { label: 'Qui', value: 980 },
  { label: 'Sex', value: 1120 }, { label: 'Sáb', value: 480 }, { label: 'Dom', value: 260 },
];

export const monthlyRevenue = [
  { label: 'Nov', value: 14200 }, { label: 'Dez', value: 15800 },
  { label: 'Jan', value: 12900 }, { label: 'Fev', value: 16100 },
  { label: 'Mar', value: 17800 }, { label: 'Abr', value: 19250 },
];

export const noShowSeries = [
  { label: 'Nov', value: 12 }, { label: 'Dez', value: 9 }, { label: 'Jan', value: 14 },
  { label: 'Fev', value: 8 }, { label: 'Mar', value: 6 }, { label: 'Abr', value: 5 },
];

export const courses = [
  { id: 'c1', title: 'IA na clínica: usando ferramentas para produtividade', tutor: 'Dra. Patrícia Almeida', duration: '6h 40min', price: 349, rating: 4.9, students: 1240, theme: 'IA / Produtividade', cover: 'https://images.unsplash.com/photo-1677442135132-4ee57a26e9bd?w=800&h=500&fit=crop', featured: true },
  { id: 'c2', title: 'Atendimento online com excelência', tutor: 'Dr. João Luz', duration: '4h 10min', price: 219, rating: 4.7, students: 812, theme: 'Atendimento online' },
  { id: 'c3', title: 'Marketing ético para psicólogos', tutor: 'Dra. Lívia Prado', duration: '3h 00min', price: 169, rating: 4.8, students: 954, theme: 'Marketing' },
  { id: 'c4', title: 'Gestão financeira para consultório', tutor: 'Dr. Ricardo Nunes', duration: '2h 45min', price: 149, rating: 4.6, students: 530, theme: 'Finanças' },
  { id: 'c5', title: 'Supervisão clínica em TCC', tutor: 'Dra. Helena Guedes', duration: '8h 15min', price: 499, rating: 4.9, students: 318, theme: 'Supervisão' },
  { id: 'c6', title: 'Psicoterapia de casais', tutor: 'Dr. Tiago Brito', duration: '5h 30min', price: 289, rating: 4.8, students: 620, theme: 'Abordagens' },
];

export const messages = [
  { id: 'm1', from: 'Elena Richardson', channel: 'WhatsApp', preview: 'Posso remarcar pra quinta às 19h?', when: '09:42', unread: true, ai: true },
  { id: 'm2', from: 'Marcos Oliveira', channel: 'WhatsApp', preview: 'Comprovante do Pix enviado ✅', when: '09:10', unread: false, ai: true },
  { id: 'm3', from: 'Carolina Braga', channel: 'WhatsApp', preview: 'Estou com muita ansiedade hoje...', when: 'Ontem', unread: true, ai: false, flagged: true },
  { id: 'm4', from: 'Fernanda Dias', channel: 'WhatsApp', preview: 'Obrigada pelo acolhimento de hoje 💜', when: 'Ontem', unread: false, ai: true },
];

export const instagramPosts = [
  { id: 'ig1', cover: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=400&fit=crop', caption: '5 sinais de que você precisa cuidar da sua saúde mental.', likes: 842, comments: 54, reach: 12800, date: '15/abr' },
  { id: 'ig2', cover: 'https://images.unsplash.com/photo-1516478379578-ea8bea43365f?w=400&h=400&fit=crop', caption: 'Técnica de respiração 4-7-8 para ansiedade.', likes: 1240, comments: 92, reach: 19200, date: '12/abr' },
  { id: 'ig3', cover: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=400&fit=crop', caption: 'Autocuidado não é luxo. É manutenção.', likes: 689, comments: 38, reach: 9400, date: '09/abr' },
  { id: 'ig4', cover: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=400&fit=crop', caption: 'TCC: como pensamentos viram comportamentos.', likes: 980, comments: 71, reach: 14600, date: '06/abr' },
  { id: 'ig5', cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop', caption: 'Reflexão de fim de semana 💜', likes: 520, comments: 19, reach: 7100, date: '03/abr' },
  { id: 'ig6', cover: 'https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=400&h=400&fit=crop', caption: 'Rotina de autocuidado em 7 passos.', likes: 1120, comments: 88, reach: 16800, date: '30/mar' },
];

export const activities = [
  { icon: 'event', title: 'Nova sessão agendada', detail: 'Elena Richardson · 22/04 19:00', when: 'há 2h' },
  { icon: 'payments', title: 'Pagamento recebido', detail: 'R$ 180,00 via Pix · Marcos Oliveira', when: 'há 3h' },
  { icon: 'star', title: 'Nova avaliação 5★', detail: '“Mudou minha vida.” — Carolina B.', when: 'ontem' },
  { icon: 'auto_awesome', title: 'IA respondeu 12 mensagens', detail: '8 agendamentos automáticos no WhatsApp', when: 'ontem' },
];

export function formatCurrency(v) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
}
