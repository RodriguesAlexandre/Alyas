import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Dumbbell, Flame, Plus, ArrowUp, ArrowDown, Trash2, TrendingUp, Users, RotateCcw, CalendarDays, ClipboardList, BookOpen, Scale, Camera, X, Sparkles } from 'lucide-react';
import {
  PESSOAS, NOME_FICHA, GRUPOS, ACADEMIAS, FICHAS_PADRAO, COR_FICHA, COR_PESSOA, SUGESTOES, lerTreinos, todosExercicios, exPorId, fichaDoDia, fase, exEfetivo, fmtKg,
  frequencia, juntos, ultimasSemanas, mesesDoAno, volumeSemanal, evolucao, recordes, alternarPresenca, segunda, somaDias, faltas, calendarioAno, conquistas,
  aplicarSugestao, sugestaoAplicada, precisaPesar, type Pessoa, type Ficha, type Treinos, type Grupo, type ItemFicha, type Medida,
} from './treinos-logic';
import { iso, deIso } from './rituais-logic';
import { quem } from './quem';
import { enviarFoto, carregarFoto, apagarFoto } from './fotos';
const TreinoSessao = lazy(() => import('./treino-sessao'));
const COR = COR_PESSOA;

type Props = { data: any; save: (d: any, m?: string) => Promise<any>; busy: boolean; ready: boolean };
type Vista = 'semana' | 'treinar' | 'evolucao' | 'fichas' | 'plano';
const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const num = (v: string) => { const n = Number(String(v).replace(',', '.')); return v.trim() === '' || !Number.isFinite(n) ? undefined : n; };
const pct = (x: number | null) => x == null ? '—' : Math.round(x * 100) + '%';
const dm = (d: string) => deIso(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
const lerLS = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const gravarLS = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* */ } };

