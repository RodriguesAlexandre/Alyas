// Módulo de treinos (musculação): exercícios, fichas A/B, frequência e progressão. Puro e testável.
import { iso, deIso } from './rituais-logic.ts';

export type Pessoa = 'Ale' | 'Yas';
export const PESSOAS: Pessoa[] = ['Ale', 'Yas'];
export type Ficha = 'A' | 'B';
export const NOME_FICHA: Record<Ficha, string> = { A: 'Superiores', B: 'Inferiores' };
export type Grupo = 'Peitoral' | 'Costas' | 'Ombros' | 'Bíceps' | 'Tríceps' | 'Quadríceps' | 'Posteriores' | 'Glúteos' | 'Panturrilhas' | 'Abdômen';
export const GRUPOS: Grupo[] = ['Peitoral', 'Costas', 'Ombros', 'Bíceps', 'Tríceps', 'Quadríceps', 'Posteriores', 'Glúteos', 'Panturrilhas', 'Abdômen'];

export type Exercicio = { id: string; nome: string; grupo: Grupo; sec?: Grupo[]; equip: string; dica?: string; alt?: string[]; peso?: 'corpo' | 'tempo'; exigente?: boolean };
export type ItemFicha = { ex: string; s: number; r: string };
export type Serie = { kg?: number; r?: number };
export type Sessao = { id: string; d: string; q: Pessoa; f: Ficha | 'L'; ex: { id: string; s: Serie[]; de?: string }[]; ac?: string; obs?: string; dur?: number };
export type Medida = { d: string; q: Pessoa; kg?: number; cintura?: number; quadril?: number; braco?: number; coxa?: number };
export type Treinos = {
  inicio: string; meta: number; semana: Record<string, Ficha>;
  fichas: Record<Pessoa, Record<Ficha, ItemFicha[]>>;
  sessoes: Sessao[]; medidas: Medida[];
  exCustom: Exercicio[]; academia?: string; semAparelho?: Record<string, string[]>;
  ajustes?: Partial<Record<Pessoa, Record<string, string>>>; fotos?: { id: string; d: string; q: Pessoa }[];
  metaPeso?: Partial<Record<Pessoa, number>>; lembreteHora?: number; adapt?: Partial<Record<Pessoa, number>>;
};

export const ACADEMIAS = ['Pratique Fitness Castelo', 'New Gym Castelo'];

