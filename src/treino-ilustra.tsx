// Pictogramas simples dos exercícios: boneco de traço + aparelho, no estilo dos ícones do app.
type Mov = 'supino' | 'inclinado' | 'puxada' | 'remada' | 'desenvolvimento' | 'lateral' | 'rosca' | 'triceps' | 'voador' | 'posterior'
  | 'legpress' | 'extensora' | 'flexora' | 'stiff' | 'pelvica' | 'abdutora' | 'panturrilha' | 'abdominal' | 'prancha' | 'agachamento' | 'afundo';

const MAPA: [RegExp, Mov][] = [
  [/inclinado/, 'inclinado'], [/supino/, 'supino'], [/peck|crossover/, 'voador'], [/crucifixo-inverso|face-pull/, 'posterior'],
  [/puxada|barra-assistida/, 'puxada'], [/remada/, 'remada'], [/desenvolvimento/, 'desenvolvimento'], [/elevacao-lateral/, 'lateral'],
  [/rosca/, 'rosca'], [/triceps/, 'triceps'], [/leg-press|hack/, 'legpress'], [/extensora/, 'extensora'], [/flexora/, 'flexora'],
  [/stiff/, 'stiff'], [/pelvica/, 'pelvica'], [/abdutora|abducao|adutora/, 'abdutora'], [/panturrilha/, 'panturrilha'],
  [/abdominal/, 'abdominal'], [/prancha/, 'prancha'], [/agachamento/, 'agachamento'], [/afundo/, 'afundo'],
];
export const movimento = (id: string, grupo = ''): Mov => (MAPA.find(([r]) => r.test(id)) || [, ({ Peitoral: 'supino', Costas: 'remada', Ombros: 'lateral', Bíceps: 'rosca', Tríceps: 'triceps', Quadríceps: 'agachamento', Posteriores: 'flexora', Glúteos: 'pelvica', Panturrilhas: 'panturrilha', Abdômen: 'abdominal' } as Record<string, Mov>)[grupo] || 'agachamento'])[1] as Mov;

// Cada desenho: [aparelho (traço claro), corpo (traço forte), cabeça [cx,cy]]
const D: Record<Mov, [string, string, [number, number]]> = {
  supino: ['M8 44h40M14 44v10M42 44v10M18 22h24', 'M14 40h26M40 40l5-8M22 40v-8l-4-10M34 40v-8l4-10M20 22h20', [10, 39]],
  inclinado: ['M12 52l30-22M16 47v8M40 32v22', 'M18 46l20-15M38 31l4 9M26 40l-2-12M34 34l2-12M22 28h16', [41, 26]],
  puxada: ['M10 10h44M32 10v6M14 54h18M22 54V40', 'M24 40h10l4 14M24 40v-16M24 26l-8-12M24 26l10-12M16 14h20', [24, 20]],
  remada: ['M6 54h40M10 40h6M50 18v36M50 34H30', 'M22 52V36M22 38l6 14M22 30l8 4h10M22 30l10-2', [22, 26]],
  desenvolvimento: ['M14 54h22M20 54V38M8 14h8M40 14h8', 'M26 38h8l4 16M26 38V24M26 26l-12-4v-8M26 26l14-4v-8', [26, 19]],
  lateral: ['M10 22h6M48 22h6', 'M32 30v14M32 44l-5 12M32 44l5 12M32 32l-18-8M32 32l18-8', [32, 24]],
  rosca: ['M40 22h8', 'M30 30v14M30 44l-4 12M30 44l4 12M30 32l2 10l10-6l2-12M30 32l-4 14', [30, 24]],
  triceps: ['M48 6v18M40 26h10', 'M30 30v14M30 44l-4 12M30 44l4 12M30 32l8 6l6 10M30 32l6 8l8 8', [30, 24]],
  voador: ['M14 54h20M22 54V40M8 22h6M46 22h6', 'M24 40h8l2 14M24 40V26M24 30l-14-6M24 30l26-6', [24, 21]],
  posterior: ['M8 22h6M34 14h6', 'M36 38l-2 18M36 38l4 18M36 38L22 30M22 30l-12-8M22 30l14-14', [17, 29]],
  legpress: ['M8 52l14-6M44 10l14 10', 'M16 48l10-4M26 44l6-14l18-10M26 44l10 2l12-20', [13, 41]],
  extensora: ['M10 54h22M18 54V40M30 38v16', 'M20 38h12l14-4M20 38V24M20 30l8 6', [20, 19]],
  flexora: ['M6 42h40M12 42v12M40 42v12', 'M14 38h26M40 38l8-12M22 38l-4-6', [9, 36]],
  stiff: ['M18 52h8', 'M38 32l-3 12l-1 12M38 32l3 12l1 12M38 32L22 38M22 38v12', [17, 37]],
  pelvica: ['M4 38h16M10 38v16M24 30h22', 'M16 34l16-4l10 4l4 18M32 30l-2 0', [11, 33]],
  abdutora: ['M14 54h36M24 54V40M40 54V40', 'M32 40V24M32 40l-14 6v10M32 40l14 6v10M32 30l-8 8M32 30l8 8', [32, 18]],
  panturrilha: ['M18 56h28M22 50h20', 'M32 26v16M32 42l-2 8l-3 0M32 42l2 8l3 0M32 28l-8 10M32 28l8 10', [32, 19]],
  abdominal: ['M6 52h52', 'M30 50l-14 0M30 50l8-8l8 8M30 50l-12-10M18 40l-6 2', [16, 34]],
  prancha: ['M6 52h52', 'M14 44l32 2M46 46l8 6M14 44l-2 8M14 44l4 8', [10, 40]],
  agachamento: ['M28 22h8', 'M32 30v8M32 38l-10 4l4 12M32 38l10 4l-4 12M32 30l-4 0l4-6l4 6', [32, 16]],
  afundo: ['M16 30h4M44 30h4', 'M32 24v16M32 40l-12 2l0 14M32 40l10 10l8 6M32 28l-12 4M32 28l12 4', [32, 17]],
};

export default function Ilustra({ id, grupo, cor = 'currentColor', tam = 56 }: { id: string; grupo?: string; cor?: string; tam?: number }) {
  const [ap, corpo, [cx, cy]] = D[movimento(id, grupo)];
  return <svg className="tr-ilustra" width={tam} height={tam} viewBox="0 0 64 64" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="1" width="62" height="62" rx="14" fill="#f2f4ec" />
    <path d={ap} stroke="#b9c1ad" strokeWidth="3" />
    <path d={corpo} stroke={cor} strokeWidth="3.4" />
    <circle cx={cx} cy={cy} r="4.6" fill={cor} />
  </svg>;
}