export default function Treinos({ data, save, busy, ready }: Props) {
  const [hoje, setHoje] = useState(iso(new Date()));
  useEffect(() => { const i = setInterval(() => setHoje(iso(new Date())), 60000); return () => clearInterval(i); }, []);
  const t = useMemo(() => lerTreinos(data.treinos, hoje), [data.treinos, hoje]);
  const eu = (quem() as Pessoa | null) || 'Ale';
  const fHoje = fichaDoDia(t, hoje);
  // Abre direto no treino em dia de treino (enquanto ninguém concluiu); senão, na semana.
  const [vista, setVista] = useState<Vista>(() => fHoje && !t.sessoes.some(s => s.d === hoje && s.ex.length) ? 'treinar' : 'semana');
  const [pessoa, setPessoa] = useState<Pessoa>(eu);
  const [dia, setDia] = useState(hoje);
  const [aviso, setAviso] = useState('');
  const gravar = (n: Treinos, msg: string) => save({ ...data, treinos: n }, msg);
  const fz = fase(t, hoje);
  // Aviso quando muda a fase do plano
  const [faseVista, setFaseVista] = useState(() => lerLS('aleyas-treino-fase') || '');
  const chaveFase = t.inicio + ':' + fz.nome;
  const novaFase = fz.sem >= 3 && faseVista !== chaveFase;

  const presenca = async (q: Pessoa, d: string) => {
    const r = alternarPresenca(t, q, d);
    if (r.erro) { setAviso(r.erro); return; }
    setAviso('');
    await gravar(r.t, r.marcou ? `${q} treinou ${d === hoje ? 'hoje' : 'em ' + deIso(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'numeric' })} ✓` : 'Treino desmarcado');
  };
  const abrirTreino = (q: Pessoa, d: string) => { setPessoa(q); setDia(d); setVista('treinar'); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return <>
    <section className="card tr-topo">
      <div className="section-title"><div>
        <span className="eyebrow">TREINOS · {fz.sem >= 1 ? `SEMANA ${fz.sem} · ${fz.nome.toUpperCase()}` : fz.nome.toUpperCase()}</span>
        <h2>{fHoje ? <>Hoje: <span className="tr-ficha-tag" style={{ background: COR_FICHA[fHoje] }}>{fHoje}</span> {NOME_FICHA[fHoje]}</> : 'Hoje é folga'}</h2>
      </div>
        {vista !== 'treinar' && <button className="primary" disabled={!ready} onClick={() => abrirTreino(pessoa, hoje)}><Dumbbell size={18} /> {fHoje ? 'Começar treino' : 'Treino extra'}</button>}</div>
      {novaFase && <div className="tr-nova-fase"><Sparkles size={18} /><div><b>Nova fase: {fz.nome}</b><p>{fz.texto}</p></div><button className="secondary" onClick={() => { gravarLS('aleyas-treino-fase', chaveFase); setFaseVista(chaveFase); }}>Entendi</button></div>}
      {aviso && <p className="tr-aviso" role="status">{aviso}</p>}
    </section>
    <nav className="tr-nav" role="tablist" aria-label="Seções de treino">
      {([['semana', 'Semana', CalendarDays], ['treinar', 'Treinar', Dumbbell], ['evolucao', 'Evolução', TrendingUp], ['fichas', 'Fichas', ClipboardList], ['plano', 'Plano', BookOpen]] as [Vista, string, typeof Dumbbell][]).map(([k, n, Ic]) =>
        <button key={k} role="tab" aria-selected={vista === k} className={vista === k ? 'ativo' : ''} onClick={() => { setVista(k); if (k === 'treinar') setDia(hoje); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><Ic size={18} /><span>{n}</span></button>)}
    </nav>
    {vista === 'semana' && <Semana t={t} hoje={hoje} eu={eu} busy={busy || !ready} onPresenca={presenca} onAbrir={abrirTreino} onPesar={() => { setPessoa(eu); setVista('evolucao'); }} />}
    {vista === 'treinar' && <Suspense fallback={<div className="card"><span className="spin-dot" /> Carregando…</div>}><TreinoSessao key={dia} t={t} hoje={hoje} dia={dia} setDia={setDia} pessoa={pessoa} busy={busy || !ready} gravar={gravar} /></Suspense>}
    {vista === 'evolucao' && <Evolucao t={t} hoje={hoje} pessoa={pessoa} setPessoa={setPessoa} busy={busy || !ready} gravar={gravar} />}
    {vista === 'fichas' && <Fichas t={t} pessoa={pessoa} setPessoa={setPessoa} busy={busy || !ready} gravar={gravar} />}
    {vista === 'plano' && <Plano t={t} hoje={hoje} busy={busy || !ready} gravar={gravar} />}
  </>;
}

function QuemToggle({ pessoa, setPessoa }: { pessoa: Pessoa; setPessoa: (p: Pessoa) => void }) {
  return <div className="chips tr-quem" role="group" aria-label="De quem">{PESSOAS.map(p => <button key={p} className={pessoa === p ? 'selected' : ''} style={pessoa === p ? { background: COR[p], borderColor: COR[p] } : undefined} aria-pressed={pessoa === p} onClick={() => setPessoa(p)}>{p}</button>)}</div>;
}

/* ---------------- Semana e frequência ---------------- */
function Semana({ t, hoje, eu, busy, onPresenca, onAbrir, onPesar }: { t: Treinos; hoje: string; eu: Pessoa; busy: boolean; onPresenca: (q: Pessoa, d: string) => void; onAbrir: (q: Pessoa, d: string) => void; onPesar: () => void }) {
  const [seg, setSeg] = useState(segunda(hoje));
  const dias = Array.from({ length: 7 }, (_, k) => somaDias(seg, k));
  const fr = { Ale: frequencia(t, 'Ale', hoje), Yas: frequencia(t, 'Yas', hoje) };
  const sem = ultimasSemanas(t, hoje, 12).filter(s => s.s >= segunda(t.inicio));
  const anoM = mesesDoAno(t, hoje).filter(m => m.m >= (hoje.slice(0, 4) > t.inicio.slice(0, 4) ? 0 : Number(t.inicio.slice(5, 7)) - 1));
  const juntosMes = juntos(t, hoje.slice(0, 7) + '-01', hoje);
  const fimSeg = somaDias(seg, 6);
  const faltasSemana = PESSOAS.map(q => ({ q, l: faltas(t, q, segunda(hoje), hoje) })).filter(x => x.l.length);
  const fHoje = fichaDoDia(t, hoje), podeRepor = !fHoje && faltasSemana.length > 0 && hoje <= somaDias(segunda(hoje), 6);
  const fRepor = faltasSemana[0] ? (fichaDoDia(t, faltasSemana[0].l[faltasSemana[0].l.length - 1]) || 'A') : 'A';
  return <>
    {precisaPesar(t, eu, hoje) && t.sessoes.some(s => s.q === eu) && <div className="tr-lembrete"><Scale size={18} /><span><b>Hora de se pesar.</b> {t.medidas.some(m => m.q === eu && m.kg != null) ? 'A última pesagem foi há mais de 2 semanas.' : 'Registre o peso para acompanhar a evolução.'}</span><button className="secondary" onClick={onPesar}>Registrar</button></div>}
    <section className="card">
      <div className="tr-semana-nav">
        <button className="icon-btn" aria-label="Semana anterior" onClick={() => setSeg(somaDias(seg, -7))}>‹</button>
        <b>{seg === segunda(hoje) ? 'Esta semana' : `${dm(seg)} – ${dm(fimSeg)}`}</b>
        <button className="icon-btn" aria-label="Próxima semana" disabled={seg >= segunda(hoje)} onClick={() => setSeg(somaDias(seg, 7))}>›</button>
      </div>
      <div className="tr-semana">
        {dias.map(d => { const fi = fichaDoDia(t, d), futuro = d > hoje; return <div key={d} className={'tr-dia' + (d === hoje ? ' hoje' : '') + (fi ? '' : ' folga')}>
          <small>{DIAS[deIso(d).getDay()]}</small><b>{deIso(d).getDate()}</b>
          <span className="tr-ficha" style={fi ? { background: COR_FICHA[fi] + '22', color: COR_FICHA[fi] } : undefined}>{fi ? fi + ' · ' + (fi === 'A' ? 'Sup' : 'Inf') : 'folga'}</span>
          {PESSOAS.map(q => { const s = t.sessoes.find(x => x.q === q && x.d === d), feito = !!s, comCarga = !!s?.ex.length, falta = !feito && !!fi && d < hoje && d >= t.inicio;
            return <button key={q} className={'tr-check' + (feito ? ' feito' : '') + (falta ? ' falta' : '')} style={feito ? { background: COR[q], borderColor: COR[q] } : undefined} disabled={busy || futuro || d < t.inicio}
              aria-pressed={feito} aria-label={`${q} ${feito ? 'treinou' : falta ? 'faltou' : 'não marcou'} em ${deIso(d).toLocaleDateString('pt-BR')}`} title={comCarga ? 'Com cargas registradas: toque para ver' : falta ? 'Faltou: toque se foi' : ''}
              onClick={() => comCarga ? onAbrir(q, d) : onPresenca(q, d)}>{feito ? <Check size={13} /> : q[0]}</button>; })}
        </div>; })}
      </div>
      {faltasSemana.length > 0 && <p className="tr-faltas">{faltasSemana.map(x => `${x.q} faltou ${x.l.map(d => DIAS[deIso(d).getDay()].toLowerCase()).join(' e ')}`).join(' · ')}.{podeRepor ? '' : ' Dá para repor no sábado.'}</p>}
      {podeRepor && <button className="secondary tr-repor" disabled={busy} onClick={() => onAbrir(faltasSemana[0].q, hoje)}><RotateCcw size={15} /> Repor hoje o treino {fRepor}</button>}
      <p className="muted tr-legenda">Toque no <b>A</b> ou no <b>Y</b> para marcar que foi. Bolinha tracejada = faltou.</p>
    </section>
    <section className="card">
      <span className="eyebrow">FREQUÊNCIA</span>
      <div className="tr-kpis">{PESSOAS.map(q => { const f = fr[q]; return <div key={q} className="tr-kpi" style={{ borderTopColor: COR[q] }}>
        <h3>{q}</h3>
        <div className="tr-kpi-semana"><b>{f.semana}</b><span>/{f.meta} na semana</span></div>
        <div className="tr-barra"><i style={{ width: Math.min(100, f.semana / f.meta * 100) + '%', background: COR[q] }} /></div>
        <dl><div><dt>Mês</dt><dd>{pct(f.mesPct)}<small>{f.mes} de {f.mesPlan}</small></dd></div><div><dt>Ano</dt><dd>{pct(f.anoPct)}<small>{f.ano} treinos</small></dd></div></dl>
        <p className="tr-seq">{f.seq ? <><Flame size={14} /> {f.seq} semana{f.seq > 1 ? 's' : ''} seguida{f.seq > 1 ? 's' : ''} batendo a meta</> : 'Bata a meta da semana para começar uma sequência'}</p>
      </div>; })}</div>
      <p className="tr-juntos"><Users size={15} /> {juntosMes ? `${juntosMes} treino${juntosMes > 1 ? 's' : ''} juntos este mês` : 'Nenhum treino juntos este mês ainda'}</p>
      <h3 className="rit-h3">Por semana</h3>
      {!sem.length ? <p className="muted">O gráfico começa na semana de {deIso(t.inicio).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}, início do plano.</p> : <><div className="tr-grafico" role="img" aria-label="Treinos por semana">
        {sem.map(s => <div key={s.s} className="tr-col" title={`Semana de ${deIso(s.s).toLocaleDateString('pt-BR')}: Ale ${s.Ale}, Yas ${s.Yas}`}>
          <div className="tr-barras">{PESSOAS.map(q => <i key={q} style={{ height: Math.max(2, Math.min(100, s[q] / Math.max(t.meta, 1) * 100)) + '%', background: COR[q] }} />)}</div>
          <small>{deIso(s.s).getDate()}/{deIso(s.s).getMonth() + 1}</small></div>)}
      </div>
      <div className="tr-leg">{PESSOAS.map(q => <span key={q}><i style={{ background: COR[q] }} />{q}</span>)}<span className="muted">altura cheia = meta de {t.meta} treinos</span></div></>}
      <h3 className="rit-h3">Presença por mês em {hoje.slice(0, 4)}</h3>
      <div className="tr-meses">{anoM.map(m => <div key={m.m} className={m.plan ? '' : 'vazio'}><small>{MESES[m.m]}</small>
        {PESSOAS.map(q => <span key={q} className="tr-mes-bar"><i style={{ width: (m[q] || 0) * 100 + '%', background: COR[q] }} /></span>)}
        <b>{m.plan ? PESSOAS.map(q => pct(m[q])).join(' · ') : ''}</b></div>)}</div>
    </section>
    <CalendarioAno t={t} hoje={hoje} />
    <Conquistas t={t} hoje={hoje} />
  </>;
}

function CalendarioAno({ t, hoje }: { t: Treinos; hoje: string }) {
  const [ano, setAno] = useState(Number(hoje.slice(0, 4)));
  const dias = useMemo(() => calendarioAno(t, ano, hoje), [t, ano, hoje]);
  const semanas: typeof dias[] = []; for (let k = 0; k < dias.length; k += 7) semanas.push(dias.slice(k, k + 7));
  const cor = (x: typeof dias[number]) => x.fora ? 'transparent' : x.Ale && x.Yas ? `linear-gradient(135deg, ${COR.Ale} 50%, ${COR.Yas} 50%)` : x.Ale ? COR.Ale : x.Yas ? COR.Yas : x.plan ? '#f4d9cc' : '#eef0e8';
  const total = new Set(t.sessoes.filter(s => s.d.startsWith(String(ano))).map(s => s.d)).size;
  const rolo = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = rolo.current; if (el) el.scrollLeft = el.scrollWidth; }, [ano]);
  return <section className="card">
    <div className="tr-semana-nav"><button className="icon-btn" aria-label="Ano anterior" onClick={() => setAno(ano - 1)}>‹</button><b>{ano} · {total} dia{total === 1 ? '' : 's'} de treino</b><button className="icon-btn" aria-label="Próximo ano" disabled={ano >= Number(hoje.slice(0, 4))} onClick={() => setAno(ano + 1)}>›</button></div>
    <div ref={rolo} className="tr-heat" role="img" aria-label={`Calendário de treinos de ${ano}`}>{semanas.map((s, k) => <div key={k}>{s.map(x => <i key={x.d} title={`${deIso(x.d).toLocaleDateString('pt-BR')}${x.Ale ? ' · Ale' : ''}${x.Yas ? ' · Yas' : ''}${!x.Ale && !x.Yas && x.plan ? ' · faltou' : ''}`} style={{ background: cor(x) }} />)}</div>)}</div>
    <div className="tr-leg"><span><i style={{ background: COR.Ale }} />Ale</span><span><i style={{ background: COR.Yas }} />Yas</span><span><i style={{ background: `linear-gradient(135deg, ${COR.Ale} 50%, ${COR.Yas} 50%)` }} />os dois</span><span><i style={{ background: '#f4d9cc' }} />faltou</span></div>
  </section>;
}

function Conquistas({ t, hoje }: { t: Treinos; hoje: string }) {
  const c = { Ale: conquistas(t, 'Ale', hoje), Yas: conquistas(t, 'Yas', hoje) };
  return <section className="card"><span className="eyebrow">CONQUISTAS</span>
    {PESSOAS.map(q => <div key={q} className="tr-conq"><b style={{ color: COR[q] }}>{q}</b><div>{c[q].map(x => <span key={x.id} className={x.ok ? 'ok' : ''} title={x.nome + (x.ok ? ' ✓' : ' (ainda não)')}><em aria-hidden>{x.emoji}</em>{x.nome}</span>)}</div></div>)}
  </section>;
}

/* ---------------- Evolução ---------------- */
function Linha({ pts, cor, unidade = 'kg', meta }: { pts: { d: string; v: number }[]; cor: string; unidade?: string; meta?: number }) {
  if (pts.length < 2 && meta == null) return <p className="muted">{pts.length ? `Um registro: ${String(pts[0].v).replace('.', ',')} ${unidade}. Com mais registros aparece o gráfico.` : 'Sem registros ainda.'}</p>;
  if (!pts.length) return null;
  const W = 320, H = 130, vals = pts.map(p => p.v).concat(meta != null ? [meta] : []), min = Math.min(...vals), max = Math.max(...vals), rg = max - min || 1;
  const y = (v: number) => H - 18 - (v - min) / rg * (H - 40);
  const xy = pts.map((p, k) => [10 + (pts.length > 1 ? k * (W - 20) / (pts.length - 1) : (W - 20) / 2), y(p.v)]);
  return <svg className="tr-linha" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`De ${String(pts[0].v).replace('.', ',')} para ${String(pts[pts.length - 1].v).replace('.', ',')} ${unidade}${meta != null ? `, meta ${String(meta).replace('.', ',')}` : ''}`}>
    {meta != null && <><line x1="10" x2={W - 10} y1={y(meta)} y2={y(meta)} stroke="#d9714a" strokeDasharray="5 4" strokeWidth="1.5" /><text x={W - 10} y={y(meta) - 5} fontSize="10" textAnchor="end" fill="#d9714a">meta {String(meta).replace('.', ',')}</text></>}
    {pts.length > 1 && <polyline fill="none" stroke={cor} strokeWidth="2.5" strokeLinejoin="round" points={xy.map(p => p.join(',')).join(' ')} />}
    {xy.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r="3.5" fill={cor}><title>{deIso(pts[k].d).toLocaleDateString('pt-BR')}: {String(pts[k].v).replace('.', ',')} {unidade}</title></circle>)}
    <text x="10" y={H - 2} fontSize="10" fill="currentColor" opacity=".6">{dm(pts[0].d)}</text>
    {pts.length > 1 && <text x={W - 10} y={H - 2} fontSize="10" textAnchor="end" fill="currentColor" opacity=".6">{dm(pts[pts.length - 1].d)}</text>}
    <text x={xy[xy.length - 1][0]} y={xy[xy.length - 1][1] - 8} fontSize="11" fontWeight="700" textAnchor="end" fill={cor}>{String(pts[pts.length - 1].v).replace('.', ',')}</text>
  </svg>;
}
const CAMPOS_MED: [keyof Medida, string, string][] = [['kg', 'Peso', 'kg'], ['cintura', 'Cintura', 'cm'], ['quadril', 'Quadril', 'cm'], ['braco', 'Braço', 'cm'], ['coxa', 'Coxa', 'cm']];
function Evolucao({ t, hoje, pessoa, setPessoa, busy, gravar }: { t: Treinos; hoje: string; pessoa: Pessoa; setPessoa: (p: Pessoa) => void; busy: boolean; gravar: (t: Treinos, m: string) => Promise<any> }) {
  const recs = recordes(t, pessoa);
  const usados = [...new Set(t.sessoes.filter(s => s.q === pessoa).flatMap(s => s.ex.map(e => e.id)))];
  const [exSel, setExSel] = useState('');
  const sel = usados.includes(exSel) ? exSel : usados[0];
  const meds = t.medidas.filter(m => m.q === pessoa).sort((a, b) => a.d < b.d ? -1 : 1);
  const [form, setForm] = useState<Record<string, string>>({});
  const vol = { Ale: volumeSemanal(t, 'Ale'), Yas: volumeSemanal(t, 'Yas') };
  const meta = t.metaPeso?.[pessoa];
  const salvarMed = () => {
    const m: any = { d: hoje, q: pessoa }; CAMPOS_MED.forEach(([k]) => { const v = num(form[k as string] || ''); if (v != null) m[k] = v; });
    if (Object.keys(m).length <= 2) return;
    gravar({ ...t, medidas: [...t.medidas.filter(x => !(x.q === pessoa && x.d === hoje)), m] }, `Medidas de ${pessoa} registradas`).then(() => setForm({}));
  };
  return <>
    <section className="card">
      <div className="section-title"><div><span className="eyebrow">EVOLUÇÃO DAS CARGAS</span><h2>{pessoa}</h2></div><QuemToggle pessoa={pessoa} setPessoa={setPessoa} /></div>
      {!usados.length ? <p className="muted">Registre as cargas na aba Treinar e a evolução de cada exercício aparece aqui.</p> : <>
        <label className="tr-sel">Exercício <select value={sel} onChange={e => setExSel(e.target.value)}>{usados.map(id => <option key={id} value={id}>{exPorId(t, id).nome}</option>)}</select></label>
        {(() => { const e = evolucao(t, pessoa, sel); return <>
          <Linha pts={e.pts.map(p => ({ d: p.d, v: p.kg || p.r }))} cor={COR[pessoa]} unidade={e.pts.some(p => p.kg) ? 'kg' : 'reps'} />
          {e.rec && e.rec.kg > 0 && <p className="tr-rec">🏆 Recorde: <b>{fmtKg(e.rec.kg)} × {e.rec.r}</b> em {deIso(e.rec.d).toLocaleDateString('pt-BR')}</p>}</>; })()}
        {recs.length > 0 && <><h3 className="rit-h3">Recordes pessoais</h3><ul className="tr-recs">{recs.map(x => <li key={x.id}><span>{x.nome}</span><b>{fmtKg(x.rec!.kg)} × {x.rec!.r}</b><small>{dm(x.rec!.d)}</small></li>)}</ul></>}
      </>}
    </section>
    <section className="card">
      <span className="eyebrow">PESO E MEDIDAS · {pessoa.toUpperCase()}</span>
      {(() => { const pk = meds.filter(m => m.kg != null).map(m => ({ d: m.d, v: m.kg! })); return pk.length ? <Linha pts={pk} cor={COR[pessoa]} meta={meta} /> : null; })()}
      {meds.length > 0 && <div className="tr-meds">{CAMPOS_MED.map(([k, n, u]) => { const l = meds.filter(m => m[k] != null); if (!l.length) return null; const ult = l[l.length - 1][k] as number, pri = l[0][k] as number, dif = ult - pri;
        return <div key={k}><small>{n}</small><b>{String(ult).replace('.', ',')} {u}</b>{l.length > 1 && <em>{dif > 0 ? '+' : ''}{String(Math.round(dif * 10) / 10).replace('.', ',')} desde {dm(l[0].d)}</em>}{k === 'kg' && meta ? <em>{Math.abs(meta - ult) < .05 ? 'meta atingida 🎉' : `faltam ${String(Math.round(Math.abs(meta - ult) * 10) / 10).replace('.', ',')} kg`}</em> : null}</div>; })}</div>}
      <div className="tr-med-form">{CAMPOS_MED.map(([k, n, u]) => <label key={k}>{n} ({u})<input inputMode="decimal" value={form[k as string] || ''} placeholder={String((meds.filter(m => m[k] != null).pop()?.[k] as number | undefined) ?? '').replace('.', ',')} onChange={e => setForm({ ...form, [k]: e.target.value })} /></label>)}
        <label>Meta de peso<input inputMode="decimal" defaultValue={meta != null ? String(meta).replace('.', ',') : ''} placeholder="kg" onBlur={e => { const v = num(e.target.value); if (v !== meta && (v == null || (v >= 20 && v <= 300))) { const mp = { ...(t.metaPeso || {}) }; if (v == null) delete mp[pessoa]; else mp[pessoa] = v; gravar({ ...t, metaPeso: mp }, `Meta de peso de ${pessoa}${v ? ': ' + String(v).replace('.', ',') + ' kg' : ' removida'}`); } }} /></label></div>
      <button className="secondary" disabled={busy || !CAMPOS_MED.some(([k]) => num(form[k as string] || '') != null)} onClick={salvarMed}><Plus size={15} /> Registrar medidas de hoje</button>
      <p className="muted">Uma pesagem a cada 1–2 semanas, de manhã e em jejum, já mostra a tendência. O app lembra quando passar de 2 semanas.</p>
    </section>
    <Fotos t={t} pessoa={pessoa} hoje={hoje} busy={busy} gravar={gravar} />
    <section className="card">
      <span className="eyebrow">SÉRIES POR SEMANA POR MÚSCULO</span>
      <p className="muted">Calculado das fichas e da agenda (exercício principal conta 1 série; músculo auxiliar conta meia).</p>
      <table className="tr-vol"><thead><tr><th>Músculo</th>{PESSOAS.map(q => <th key={q}>{q}</th>)}</tr></thead>
        <tbody>{GRUPOS.map(g => <tr key={g}><td>{g}</td>{PESSOAS.map(q => { const v = vol[q][g]; return <td key={q}><span className="tr-vol-bar"><i style={{ width: Math.min(100, v / 20 * 100) + '%', background: COR[q] }} /></span>{String(Math.round(v * 2) / 2).replace('.', ',')}</td>; })}</tr>)}</tbody></table>
      <p className="muted">Como referência geral, muita gente cresce bem com algo entre 10 e 20 séries semanais por músculo. Na volta à academia, começar mais perto de 10 ajuda a recuperar.</p>
    </section>
  </>;
}