export const EXERCICIOS: Exercicio[] = [
  // Superiores
  { id: 'supino-maquina', nome: 'Supino reto na máquina', grupo: 'Peitoral', sec: ['Tríceps', 'Ombros'], equip: 'Supino máquina', exigente: true, alt: ['supino-halteres', 'supino-barra'], dica: 'Escápulas encaixadas no banco, pés firmes. Desça até a pegada ficar na linha do peito e empurre sem travar os cotovelos.' },
  { id: 'supino-halteres', nome: 'Supino reto com halteres', grupo: 'Peitoral', sec: ['Tríceps', 'Ombros'], equip: 'Halteres e banco', exigente: true, alt: ['supino-maquina', 'supino-barra'], dica: 'Cotovelos a ~45° do tronco. Desça controlando até sentir alongar o peito.' },
  { id: 'supino-barra', nome: 'Supino reto com barra', grupo: 'Peitoral', sec: ['Tríceps', 'Ombros'], equip: 'Banco de supino', exigente: true, alt: ['supino-maquina', 'supino-halteres'], dica: 'Use alguém para dar segurança quando a carga subir. Barra desce na linha do mamilo.' },
  { id: 'supino-inclinado-halteres', nome: 'Supino inclinado com halteres', grupo: 'Peitoral', sec: ['Ombros', 'Tríceps'], equip: 'Banco inclinado', alt: ['supino-inclinado-maquina'], dica: 'Banco a 30–45°. Foco na parte de cima do peito; não arqueie demais a lombar.' },
  { id: 'supino-inclinado-maquina', nome: 'Supino inclinado na máquina', grupo: 'Peitoral', sec: ['Ombros', 'Tríceps'], equip: 'Supino inclinado máquina', alt: ['supino-inclinado-halteres'] },
  { id: 'peck-deck', nome: 'Peck deck (voador)', grupo: 'Peitoral', equip: 'Peck deck', alt: ['crossover'], dica: 'Cotovelos levemente flexionados e fixos; feche abraçando, sem bater as mãos.' },
  { id: 'crossover', nome: 'Crossover na polia', grupo: 'Peitoral', equip: 'Crossover', alt: ['peck-deck'] },
  { id: 'puxada-alta', nome: 'Puxada alta', grupo: 'Costas', sec: ['Bíceps'], equip: 'Puxada alta', exigente: true, alt: ['puxada-triangulo', 'barra-assistida'], dica: 'Peito para cima, puxe a barra até o alto do peito levando os cotovelos para baixo. Sem balançar o tronco.' },
  { id: 'puxada-triangulo', nome: 'Puxada com triângulo', grupo: 'Costas', sec: ['Bíceps'], equip: 'Puxada alta', alt: ['puxada-alta'] },
  { id: 'barra-assistida', nome: 'Barra fixa no graviton', grupo: 'Costas', sec: ['Bíceps'], equip: 'Graviton', alt: ['puxada-alta'] },
  { id: 'remada-baixa', nome: 'Remada baixa', grupo: 'Costas', sec: ['Bíceps', 'Ombros'], equip: 'Remada baixa', exigente: true, alt: ['remada-unilateral', 'remada-maquina'], dica: 'Coluna neutra, puxe o cabo até o umbigo juntando as escápulas. Volte devagar.' },
  { id: 'remada-unilateral', nome: 'Remada unilateral com halter', grupo: 'Costas', sec: ['Bíceps'], equip: 'Halter e banco', alt: ['remada-baixa'], dica: 'Apoie mão e joelho no banco; puxe o halter em direção ao quadril.' },
  { id: 'remada-maquina', nome: 'Remada na máquina', grupo: 'Costas', sec: ['Bíceps'], equip: 'Remada máquina', alt: ['remada-baixa'] },
  { id: 'desenvolvimento-maquina', nome: 'Desenvolvimento na máquina', grupo: 'Ombros', sec: ['Tríceps'], equip: 'Desenvolvimento máquina', alt: ['desenvolvimento-halteres'], dica: 'Banco ajustado com as pegadas na altura dos ombros; empurre sem arquear a lombar.' },
  { id: 'desenvolvimento-halteres', nome: 'Desenvolvimento com halteres', grupo: 'Ombros', sec: ['Tríceps'], equip: 'Halteres e banco', alt: ['desenvolvimento-maquina'] },
  { id: 'elevacao-lateral', nome: 'Elevação lateral com halteres', grupo: 'Ombros', equip: 'Halteres', alt: ['elevacao-lateral-polia'], dica: 'Suba até a altura dos ombros, cotovelos levemente dobrados, sem dar impulso. Carga leve.' },
  { id: 'elevacao-lateral-polia', nome: 'Elevação lateral na polia', grupo: 'Ombros', equip: 'Polia', alt: ['elevacao-lateral'] },
  { id: 'crucifixo-inverso', nome: 'Crucifixo inverso (posterior de ombro)', grupo: 'Ombros', sec: ['Costas'], equip: 'Peck deck ou halteres', alt: ['face-pull'], dica: 'Abra os braços para trás com cotovelos fixos; ajuda postura e equilíbrio dos ombros.' },
  { id: 'face-pull', nome: 'Face pull na polia', grupo: 'Ombros', sec: ['Costas'], equip: 'Polia com corda', alt: ['crucifixo-inverso'] },
  { id: 'rosca-direta', nome: 'Rosca direta', grupo: 'Bíceps', equip: 'Barra ou barra W', alt: ['rosca-halteres', 'rosca-polia'], dica: 'Cotovelos colados ao corpo; suba sem jogar o tronco e desça devagar.' },
  { id: 'rosca-halteres', nome: 'Rosca alternada com halteres', grupo: 'Bíceps', equip: 'Halteres', alt: ['rosca-direta', 'rosca-polia'] },
  { id: 'rosca-polia', nome: 'Rosca na polia', grupo: 'Bíceps', equip: 'Polia', alt: ['rosca-direta', 'rosca-halteres'] },
  { id: 'triceps-polia', nome: 'Tríceps na polia', grupo: 'Tríceps', equip: 'Polia', alt: ['triceps-corda', 'triceps-halter'], dica: 'Cotovelos parados ao lado do corpo; estenda tudo e volte controlando.' },
  { id: 'triceps-corda', nome: 'Tríceps na corda', grupo: 'Tríceps', equip: 'Polia com corda', alt: ['triceps-polia', 'triceps-halter'] },
  { id: 'triceps-halter', nome: 'Tríceps francês com halter', grupo: 'Tríceps', equip: 'Halter', alt: ['triceps-polia'] },
  // Inferiores
  { id: 'leg-press-45', nome: 'Leg press 45°', grupo: 'Quadríceps', sec: ['Glúteos'], equip: 'Leg press 45°', exigente: true, alt: ['leg-press-horizontal', 'hack-squat', 'agachamento-goblet'], dica: 'Lombar sempre encostada; desça até onde a lombar não descola e não trave os joelhos no alto.' },
  { id: 'leg-press-horizontal', nome: 'Leg press horizontal', grupo: 'Quadríceps', sec: ['Glúteos'], equip: 'Leg press horizontal', exigente: true, alt: ['leg-press-45', 'hack-squat'] },
  { id: 'hack-squat', nome: 'Hack squat', grupo: 'Quadríceps', sec: ['Glúteos'], equip: 'Hack', exigente: true, alt: ['leg-press-45', 'agachamento-smith'] },
  { id: 'agachamento-goblet', nome: 'Agachamento goblet', grupo: 'Quadríceps', sec: ['Glúteos'], equip: 'Halter ou kettlebell', alt: ['leg-press-45'], dica: 'Halter junto ao peito, desça entre as pernas com o tronco alto.' },
  { id: 'agachamento-smith', nome: 'Agachamento no Smith', grupo: 'Quadríceps', sec: ['Glúteos'], equip: 'Smith', exigente: true, alt: ['hack-squat', 'leg-press-45'] },
  { id: 'afundo', nome: 'Afundo / passada', grupo: 'Quadríceps', sec: ['Glúteos'], equip: 'Halteres', alt: ['agachamento-goblet'] },
  { id: 'cadeira-extensora', nome: 'Cadeira extensora', grupo: 'Quadríceps', equip: 'Cadeira extensora', alt: ['agachamento-goblet', 'afundo'], dica: 'Joelho alinhado ao eixo da máquina; segure 1 s no alto.' },
  { id: 'cadeira-flexora', nome: 'Cadeira flexora', grupo: 'Posteriores', equip: 'Cadeira flexora', alt: ['mesa-flexora'], dica: 'Quadril bem encaixado; flexione até o fim e volte devagar.' },
  { id: 'mesa-flexora', nome: 'Mesa flexora', grupo: 'Posteriores', equip: 'Mesa flexora', alt: ['cadeira-flexora'] },
  { id: 'stiff-halteres', nome: 'Stiff com halteres', grupo: 'Posteriores', sec: ['Glúteos'], equip: 'Halteres', exigente: true, alt: ['stiff-barra'], dica: 'Joelhos levemente flexionados, coluna neutra; leve o quadril para trás até sentir alongar o posterior. Sem arredondar as costas.' },
  { id: 'stiff-barra', nome: 'Stiff com barra', grupo: 'Posteriores', sec: ['Glúteos'], equip: 'Barra', exigente: true, alt: ['stiff-halteres'] },
  { id: 'elevacao-pelvica', nome: 'Elevação pélvica', grupo: 'Glúteos', sec: ['Posteriores'], equip: 'Máquina, barra ou halter', exigente: true, alt: ['elevacao-pelvica-halter'], dica: 'Costas apoiadas no banco, queixo levemente para baixo; suba contraindo o glúteo e segure 1 s.' },
  { id: 'elevacao-pelvica-halter', nome: 'Elevação pélvica com halter', grupo: 'Glúteos', sec: ['Posteriores'], equip: 'Halter e banco', alt: ['elevacao-pelvica'] },
  { id: 'cadeira-abdutora', nome: 'Cadeira abdutora', grupo: 'Glúteos', equip: 'Cadeira abdutora', alt: ['abducao-polia'], dica: 'Tronco levemente inclinado à frente foca mais o glúteo; abra controlando.' },
  { id: 'abducao-polia', nome: 'Abdução na polia ou elástico', grupo: 'Glúteos', equip: 'Polia ou elástico', alt: ['cadeira-abdutora'] },
  { id: 'cadeira-adutora', nome: 'Cadeira adutora', grupo: 'Quadríceps', equip: 'Cadeira adutora' },
  { id: 'panturrilha-maquina', nome: 'Panturrilha na máquina', grupo: 'Panturrilhas', equip: 'Máquina de panturrilha', alt: ['panturrilha-leg', 'panturrilha-em-pe'], dica: 'Amplitude completa: desça alongando e suba na ponta, pausando 1 s.' },
  { id: 'panturrilha-leg', nome: 'Panturrilha no leg press', grupo: 'Panturrilhas', equip: 'Leg press', alt: ['panturrilha-maquina'] },
  { id: 'panturrilha-em-pe', nome: 'Panturrilha em pé', grupo: 'Panturrilhas', equip: 'Degrau e halter', alt: ['panturrilha-maquina'] },
  { id: 'abdominal', nome: 'Abdominal', grupo: 'Abdômen', equip: 'Colchonete', peso: 'corpo', alt: ['abdominal-maquina', 'prancha'], dica: 'Enrole a coluna tirando as escápulas do chão; sem puxar o pescoço.' },
  { id: 'abdominal-maquina', nome: 'Abdominal na máquina', grupo: 'Abdômen', equip: 'Máquina de abdominal', alt: ['abdominal', 'prancha'] },
  { id: 'prancha', nome: 'Prancha', grupo: 'Abdômen', equip: 'Colchonete', peso: 'tempo', alt: ['abdominal'], dica: 'Corpo em linha, glúteo e abdômen contraídos. Conte o tempo em segundos.' },
];

const f = (ex: string, s: number, r = '12'): ItemFicha => ({ ex, s, r });
export const FICHAS_PADRAO: Record<Pessoa, Record<Ficha, ItemFicha[]>> = {
  Ale: {
    A: [f('supino-maquina', 3), f('puxada-alta', 3), f('supino-inclinado-halteres', 3), f('remada-baixa', 3), f('elevacao-lateral', 3), f('rosca-direta', 3), f('triceps-polia', 3)],
    B: [f('leg-press-45', 3), f('cadeira-extensora', 3), f('cadeira-flexora', 3), f('stiff-halteres', 3), f('panturrilha-maquina', 3), f('abdominal', 3)],
  },
  Yas: {
    A: [f('supino-maquina', 2), f('puxada-alta', 2), f('remada-baixa', 2), f('desenvolvimento-maquina', 2), f('elevacao-lateral', 2), f('rosca-direta', 2), f('triceps-polia', 2)],
    B: [f('leg-press-45', 3), f('elevacao-pelvica', 3), f('cadeira-extensora', 3), f('cadeira-flexora', 3), f('stiff-halteres', 2), f('cadeira-abdutora', 2, '15'), f('panturrilha-maquina', 2, '15'), f('abdominal', 2, '15')],
  },
};
export const SEMANA_PADRAO: Record<string, Ficha> = { '1': 'A', '2': 'B', '4': 'A', '5': 'B' };