function FotoMini({ id, onApagar }: { id: string; onApagar: () => void }) {
  const [src, setSrc] = useState(''), [erro, setErro] = useState(false), [grande, setGrande] = useState(false);
  useEffect(() => { let vivo = true; carregarFoto(id).then(s => vivo && setSrc(s)).catch(() => vivo && setErro(true)); return () => { vivo = false; }; }, [id]);
  return <>{src ? <button className="tr-foto" onClick={() => setGrande(true)} aria-label="Ver foto"><img src={src} alt="" /></button> : <span className="tr-foto vazio">{erro ? '!' : '…'}</span>}
    {grande && <div className="overlay" onClick={() => setGrande(false)}><div className="tr-foto-grande" onClick={e => e.stopPropagation()}><img src={src} alt="Foto de evolução" /><div><button className="secondary" onClick={() => { onApagar(); setGrande(false); }}><Trash2 size={15} /> Apagar</button><button className="primary" onClick={() => setGrande(false)}><X size={15} /> Fechar</button></div></div></div>}</>;
}
function Fotos({ t, pessoa, hoje, busy, gravar }: { t: Treinos; pessoa: Pessoa; hoje: string; busy: boolean; gravar: (t: Treinos, m: string) => Promise<any> }) {
  const [enviando, setEnviando] = useState(false), [erro, setErro] = useState('');
  const fotos = (t.fotos || []).filter(f => f.q === pessoa).sort((a, b) => a.d < b.d ? 1 : -1);
  const add = async (file?: File) => {
    if (!file) return; setEnviando(true); setErro('');
    try { const id = await enviarFoto(file); await gravar({ ...t, fotos: [...(t.fotos || []), { id, d: hoje, q: pessoa }] }, `Foto de evolução de ${pessoa} salva`); }
    catch { setErro('Não consegui salvar a foto. Tente de novo.'); } finally { setEnviando(false); }
  };
  return <section className="card">
    <span className="eyebrow">FOTOS DE EVOLUÇÃO · {pessoa.toUpperCase()}</span>
    <p className="muted">Ficam só no app de vocês e na planilha, protegidas pela trava de Face ID. Mesma luz, mesma pose, a cada 4 semanas.</p>
    <div className="tr-fotos">
      <label className={'tr-foto add' + (enviando || busy ? ' off' : '')}><Camera size={22} /><span>{enviando ? 'Salvando…' : 'Nova foto'}</span><input type="file" accept="image/*" disabled={enviando || busy} onChange={e => { add(e.target.files?.[0]); e.target.value = ''; }} /></label>
      {fotos.map(f => <div key={f.id} className="tr-foto-item"><FotoMini id={f.id} onApagar={() => { apagarFoto(f.id); gravar({ ...t, fotos: (t.fotos || []).filter(x => x.id !== f.id) }, 'Foto apagada'); }} /><small>{dm(f.d)}</small></div>)}
    </div>
    {erro && <p className="tr-aviso">{erro}</p>}
  </section>;
}