/** Segunda-feira da semana de uma data (AAAA-MM-DD). */
export const segunda = (d: string) => { const x = deIso(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return iso(x); };
export const somaDias = (d: string, n: number) => { const x = deIso(d); x.setDate(x.getDate() + n); return iso(x); };

export function novoTreinos(hoje: string): Treinos {
  const dow = deIso(hoje).getDay(), inicio = dow === 0 || dow === 6 ? somaDias(segunda(hoje), 7) : segunda(hoje);
  return { adapt: { Ale: 3, Yas: 2 }, inicio, meta: 4, semana: { ...SEMANA_PADRAO }, fichas: JSON.parse(JSON.stringify(FICHAS_PADRAO)), sessoes: [], medidas: [], exCustom: [], academia: ACADEMIAS[0], semAparelho: {} };
}
/** Completa dados antigos/parciais com os padrões. */
export function lerTreinos(raw: any, hoje: string): Treinos {
  const base = novoTreinos(hoje);
  if (!raw) return base;
  return { ...base, ...raw, semana: raw.semana || base.semana, fichas: { Ale: { ...base.fichas.Ale, ...(raw.fichas?.Ale || {}) }, Yas: { ...base.fichas.Yas, ...(raw.fichas?.Yas || {}) } }, sessoes: raw.sessoes || [], medidas: raw.medidas || [], exCustom: raw.exCustom || [], semAparelho: raw.semAparelho || {} };
}

export const todosExercicios = (t: Treinos) => [...EXERCICIOS, ...(t.exCustom || [])];
export const exPorId = (t: Treinos, id: string): Exercicio => todosExercicios(t).find(e => e.id === id) || { id, nome: id, grupo: 'Abdômen', equip: '' };

/** Ficha planejada para um dia (null = descanso). */
export const fichaDoDia = (t: Treinos, d: string): Ficha | null => t.semana[String(deIso(d).getDay())] || null;

/** Fase do plano de 8 semanas a partir do início. */
export function fase(t: Treinos, hoje: string, q?: Pessoa) {
  const ad = (q && t.adapt?.[q]) || 2;
  const sem = Math.floor((deIso(hoje).getTime() - deIso(segunda(t.inicio)).getTime()) / (7 * 864e5)) + 1;
  if (sem < 1) return { sem, nome: 'Começa em breve', rir: '3–4', maxSeries: ad, texto: 'O plano começa na próxima segunda.' };
  if (sem <= 2) return { sem, nome: 'Adaptação', rir: '3–4', maxSeries: ad, texto: `Até ${ad} séries por exercício, carga leve a moderada, 3–4 repetições sobrando e nada de falha. Aprendam os ajustes dos aparelhos.` };
  if (sem <= 4) return { sem, nome: 'Aumentando o volume', rir: '2–3', maxSeries: 99, texto: 'Subam para as séries da ficha aos poucos, conforme a recuperação. Cargas sobem com calma, 2–3 repetições sobrando.' };
  if (sem <= 8) return { sem, nome: 'Progressão', rir: '1–3', maxSeries: 99, texto: 'Sobrecarga progressiva: quando completar todas as séries com boa execução, suba a carga. 1–3 repetições sobrando.' };
  return { sem, nome: 'Reavaliar', rir: '1–3', maxSeries: 99, texto: 'Passaram as 8 semanas: avaliem cargas, peso, medidas, recuperação e frequência. Só troquem exercícios se pararem de evoluir.' };
}
export const seriesAlvo = (item: ItemFicha, maxSeries: number) => Math.max(1, Math.min(item.s, maxSeries));
export const repsAlvo = (r: string) => { const n = String(r).match(/\d+/g)?.map(Number) || [12]; return Math.max(...n); };

/** Exercício efetivo: troca automática quando a academia escolhida não tem o aparelho. */
export function exEfetivo(t: Treinos, id: string): { id: string; trocado?: string } {
  const sem = (t.academia && t.semAparelho?.[t.academia]) || [];
  if (!sem.includes(id)) return { id };
  const alt = (exPorId(t, id).alt || []).find(a => !sem.includes(a));
  return alt ? { id: alt, trocado: id } : { id };
}

const sessoesDe = (t: Treinos, q: Pessoa) => t.sessoes.filter(s => s.q === q).sort((a, b) => a.d < b.d ? -1 : 1);

/** Último registro de um exercício (antes de uma data). */
export function ultimo(t: Treinos, q: Pessoa, exId: string, antesDe?: string) {
  const l = sessoesDe(t, q).filter(s => !antesDe || s.d < antesDe);
  for (let i = l.length - 1; i >= 0; i--) { const e = l[i].ex.find(x => x.id === exId && x.s.some(z => z.kg != null || z.r != null)); if (e) return { d: l[i].d, s: e.s }; }
  return null;
}

/** Dupla progressão: bateu as repetições em todas as séries com a mesma carga? */
export function sugestao(t: Treinos, q: Pessoa, item: ItemFicha, exId: string, hoje: string, maxSeries: number) {
  const u = ultimo(t, q, exId, hoje);
  if (!u) return { tipo: 'novo' as const, texto: 'Primeira vez: escolha uma carga em que sobrem 3–4 repetições.' };
  const alvo = repsAlvo(item.r), feitas = u.s.filter(s => s.r != null);
  const kg = Math.max(0, ...u.s.map(s => s.kg || 0));
  const bateu = feitas.length >= seriesAlvo(item, maxSeries) && feitas.every(s => (s.r || 0) >= alvo);
  if (exPorId(t, exId).peso === 'tempo') return { tipo: 'manter' as const, texto: 'Tente segurar alguns segundos a mais.' };
  if (maxSeries < 99) return { tipo: 'manter' as const, texto: 'Adaptação: mantenha a carga e capriche na técnica.' };
  if (bateu && kg > 0) return { tipo: 'subir' as const, texto: `Bateu ${alvo} reps em todas: pode subir a carga (a menor subida que houver).` };
  return { tipo: 'manter' as const, texto: kg ? `Mantenha ${fmtKg(kg)} até fazer ${alvo} reps em todas as séries.` : `Busque ${alvo} repetições em todas as séries.` };
}
export const fmtKg = (n?: number) => n == null ? '—' : (Number.isInteger(n) ? String(n) : n.toFixed(1).replace('.', ',')) + ' kg';

/** Exercícios que os dois fazem na mesma ficha (dá para revezar o aparelho). */
export function compartilhados(t: Treinos, ficha: Ficha) {
  const a = new Set(t.fichas.Ale[ficha].map(i => exEfetivo(t, i.ex).id));
  return new Set(t.fichas.Yas[ficha].map(i => exEfetivo(t, i.ex).id).filter(id => a.has(id)));
}

/** Dias planejados de treino num intervalo [de, ate], respeitando o início do plano. */
export function diasPlanejados(t: Treinos, de: string, ate: string) {
  let n = 0; const ini = de < t.inicio ? t.inicio : de;
  for (let d = ini; d <= ate; d = somaDias(d, 1)) if (fichaDoDia(t, d)) n++;
  return n;
}
export const treinou = (t: Treinos, q: Pessoa, d: string) => t.sessoes.some(s => s.q === q && s.d === d);
export const diasTreinados = (t: Treinos, q: Pessoa, de: string, ate: string) => new Set(t.sessoes.filter(s => s.q === q && s.d >= de && s.d <= ate).map(s => s.d)).size;

/** Frequência: semana, mês, ano, sequência de semanas batendo a meta e treinos juntos. */
export function frequencia(t: Treinos, q: Pessoa, hoje: string) {
  const seg = segunda(hoje), mes = hoje.slice(0, 7) + '-01', ano = hoje.slice(0, 4) + '-01-01';
  const pct = (feitos: number, plan: number) => plan ? Math.min(1, feitos / plan) : null;
  const semana = diasTreinados(t, q, seg, somaDias(seg, 6));
  const mesF = diasTreinados(t, q, mes, hoje), mesP = diasPlanejados(t, mes, hoje);
  const anoF = diasTreinados(t, q, ano, hoje), anoP = diasPlanejados(t, ano, hoje);
  let seq = 0, s = semana >= t.meta ? seg : somaDias(seg, -7);
  while (s >= segunda(t.inicio) && diasTreinados(t, q, s, somaDias(s, 6)) >= t.meta) { seq++; s = somaDias(s, -7); }
  return { semana, meta: t.meta, mes: mesF, mesPlan: mesP, mesPct: pct(mesF, mesP), ano: anoF, anoPlan: anoP, anoPct: pct(anoF, anoP), seq };
}
export function juntos(t: Treinos, de: string, ate: string) {
  const a = new Set(t.sessoes.filter(s => s.q === 'Ale' && s.d >= de && s.d <= ate).map(s => s.d));
  return new Set(t.sessoes.filter(s => s.q === 'Yas' && a.has(s.d)).map(s => s.d)).size;
}
/** Últimas N semanas: dias treinados por pessoa. */
export function ultimasSemanas(t: Treinos, hoje: string, n = 12) {
  const seg = segunda(hoje);
  return Array.from({ length: n }, (_, k) => { const s = somaDias(seg, -7 * (n - 1 - k)); const fim = somaDias(s, 6); return { s, Ale: diasTreinados(t, 'Ale', s, fim), Yas: diasTreinados(t, 'Yas', s, fim) }; });
}
/** Meses do ano: % de presença por pessoa. */
export function mesesDoAno(t: Treinos, hoje: string) {
  const ano = Number(hoje.slice(0, 4));
  return Array.from({ length: 12 }, (_, m) => {
    const de = `${ano}-${String(m + 1).padStart(2, '0')}-01`, fimMes = iso(new Date(ano, m + 1, 0)), ate = fimMes < hoje ? fimMes : hoje;
    const plan = de > hoje ? 0 : diasPlanejados(t, de, ate);
    return { m, plan, Ale: plan ? diasTreinados(t, 'Ale', de, ate) / plan : null, Yas: plan ? diasTreinados(t, 'Yas', de, ate) / plan : null };
  });
}

/** Séries semanais por grupo muscular (principal = 1, secundário = 0,5), a partir das fichas e da agenda. */
export function volumeSemanal(t: Treinos, q: Pessoa, maxSeries = 99) {
  const vezes: Record<Ficha, number> = { A: 0, B: 0 };
  Object.values(t.semana).forEach(fi => { vezes[fi]++; });
  const v = Object.fromEntries(GRUPOS.map(g => [g, 0])) as Record<Grupo, number>;
  (['A', 'B'] as Ficha[]).forEach(fi => t.fichas[q][fi].forEach(it => {
    const e = exPorId(t, exEfetivo(t, it.ex).id), s = seriesAlvo(it, maxSeries) * vezes[fi];
    v[e.grupo] += s; (e.sec || []).forEach(g => { v[g] += s / 2; });
  }));
  return v;
}

/** Evolução de um exercício: maior carga de cada sessão e recorde. */
export function evolucao(t: Treinos, q: Pessoa, exId: string) {
  const pts = sessoesDe(t, q).map(s => { const e = s.ex.find(x => x.id === exId); if (!e) return null; const kg = Math.max(0, ...e.s.map(z => z.kg || 0)); const r = Math.max(0, ...e.s.filter(z => (z.kg || 0) === kg).map(z => z.r || 0)); return kg || r ? { d: s.d, kg, r } : null; }).filter(Boolean) as { d: string; kg: number; r: number }[];
  const rec = pts.reduce<{ d: string; kg: number; r: number } | null>((m, p) => !m || p.kg > m.kg || (p.kg === m.kg && p.r > m.r) ? p : m, null);
  return { pts, rec };
}
/** Recordes de todos os exercícios já registrados. */
export function recordes(t: Treinos, q: Pessoa) {
  const ids = [...new Set(t.sessoes.filter(s => s.q === q).flatMap(s => s.ex.map(e => e.id)))];
  return ids.map(id => ({ id, nome: exPorId(t, id).nome, ...evolucao(t, q, id) })).filter(x => x.rec && x.rec.kg > 0).sort((a, b) => (b.rec!.d > a.rec!.d ? 1 : -1));
}

/** Marca/desmarca presença rápida (sem cargas). Não apaga sessão que já tem cargas. */
export function alternarPresenca(t: Treinos, q: Pessoa, d: string): { t: Treinos; erro?: string; marcou: boolean } {
  const s = t.sessoes.find(x => x.q === q && x.d === d);
  if (s) {
    if (s.ex.some(e => e.s.some(z => z.kg != null || z.r != null))) return { t, erro: 'Esse treino tem cargas registradas. Para apagar, abra o histórico.', marcou: true };
    return { t: { ...t, sessoes: t.sessoes.filter(x => x !== s) }, marcou: false };
  }
  const fi = fichaDoDia(t, d) || 'L';
  return { t: { ...t, sessoes: [...t.sessoes, { id: `${q}-${d}`, d, q, f: fi, ex: [], ac: t.academia }] }, marcou: true };
}
/** Grava (substitui) a sessão de um dia com as séries registradas. */
export function gravarSessao(t: Treinos, s: Sessao): Treinos {
  const limpa = { ...s, ex: s.ex.map(e => ({ ...e, s: e.s.filter(z => z.kg != null || z.r != null) })).filter(e => e.s.length) };
  return { ...t, sessoes: [...t.sessoes.filter(x => !(x.q === s.q && x.d === s.d)), limpa].sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : a.q < b.q ? -1 : 1) };
}
export const youtube = (nome: string) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent('como fazer ' + nome + ' execução correta');

export const COR_PESSOA: Record<Pessoa, string> = { Ale: '#1f3d30', Yas: '#d9714a' };
export const COR_FICHA: Record<Ficha | 'L', string> = { A: '#5b8fa8', B: '#9b7bb5', L: '#8a8f80' };
/** Degrau de carga: halteres sobem de 2 em 2 kg; máquinas e barras, 2,5 kg. */
export const passoKg = (e: Exercicio) => /halter/i.test(e.equip) && !/barra/i.test(e.equip) ? 2 : 2.5;
/** Carga para preencher a próxima série: a do próprio treino, senão a sugerida pela progressão, senão a última. */
export function cargaSugerida(t: Treinos, q: Pessoa, item: ItemFicha, exId: string, dia: string, maxSeries: number, k = 0): number | undefined {
  const u = ultimo(t, q, exId, dia); if (!u) return undefined;
  const kg = u.s[k]?.kg ?? u.s[u.s.length - 1]?.kg; if (kg == null) return undefined;
  const sug = sugestao(t, q, item, exId, dia, maxSeries);
  return sug.tipo === 'subir' ? Math.round((Math.max(0, ...u.s.map(s => s.kg || 0)) + passoKg(exPorId(t, exId))) * 10) / 10 : kg;
}
/** Resumo de um treino recém-salvo: séries, volume, duração e recordes batidos. */
export function resumoSessao(t: Treinos, s: Sessao) {
  const series = s.ex.reduce((a, e) => a + e.s.length, 0);
  const volume = s.ex.reduce((a, e) => a + e.s.reduce((x, z) => x + (z.kg || 0) * (z.r || 0), 0), 0);
  const antes = t.sessoes.filter(x => x.q === s.q && x.d < s.d);
  const recordes = s.ex.map(e => {
    const kg = Math.max(0, ...e.s.map(z => z.kg || 0)); if (!kg) return null;
    const prev = Math.max(0, ...antes.flatMap(x => x.ex.filter(y => y.id === e.id).flatMap(y => y.s.map(z => z.kg || 0))));
    return prev > 0 && kg > prev ? { id: e.id, nome: exPorId(t, e.id).nome, kg, antes: prev } : null;
  }).filter(Boolean) as { id: string; nome: string; kg: number; antes: number }[];
  const mesPassado = somaDias(s.d, -30);
  const ganhos = s.ex.map(e => { const kg = Math.max(0, ...e.s.map(z => z.kg || 0)); const velho = antes.filter(x => x.d <= mesPassado).reverse().find(x => x.ex.some(y => y.id === e.id)); const v = velho ? Math.max(0, ...velho.ex.find(y => y.id === e.id)!.s.map(z => z.kg || 0)) : 0; return kg && v && kg > v ? { nome: exPorId(t, e.id).nome, mais: Math.round((kg - v) * 10) / 10 } : null; }).filter(Boolean) as { nome: string; mais: number }[];
  return { series, volume: Math.round(volume), dur: s.dur, recordes, ganho: ganhos.sort((a, b) => b.mais - a.mais)[0] || null };
}
/** Dias de treino que passaram sem check (não conta hoje). */
export function faltas(t: Treinos, q: Pessoa, de: string, hoje: string) {
  const l: string[] = []; const ini = de < t.inicio ? t.inicio : de;
  for (let d = ini; d < hoje; d = somaDias(d, 1)) if (fichaDoDia(t, d) && !treinou(t, q, d)) l.push(d);
  return l;
}
/** Dias do ano para o calendário (quem treinou e se era dia planejado). */
export function calendarioAno(t: Treinos, ano: number, hoje: string) {
  const ini = segunda(`${ano}-01-01`), fim = `${ano}-12-31`, dias: { d: string; Ale: boolean; Yas: boolean; plan: boolean; fora: boolean }[] = [];
  for (let d = ini; d <= somaDias(segunda(fim), 6); d = somaDias(d, 1)) dias.push({ d, Ale: treinou(t, 'Ale', d), Yas: treinou(t, 'Yas', d), plan: d >= t.inicio && d <= hoje && !!fichaDoDia(t, d), fora: d.slice(0, 4) !== String(ano) || d > hoje });
  return dias;
}
/** Maior sequência de semanas batendo a meta, desde o início. */
function maiorSequencia(t: Treinos, q: Pessoa, hoje: string) {
  let melhor = 0, atual = 0;
  for (let s = segunda(t.inicio); s <= segunda(hoje); s = somaDias(s, 7)) { if (diasTreinados(t, q, s, somaDias(s, 6)) >= t.meta) { atual++; melhor = Math.max(melhor, atual); } else if (s < segunda(hoje)) atual = 0; }
  return melhor;
}
export function conquistas(t: Treinos, q: Pessoa, hoje: string) {
  const total = new Set(t.sessoes.filter(s => s.q === q).map(s => s.d)).size, seq = maiorSequencia(t, q, hoje);
  const recs = recordes(t, q).filter(r => r.pts.length > 1 && r.rec && r.rec.kg > r.pts[0].kg).length;
  const jun = juntos(t, '2000-01-01', hoje);
  return [
    { id: 'primeiro', emoji: '🌱', nome: 'Primeiro treino', ok: total >= 1 },
    { id: 'semana', emoji: '✅', nome: 'Semana completa', ok: seq >= 1 },
    { id: 'seq4', emoji: '🔥', nome: '4 semanas seguidas', ok: seq >= 4 },
    { id: 'seq8', emoji: '🏅', nome: '8 semanas: plano completo', ok: seq >= 8 },
    { id: 't25', emoji: '💪', nome: '25 treinos', ok: total >= 25 },
    { id: 't50', emoji: '🥈', nome: '50 treinos', ok: total >= 50 },
    { id: 't100', emoji: '🥇', nome: '100 treinos', ok: total >= 100 },
    { id: 'rec', emoji: '🏆', nome: 'Primeiro recorde', ok: recs >= 1 },
    { id: 'rec10', emoji: '📈', nome: '10 exercícios evoluídos', ok: recs >= 10 },
    { id: 'juntos', emoji: '👫', nome: '10 treinos juntos', ok: jun >= 10 },
  ];
}
/** Últimas sessões de um exercício (mais recente primeiro). */
export const historicoEx = (t: Treinos, q: Pessoa, exId: string, n = 5) => sessoesDe(t, q).filter(s => s.ex.some(e => e.id === exId)).reverse().slice(0, n).map(s => ({ d: s.d, s: s.ex.find(e => e.id === exId)!.s }));