/* ---------------- Plano e orientações ---------------- */
function Plano({ t, hoje, busy, gravar }: { t: Treinos; hoje: string; busy: boolean; gravar: (t: Treinos, m: string) => Promise<any> }) {
  const fz = fase(t, hoje);
  const etapas = [['1–2', 'Adaptação', `Até ${t.adapt?.Ale || 2} séries (Ale) e ${t.adapt?.Yas || 2} (Yas) por exercício, carga leve a moderada, 3–4 reps sobrando, sem falha.`], ['3–4', 'Aumentar volume', 'Séries da ficha aos poucos, 2–3 reps sobrando. Registrem cargas e como recuperaram.'], ['5–8', 'Progressão', 'Dupla progressão: complete todas as reps com boa técnica e só então suba a carga. 1–3 reps sobrando.'], ['9+', 'Reavaliar', 'Cargas, peso, medidas, frequência, sono e recuperação. Troquem exercícios só se pararem de evoluir.']];
  return <>
    <section className="card">
      <span className="eyebrow">PLANO DE 8 SEMANAS</span>
      <ol className="tr-etapas">{etapas.map(([s, n, d], k) => { const atual = (k === 0 && fz.sem <= 2) || (k === 1 && fz.sem >= 3 && fz.sem <= 4) || (k === 2 && fz.sem >= 5 && fz.sem <= 8) || (k === 3 && fz.sem > 8); return <li key={s} className={atual ? 'atual' : ''}><b>Semanas {s} · {n}</b><span>{d}</span></li>; })}</ol>
      <h3 className="rit-h3">Em todo treino</h3>
      <ul className="tr-param">
        <li><b>Aquecimento</b> 5–10 min + 1–2 séries leves no primeiro exercício de cada músculo.</li>
        <li><b>Descanso</b> 60–120 s; 120–180 s nos exercícios mais pesados (o cronômetro já sugere).</li>
        <li><b>Repetições</b> 10–12 na maioria; 12–15 nos complementares.</li>
        <li><b>Cardio</b> opcional, 10–15 min no fim (esteira, bike ou elíptico), sem roubar a recuperação.</li>
        <li><b>Alimentação</b> lanche da tarde antes do treino, jantar com proteína depois, e água ao longo do dia. Metas de calorias e proteína só com peso, altura e rotina atualizados (de preferência com nutricionista).</li>
      </ul>
    </section>
    <section className="card">
      <span className="eyebrow">SUGESTÕES PARA AS FICHAS</span>
      <ul className="tr-sugs">{SUGESTOES.map(s => { const ok = sugestaoAplicada(t, s.id); return <li key={s.id} className={ok ? 'ok' : ''}><div><b>{s.titulo}</b><span>{s.texto}</span></div>
        {ok ? <span className="tr-sug-ok"><Check size={15} /> Aplicada</span> : <button className="secondary" disabled={busy} onClick={() => gravar(aplicarSugestao(t, s.id), `Ficha ajustada: ${s.titulo}`)}>Aplicar</button>}</li>; })}</ul>
      <ul className="tr-param">
        <li><b>Revezamento.</b> Os exercícios iguais nas duas fichas aparecem com a marca “revezar”: no modo dupla, o app passa a vez sozinho.</li>
        <li><b>Seg/ter e qui/sex seguidos</b> funcionam porque superior e inferior se alternam: cada região descansa 72 h.</li>
      </ul>
      <p className="muted">As fichas são uma proposta inicial. Mostrem para um profissional de educação física; dá para desfazer qualquer ajuste na aba Fichas.</p>
    </section>
  </>;
}

/* ---------------- Fichas, agenda e academia ---------------- */
function Fichas({ t, pessoa, setPessoa, busy, gravar }: { t: Treinos; pessoa: Pessoa; setPessoa: (p: Pessoa) => void; busy: boolean; gravar: (t: Treinos, m: string) => Promise<any> }) {
  const [f, setF] = useState<Ficha>('A');
  const [novo, setNovo] = useState<{ nome: string; grupo: Grupo; equip: string } | null>(null);
  const lista = t.fichas[pessoa][f];
  const setLista = (l: ItemFicha[], msg: string) => gravar({ ...t, fichas: { ...t.fichas, [pessoa]: { ...t.fichas[pessoa], [f]: l } } }, msg);
  const mover = (i: number, d: number) => { const l = [...lista]; const [x] = l.splice(i, 1); l.splice(i + d, 0, x); setLista(l, 'Ordem da ficha ajustada'); };
  const exs = todosExercicios(t);
  const semAqui = (t.academia && t.semAparelho?.[t.academia]) || [];
  const usados = [...new Set(PESSOAS.flatMap(q => (['A', 'B'] as Ficha[]).flatMap(fi => t.fichas[q][fi].map(i => i.ex))))];
  return <>
    <section className="card">
      <div className="section-title"><div><span className="eyebrow">FICHA {f} · {NOME_FICHA[f].toUpperCase()}</span><h2>{pessoa}</h2></div><QuemToggle pessoa={pessoa} setPessoa={setPessoa} /></div>
      <div className="chips" role="group" aria-label="Ficha">{(['A', 'B'] as Ficha[]).map(x => <button key={x} className={f === x ? 'selected' : ''} style={f === x ? { background: COR_FICHA[x], borderColor: COR_FICHA[x] } : undefined} aria-pressed={f === x} onClick={() => setF(x)}>Treino {x} · {NOME_FICHA[x]}</button>)}</div>
      <ol className="tr-ficha-lista">{lista.map((it, i) => { const e = exPorId(t, it.ex); return <li key={it.ex + i}>
        <div><b>{e.nome}</b><small>{e.grupo}{semAqui.includes(it.ex) ? ' · sem aparelho nesta academia: troca automática' : ''}</small></div>
        <div className="tr-ficha-ctrl">
          <span className="tr-stepper"><button aria-label="Menos séries" disabled={busy || it.s <= 1} onClick={() => setLista(lista.map((x, j) => j === i ? { ...x, s: x.s - 1 } : x), 'Séries ajustadas')}>−</button><b>{it.s}</b><button aria-label="Mais séries" disabled={busy || it.s >= 10} onClick={() => setLista(lista.map((x, j) => j === i ? { ...x, s: x.s + 1 } : x), 'Séries ajustadas')}>+</button></span>
          <span>×</span>
          <input aria-label={`Repetições de ${e.nome}`} className="tr-reps" defaultValue={it.r} maxLength={12} onBlur={ev => ev.target.value.trim() && ev.target.value !== it.r && setLista(lista.map((x, j) => j === i ? { ...x, r: ev.target.value.trim() } : x), 'Repetições ajustadas')} />
          <button className="icon-btn" aria-label="Subir" disabled={busy || i === 0} onClick={() => mover(i, -1)}><ArrowUp size={15} /></button>
          <button className="icon-btn" aria-label="Descer" disabled={busy || i === lista.length - 1} onClick={() => mover(i, 1)}><ArrowDown size={15} /></button>
          <button className="icon-btn" aria-label={`Tirar ${e.nome}`} disabled={busy} onClick={() => setLista(lista.filter((_, j) => j !== i), `${e.nome} saiu da ficha`)}><Trash2 size={15} /></button>
        </div></li>; })}</ol>
      <div className="tr-add">
        <select aria-label="Adicionar exercício" value="" disabled={busy} onChange={e => e.target.value && setLista([...lista, { ex: e.target.value, s: 3, r: '12' }], `${exPorId(t, e.target.value).nome} entrou na ficha`)}>
          <option value="">+ Adicionar exercício…</option>
          {GRUPOS.map(g => <optgroup key={g} label={g}>{exs.filter(x => x.grupo === g && !lista.some(i => i.ex === x.id)).map(x => <option key={x.id} value={x.id}>{x.nome}</option>)}</optgroup>)}
        </select>
        <button className="text-btn" onClick={() => setNovo(novo ? null : { nome: '', grupo: 'Peitoral', equip: '' })}><Plus size={14} /> Exercício que não está na lista</button>
      </div>
      {novo && <form className="tr-novo" onSubmit={e => { e.preventDefault(); if (!novo.nome.trim()) return; const id = 'meu-' + novo.nome.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40);
        gravar({ ...t, exCustom: [...t.exCustom.filter(x => x.id !== id), { id, nome: novo.nome.trim().slice(0, 60), grupo: novo.grupo, equip: novo.equip.slice(0, 60) }], fichas: { ...t.fichas, [pessoa]: { ...t.fichas[pessoa], [f]: [...lista, { ex: id, s: 3, r: '12' }] } } }, `${novo.nome.trim()} criado`); setNovo(null); }}>
        <label>Nome<input required maxLength={60} value={novo.nome} onChange={e => setNovo({ ...novo, nome: e.target.value })} /></label>
        <label>Músculo<select value={novo.grupo} onChange={e => setNovo({ ...novo, grupo: e.target.value as Grupo })}>{GRUPOS.map(g => <option key={g}>{g}</option>)}</select></label>
        <label>Aparelho<input maxLength={60} value={novo.equip} onChange={e => setNovo({ ...novo, equip: e.target.value })} /></label>
        <button className="primary" disabled={busy}>Criar e pôr na ficha</button></form>}
      <button className="text-btn tr-restaurar" disabled={busy} onClick={() => setLista(FICHAS_PADRAO[pessoa][f].map(x => ({ ...x })), `Ficha ${f} de ${pessoa} restaurada`)}><RotateCcw size={14} /> Voltar para a ficha inicial</button>
    </section>
    <section className="card">
      <span className="eyebrow">AGENDA DA SEMANA</span>
      <div className="tr-agenda">{[1, 2, 3, 4, 5, 6, 0].map(d => <label key={d}>{DIAS[d]}<select value={t.semana[String(d)] || ''} disabled={busy} onChange={e => { const s = { ...t.semana }; if (e.target.value) s[String(d)] = e.target.value as Ficha; else delete s[String(d)]; gravar({ ...t, semana: s }, 'Agenda de treinos ajustada'); }}>
        <option value="">Folga</option><option value="A">A · Sup</option><option value="B">B · Inf</option></select></label>)}</div>
      <div className="tr-cfg">
        <label>Meta por semana<select value={t.meta} disabled={busy} onChange={e => gravar({ ...t, meta: Number(e.target.value) }, 'Meta semanal ajustada')}>{[2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} treinos</option>)}</select></label>
        <label>Séries na adaptação (sem. 1–2)<select value={t.adapt?.[pessoa] || 2} disabled={busy} onChange={e => gravar({ ...t, adapt: { ...(t.adapt || {}), [pessoa]: Number(e.target.value) } }, `Adaptação de ${pessoa}: ${e.target.value} séries`)}>{[2, 3].map(n => <option key={n} value={n}>{pessoa}: até {n} séries</option>)}</select></label>
        <label>Início do plano<input type="date" value={t.inicio} disabled={busy} onChange={e => e.target.value && gravar({ ...t, inicio: segunda(e.target.value) }, 'Início do plano ajustado')} /></label>
      </div>
      <p className="muted">O início define a semana do plano (adaptação nas semanas 1 e 2) e conta a partir da segunda-feira.</p>
    </section>
    <section className="card">
      <span className="eyebrow">ACADEMIA</span>
      <div className="chips" role="group" aria-label="Academia">{[...ACADEMIAS, ...Object.keys(t.semAparelho || {}).filter(a => !ACADEMIAS.includes(a))].map(a => <button key={a} className={t.academia === a ? 'selected' : ''} aria-pressed={t.academia === a} disabled={busy} onClick={() => gravar({ ...t, academia: a }, `Academia: ${a}`)}>{a}</button>)}</div>
      <p className="muted">Marque o que <b>não tem</b> em {t.academia}. O exercício troca sozinho pela alternativa quando vocês treinarem lá.</p>
      <ul className="tr-aparelhos">{usados.map(id => { const e = exPorId(t, id), falta = semAqui.includes(id), alt = falta ? exEfetivo(t, id) : null; return <li key={id}>
        <label><input type="checkbox" checked={!falta} disabled={busy} onChange={() => { const atual = new Set(semAqui); falta ? atual.delete(id) : atual.add(id); gravar({ ...t, semAparelho: { ...(t.semAparelho || {}), [t.academia || ACADEMIAS[0]]: [...atual] } }, falta ? `${e.nome}: disponível` : `${e.nome}: sem aparelho, troca automática`); }} /> {e.nome}</label>
        <small>{falta ? (alt?.trocado ? `vira ${exPorId(t, alt.id).nome}` : 'sem alternativa cadastrada') : e.equip}</small></li>; })}</ul>
    </section>
  </>;
}

/* ---------------- Plano e orientações ---------------- */