/** Sugestões do plano que podem ser aplicadas com um toque. */
export const SUGESTOES = [
  { id: 'stiff', titulo: 'Stiff logo depois do leg press', texto: 'É o exercício mais técnico do treino B e pesa na lombar: melhor fazer com o corpo descansado.' },
  { id: 'posterior', titulo: 'Crucifixo inverso 2×15 no treino A', texto: 'As fichas não têm nada direto para o posterior de ombro, que ajuda a postura e o equilíbrio.' },
  { id: 'supinoYas', titulo: 'Supino da Yas com 3 séries', texto: 'O peito dela fica com cerca de 4 séries por semana, bem abaixo dos outros músculos.' },
  { id: 'bYas', titulo: 'Abdutora e abdominal da Yas no treino A', texto: 'O treino B dela tem 8 exercícios e 20 séries: pode passar de 60 min com a academia cheia.' },
] as const;
export type SugestaoId = typeof SUGESTOES[number]['id'];
export function sugestaoAplicada(t: Treinos, id: SugestaoId) {
  if (id === 'stiff') return PESSOAS.every(q => { const l = t.fichas[q].B.map(i => i.ex), a = l.indexOf('leg-press-45'), b = l.indexOf('stiff-halteres'); return a < 0 || b < 0 || b === a + 1; });
  if (id === 'posterior') return PESSOAS.every(q => t.fichas[q].A.some(i => i.ex === 'crucifixo-inverso' || i.ex === 'face-pull'));
  if (id === 'supinoYas') return (t.fichas.Yas.A.find(i => i.ex === 'supino-maquina')?.s || 3) >= 3;
  return !t.fichas.Yas.B.some(i => i.ex === 'cadeira-abdutora' || i.ex === 'abdominal');
}
export function aplicarSugestao(t: Treinos, id: SugestaoId): Treinos {
  const fichas = JSON.parse(JSON.stringify(t.fichas)) as Treinos['fichas'];
  if (id === 'stiff') PESSOAS.forEach(q => { const l = fichas[q].B, b = l.findIndex(i => i.ex === 'stiff-halteres'); if (b < 0) return; const [x] = l.splice(b, 1); const a = l.findIndex(i => i.ex === 'leg-press-45'); l.splice(a + 1, 0, x); });
  if (id === 'posterior') PESSOAS.forEach(q => { const l = fichas[q].A; if (l.some(i => i.ex === 'crucifixo-inverso' || i.ex === 'face-pull')) return; const k = l.findIndex(i => i.ex === 'elevacao-lateral'); l.splice(k < 0 ? l.length : k + 1, 0, { ex: 'crucifixo-inverso', s: 2, r: '15' }); });
  if (id === 'supinoYas') fichas.Yas.A = fichas.Yas.A.map(i => i.ex === 'supino-maquina' ? { ...i, s: 3 } : i);
  if (id === 'bYas') { const mover = fichas.Yas.B.filter(i => i.ex === 'cadeira-abdutora' || i.ex === 'abdominal'); fichas.Yas.B = fichas.Yas.B.filter(i => !mover.includes(i)); fichas.Yas.A = [...fichas.Yas.A, ...mover.filter(m => !fichas.Yas.A.some(i => i.ex === m.ex))]; }
  return { ...t, fichas };
}
/** Proteína planejada no cardápio para um dia (g por pessoa). */
export function proteinaDoDia(data: any, d: string, pessoa: Pessoa, receitas: { id: string; p: number }[]) {
  const idx = (deIso(d).getDay() + 6) % 7, perfil = (data.profiles || []).find((p: any) => p.name === pessoa), porc = Number(perfil?.portions || 1);
  let g = 0, n = 0;
  Object.entries(data.plan || {}).forEach(([k, v]: [string, any]) => { if (!k.startsWith(idx + '-')) return; const r = receitas.find(x => x.id === v?.recipe); if (r && r.p) { g += r.p * porc; n++; } });
  return n ? { g: Math.round(g), refeicoes: n } : null;
}
/** Precisa pesar? (última pesagem há mais de 14 dias ou nunca) */
export function precisaPesar(t: Treinos, q: Pessoa, hoje: string) {
  const ult = t.medidas.filter(m => m.q === q && m.kg != null).map(m => m.d).sort().pop();
  return !ult || somaDias(ult, 14) <= hoje;
}
