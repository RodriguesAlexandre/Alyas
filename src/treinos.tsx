import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Dumbbell, Flame, Plus, Minus, ArrowUp, ArrowDown, Trash2, Repeat, Timer, X, TrendingUp, Users, PlayCircle, RotateCcw, Info, CalendarDays, ClipboardList, BookOpen } from 'lucide-react';
import {
  PESSOAS, NOME_FICHA, GRUPOS, ACADEMIAS, FICHAS_PADRAO, lerTreinos, todosExercicios, exPorId, fichaDoDia, fase, seriesAlvo, repsAlvo, exEfetivo, ultimo, sugestao, fmtKg,
  compartilhados, frequencia, juntos, ultimasSemanas, mesesDoAno, volumeSemanal, evolucao, recordes, alternarPresenca, gravarSessao, segunda, somaDias, youtube,
  type Pessoa, type Ficha, type Treinos, type Grupo, type Serie, type ItemFicha,
} from './treinos-logic';
import { iso, deIso } from './rituais-logic';
import { quem } from './quem';

type Props = { data: any; save: (d: any, m?: string) => Promise<any>; busy: boolean; ready: boolean };
type Vista = 'semana' | 'treinar' | 'evolucao' | 'fichas' | 'plano';
type Rascunho = { f: Ficha; ex: { id: string; de?: string; s: (Serie & { ok?: boolean })[] }[]; ini?: number; obs?: string };
const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const COR: Record<Pessoa, string> = { Ale: '#1f3d30', Yas: '#d9714a' };
const num = (v: string) => { const n = Number(String(v).replace(',', '.')); return v.trim() === '' || !Number.isFinite(n) ? undefined : n; };
const pct = (x: number | null) => x == null ? '—' : Math.round(x * 100) + '%';
const chaveRasc = (d: string, q: Pessoa) => `aleyas-treino:${d}:${q}`;
const lerRasc = (d: string, q: Pessoa): Rascunho | null => { try { return JSON.parse(localStorage.getItem(chaveRasc(d, q)) || 'null'); } catch { return null; } };
const gravarRasc = (d: string, q: Pessoa, r: Rascunho | null) => { try { if (r) localStorage.setItem(chaveRasc(d, q), JSON.stringify(r)); else localStorage.removeItem(chaveRasc(d, q)); } catch { /* sem armazenamento */ } };

export default function Treinos({ data, save, busy, ready }: Props) {
  const [hoje, setHoje] = useState(iso(new Date()));
  useEffect(() => { const i = setInterval(() => setHoje(iso(new Date())), 60000); return () => clearInterval(i); }, []);
  const t = useMemo(() => lerTreinos(data.treinos, hoje), [data.treinos, hoje]);
  const [vista, setVista] = useState<Vista>('semana');
  const eu = (quem() as Pessoa | null) || 'Ale';
  const [pessoa, setPessoa] = useState<Pessoa>(eu);
  const [dia, setDia] = useState(hoje);
  const [aviso, setAviso] = useState('');
  const gravar = (n: Treinos, msg: string) => save({ ...data, treinos: n }, msg);
  const fz = fase(t, hoje);
  const fHoje = fichaDoDia(t, hoje);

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
        <h2>{fHoje ? `Hoje: treino ${fHoje} · ${NOME_FICHA[fHoje]}` : 'Hoje é descanso'}</h2>
      </div>
        <button className="primary" disabled={!ready} onClick={() => abrirTreino(pessoa, hoje)}><Dumbbell size={18} /> {fHoje ? 'Começar treino' : 'Treino extra'}</button></div>
      {aviso && <p className="tr-aviso" role="status">{aviso}</p>}
    </section>
    <nav className="tr-nav" role="tablist" aria-label="Seções de treino">
      {([['semana', 'Semana', CalendarDays], ['treinar', 'Treinar', Dumbbell], ['evolucao', 'Evolução', TrendingUp], ['fichas', 'Fichas', ClipboardList], ['plano', 'Plano', BookOpen]] as [Vista, string, typeof Dumbbell][]).map(([k, n, Ic]) =>
        <button key={k} role="tab" aria-selected={vista === k} className={vista === k ? 'ativo' : ''} onClick={() => { setVista(k); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><Ic size={18} /><span>{n}</span></button>)}
    </nav>
    {vista === 'semana' && <Semana t={t} hoje={hoje} busy={busy || !ready} onPresenca={presenca} onAbrir={abrirTreino} />}
    {vista === 'treinar' && <Treinar key={dia + pessoa} t={t} hoje={hoje} dia={dia} setDia={setDia} pessoa={pessoa} setPessoa={setPessoa} busy={busy || !ready} gravar={gravar} />}
    {vista === 'evolucao' && <Evolucao t={t} hoje={hoje} pessoa={pessoa} setPessoa={setPessoa} busy={busy || !ready} gravar={gravar} />}
    {vista === 'fichas' && <Fichas t={t} pessoa={pessoa} setPessoa={setPessoa} busy={busy || !ready} gravar={gravar} />}
    {vista === 'plano' && <Plano t={t} hoje={hoje} />}
  </>;
}

function QuemToggle({ pessoa, setPessoa }: { pessoa: Pessoa; setPessoa: (p: Pessoa) => void }) {
  return <div className="chips tr-quem" role="group" aria-label="De quem">{PESSOAS.map(p => <button key={p} className={pessoa === p ? 'selected' : ''} aria-pressed={pessoa === p} onClick={() => setPessoa(p)}>{p}</button>)}</div>;
}

/* ---------------- Semana e frequência ---------------- */
function Semana({ t, hoje, busy, onPresenca, onAbrir }: { t: Treinos; hoje: string; busy: boolean; onPresenca: (q: Pessoa, d: string) => void; onAbrir: (q: Pessoa, d: string) => void }) {
  const [seg, setSeg] = useState(segunda(hoje));
  const dias = Array.from({ length: 7 }, (_, k) => somaDias(seg, k));
  const fr = { Ale: frequencia(t, 'Ale', hoje), Yas: frequencia(t, 'Yas', hoje) };
  const sem = ultimasSemanas(t, hoje, 12).filter(s => s.s >= segunda(t.inicio)), anoM = mesesDoAno(t, hoje).filter(m => m.m >= (hoje.slice(0, 4) > t.inicio.slice(0, 4) ? 0 : Number(t.inicio.slice(5, 7)) - 1));
  const juntosMes = juntos(t, hoje.slice(0, 7) + '-01', hoje);
  const fimSeg = somaDias(seg, 6);
  return <>
    <section className="card">
      <div className="tr-semana-nav">
        <button className="icon-btn" aria-label="Semana anterior" onClick={() => setSeg(somaDias(seg, -7))}>‹</button>
        <b>{seg === segunda(hoje) ? 'Esta semana' : `${deIso(seg).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })} – ${deIso(fimSeg).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}`}</b>
        <button className="icon-btn" aria-label="Próxima semana" disabled={seg >= segunda(hoje)} onClick={() => setSeg(somaDias(seg, 7))}>›</button>
      </div>
      <div className="tr-semana">
        {dias.map(d => { const fi = fichaDoDia(t, d), futuro = d > hoje; return <div key={d} className={'tr-dia' + (d === hoje ? ' hoje' : '') + (fi ? '' : ' folga')}>
          <small>{DIAS[deIso(d).getDay()]}</small><b>{deIso(d).getDate()}</b>
          <span className="tr-ficha">{fi ? fi + ' · ' + (fi === 'A' ? 'Sup' : 'Inf') : 'folga'}</span>
          {PESSOAS.map(q => { const s = t.sessoes.find(x => x.q === q && x.d === d), feito = !!s, comCarga = !!s?.ex.length;
            return <button key={q} className={'tr-check' + (feito ? ' feito' : '')} style={feito ? { background: COR[q], borderColor: COR[q] } : undefined} disabled={busy || futuro || d < t.inicio}
              aria-pressed={feito} aria-label={`${q} ${feito ? 'treinou' : 'não marcou'} em ${deIso(d).toLocaleDateString('pt-BR')}`} title={comCarga ? 'Com cargas registradas: toque para ver' : ''}
              onClick={() => comCarga ? onAbrir(q, d) : onPresenca(q, d)}>{feito ? <Check size={13} /> : q[0]}</button>; })}
        </div>; })}
      </div>
      <p className="muted tr-legenda">Toque no <b>A</b> ou no <b>Y</b> do dia para marcar que foi. Dá para marcar treino em dia de descanso também.</p>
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
          <div className="tr-barras">{PESSOAS.map(q => <i key={q} style={{ height: Math.max(2, s[q] / Math.max(t.meta, 1) * 100) + '%', background: COR[q] }} />)}</div>
          <small>{deIso(s.s).getDate()}/{deIso(s.s).getMonth() + 1}</small></div>)}
      </div>
      <div className="tr-leg">{PESSOAS.map(q => <span key={q}><i style={{ background: COR[q] }} />{q}</span>)}<span className="muted">altura cheia = meta de {t.meta} treinos</span></div></>}
      <h3 className="rit-h3">Presença por mês em {hoje.slice(0, 4)}</h3>
      <div className="tr-meses">{anoM.map(m => <div key={m.m} className={m.plan ? '' : 'vazio'}><small>{MESES[m.m]}</small>
        {PESSOAS.map(q => <span key={q} className="tr-mes-bar"><i style={{ width: (m[q] || 0) * 100 + '%', background: COR[q] }} /></span>)}
        <b>{m.plan ? PESSOAS.map(q => pct(m[q])).join(' · ') : ''}</b></div>)}</div>
    </section>
  </>;
}

/* ---------------- Treinar (registro de cargas) ---------------- */
function rascunhoInicial(t: Treinos, q: Pessoa, d: string, f: Ficha, maxSeries: number): Rascunho {
  const salvo = lerRasc(d, q);
  if (salvo && salvo.f === f) return salvo;
  const sessao = t.sessoes.find(s => s.q === q && s.d === d);
  const itens = t.fichas[q][f];
  const ex = itens.map(it => { const ef = exEfetivo(t, it.ex); const reg = sessao?.ex.find(e => e.id === ef.id || e.de === it.ex);
    const n = Math.max(seriesAlvo(it, maxSeries), reg?.s.length || 0);
    return { id: reg?.id || ef.id, ...(reg?.de || ef.trocado ? { de: reg?.de || ef.trocado } : {}), s: Array.from({ length: n }, (_, k) => ({ ...(reg?.s[k] || {}), ok: !!reg?.s[k] })) }; });
  (sessao?.ex || []).filter(e => !ex.some(x => x.id === e.id)).forEach(e => ex.push({ id: e.id, s: e.s.map(s => ({ ...s, ok: true })) }));
  return { f, ex, obs: sessao?.obs };
}

function Treinar({ t, hoje, dia, setDia, pessoa, setPessoa, busy, gravar }: { t: Treinos; hoje: string; dia: string; setDia: (d: string) => void; pessoa: Pessoa; setPessoa: (p: Pessoa) => void; busy: boolean; gravar: (t: Treinos, m: string) => Promise<any> }) {
  const fz = fase(t, dia);
  const existente = t.sessoes.find(s => s.q === pessoa && s.d === dia);
  const [f, setF] = useState<Ficha>((existente?.f !== 'L' && existente?.f) || fichaDoDia(t, dia) || 'A');
  const [r, setR] = useState<Rascunho>(() => rascunhoInicial(t, pessoa, dia, f, fz.maxSeries));
  useEffect(() => { setR(rascunhoInicial(t, pessoa, dia, f, fz.maxSeries)); }, [f]); // eslint-disable-line
  const mudar = (n: Rascunho) => { setR(n); gravarRasc(dia, pessoa, n); };
  const [descanso, setDescanso] = useState<{ fim: number; total: number } | null>(null);
  const [trocando, setTrocando] = useState<number | null>(null), [dica, setDica] = useState<number | null>(null);
  const shared = compartilhados(t, f);
  const outro: Pessoa = pessoa === 'Ale' ? 'Yas' : 'Ale';
  const itens = t.fichas[pessoa][f];
  const feitos = r.ex.reduce((a, e) => a + e.s.filter(s => s.ok).length, 0), total = r.ex.reduce((a, e) => a + e.s.length, 0);

  const setSerie = (i: number, k: number, campo: 'kg' | 'r', v: string) => mudar({ ...r, ex: r.ex.map((e, j) => j !== i ? e : { ...e, s: e.s.map((s, m) => m !== k ? s : { ...s, [campo]: campo === 'r' ? (num(v) != null ? Math.round(num(v)!) : undefined) : num(v) }) }) });
  const ok = (i: number, k: number) => {
    const e = r.ex[i], s = e.s[k], u = ultimo(t, pessoa, e.id, dia);
    const marca = !s.ok;
    const preenchida = marca ? { kg: s.kg ?? [...e.s.slice(0, k)].reverse().find(x => x.kg != null)?.kg ?? u?.s[k]?.kg ?? u?.s[u.s.length - 1]?.kg, r: s.r ?? repsAlvo(itens.find(it => it.ex === (e.de || e.id))?.r || '12') } : {};
    mudar({ ...r, ini: r.ini || Date.now(), ex: r.ex.map((x, j) => j !== i ? x : { ...x, s: x.s.map((y, m) => m !== k ? y : { ...y, ...preenchida, ok: marca }) }) });
    if (marca) { const seg = exPorId(t, e.id).exigente ? 120 : 90; setDescanso({ fim: Date.now() + seg * 1000, total: seg }); }
  };
  const trocar = (i: number, novo: string, naFicha: boolean) => {
    const e = r.ex[i], orig = e.de || e.id;
    mudar({ ...r, ex: r.ex.map((x, j) => j !== i ? x : { id: novo, ...(novo !== orig ? { de: orig } : {}), s: x.s.map(() => ({})) }) });
    setTrocando(null);
    if (naFicha) gravar({ ...t, fichas: { ...t.fichas, [pessoa]: { ...t.fichas[pessoa], [f]: t.fichas[pessoa][f].map(it => it.ex === orig ? { ...it, ex: novo } : it) } } }, `Ficha ${f} de ${pessoa}: ${exPorId(t, novo).nome}`);
  };
  const concluir = async () => {
    const dur = r.ini ? Math.min(600, Math.round((Date.now() - r.ini) / 60000)) : existente?.dur;
    const sessao = { id: `${pessoa}-${dia}`, d: dia, q: pessoa, f, ac: t.academia, ...(r.obs ? { obs: r.obs.slice(0, 300) } : {}), ...(dur ? { dur } : {}),
      ex: r.ex.map(e => ({ id: e.id, ...(e.de ? { de: e.de } : {}), s: e.s.filter(s => s.ok || s.kg != null || s.r != null).map(s => ({ ...(s.kg != null ? { kg: s.kg } : {}), ...(s.r != null ? { r: s.r } : {}) })) })) };
    const okSave = await gravar(gravarSessao(t, sessao), `${pessoa} concluiu o treino ${f} (${NOME_FICHA[f]}) 💪`);
    if (okSave !== false) { gravarRasc(dia, pessoa, null); }
  };

  return <>
    <section className="card tr-treino">
      <div className="tr-treino-topo">
        <QuemToggle pessoa={pessoa} setPessoa={setPessoa} />
        <div className="chips" role="group" aria-label="Ficha">{(['A', 'B'] as Ficha[]).map(x => <button key={x} className={f === x ? 'selected' : ''} aria-pressed={f === x} onClick={() => setF(x)}>{x} · {NOME_FICHA[x]}</button>)}</div>
        <label className="tr-data">Dia <input type="date" value={dia} max={hoje} onChange={e => e.target.value && setDia(e.target.value)} /></label>
      </div>
      <p className={'tr-fase f' + Math.min(4, Math.max(1, Math.ceil(fz.sem / 2)))}><Info size={15} /> <span><b>{fz.sem >= 1 ? `Semana ${fz.sem} · ${fz.nome}` : fz.nome}.</b> {fz.texto} <em>Reps sobrando: {fz.rir}.</em></span></p>
      {existente && <p className="muted">Treino já registrado neste dia. Ajuste o que quiser e toque em salvar de novo.</p>}
      <div className="tr-progresso" aria-label={`${feitos} de ${total} séries feitas`}><i style={{ width: (total ? feitos / total * 100 : 0) + '%' }} /><span>{feitos}/{total} séries</span></div>
      <ol className="tr-exs">{r.ex.map((e, i) => {
        const ex = exPorId(t, e.id), item: ItemFicha = itens.find(it => it.ex === (e.de || e.id)) || { ex: e.id, s: e.s.length, r: '12' };
        const u = ultimo(t, pessoa, e.id, dia), sug = sugestao(t, pessoa, item, e.id, dia, fz.maxSeries);
        const alts = [...new Set([...(exPorId(t, e.de || e.id).alt || []), e.de || e.id, ...(ex.alt || [])])].filter(a => a !== e.id);
        return <li key={i} className={'tr-ex' + (e.s.every(s => s.ok) ? ' feito' : '')}>
          <div className="tr-ex-cab">
            <span className="tr-num">{i + 1}</span>
            <div><h3>{ex.nome}</h3><small>{ex.grupo}{ex.sec?.length ? ' · ' + ex.sec.join(', ') : ''} · <b>{seriesAlvo(item, fz.maxSeries)}×{item.r}</b>{fz.maxSeries < item.s ? ` (ficha: ${item.s})` : ''}</small>
              <div className="tr-tags">{shared.has(e.id) && <span className="tr-tag junto"><Users size={12} /> revezar com {outro}</span>}{e.de && <span className="tr-tag troca">no lugar de {exPorId(t, e.de).nome}</span>}</div></div>
          </div>
          <p className={'tr-sug ' + sug.tipo}>{sug.tipo === 'subir' ? <TrendingUp size={14} /> : null}{u ? <>Última ({deIso(u.d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'numeric' })}): {u.s.map(s => (s.kg != null ? fmtKg(s.kg).replace(' kg', '') + '×' : '') + (s.r ?? '?')).join('  ')}{ex.peso !== 'corpo' && ex.peso !== 'tempo' ? ' (kg×reps)' : ''}. </> : null}{sug.texto}</p>
          <div className="tr-series">{e.s.map((s, k) => <div key={k} className={'tr-serie' + (s.ok ? ' ok' : '')}>
            <span>{k + 1}ª</span>
            {ex.peso !== 'corpo' && ex.peso !== 'tempo' && <label><input inputMode="decimal" aria-label={`Carga da série ${k + 1}`} placeholder={u?.s[k]?.kg != null ? String(u.s[k].kg).replace('.', ',') : 'kg'} value={s.kg != null ? String(s.kg).replace('.', ',') : ''} onChange={ev => setSerie(i, k, 'kg', ev.target.value)} /><em>kg</em></label>}
            <label><input inputMode="numeric" aria-label={`Repetições da série ${k + 1}`} placeholder={String(u?.s[k]?.r ?? repsAlvo(item.r))} value={s.r ?? ''} onChange={ev => setSerie(i, k, 'r', ev.target.value)} /><em>{ex.peso === 'tempo' ? 's' : 'reps'}</em></label>
            <button className="tr-ok" aria-pressed={!!s.ok} aria-label={`${s.ok ? 'Desmarcar' : 'Concluir'} série ${k + 1}`} onClick={() => ok(i, k)}><Check size={16} /></button>
          </div>)}</div>
          <div className="tr-ex-acoes">
            <button className="text-btn" onClick={() => mudar({ ...r, ex: r.ex.map((x, j) => j !== i ? x : { ...x, s: [...x.s, {}] }) })}><Plus size={14} /> série</button>
            {e.s.length > 1 && <button className="text-btn" onClick={() => mudar({ ...r, ex: r.ex.map((x, j) => j !== i ? x : { ...x, s: x.s.slice(0, -1) }) })}><Minus size={14} /> série</button>}
            <button className="text-btn" aria-expanded={trocando === i} onClick={() => setTrocando(trocando === i ? null : i)}><Repeat size={14} /> Trocar</button>
            <button className="text-btn" aria-expanded={dica === i} onClick={() => setDica(dica === i ? null : i)}><PlayCircle size={14} /> Como fazer</button>
          </div>
          {trocando === i && <div className="tr-trocar"><small>Aparelho ocupado ou sem ele aqui? Troque por:</small>
            <div className="chips">{alts.map(a => <button key={a} onClick={() => trocar(i, a, false)}>{exPorId(t, a).nome}</button>)}
              <select aria-label="Outro exercício do mesmo grupo" value="" onChange={ev => ev.target.value && trocar(i, ev.target.value, false)}><option value="">Outro de {ex.grupo}…</option>{todosExercicios(t).filter(x => x.grupo === ex.grupo && x.id !== e.id).map(x => <option key={x.id} value={x.id}>{x.nome}</option>)}</select></div>
            {e.de && <button className="text-btn" onClick={() => trocar(i, e.id, true)}>Usar {ex.nome} sempre na ficha {f}</button>}</div>}
          {dica === i && <div className="tr-dica"><p>{ex.dica || 'Movimento controlado, amplitude completa e sem dor nas articulações.'}</p><p className="muted">Aparelho: {ex.equip || '—'}</p><a href={youtube(ex.nome)} target="_blank" rel="noopener noreferrer">Ver vídeos de execução ↗</a></div>}
        </li>; })}</ol>
      <label className="tr-obs">Observações <textarea rows={2} maxLength={300} placeholder="Como foi? Dor, aparelho ocupado, energia…" value={r.obs || ''} onChange={e => mudar({ ...r, obs: e.target.value })} /></label>
      <div className="tr-fim">
        <button className="primary full" disabled={busy} onClick={concluir}><Check size={18} /> {existente ? 'Salvar alterações' : `Concluir treino de ${pessoa}`}</button>
        <button className="text-btn" onClick={() => { gravarRasc(dia, pessoa, null); setR(rascunhoInicial({ ...t, sessoes: t.sessoes }, pessoa, dia, f, fz.maxSeries)); }}><RotateCcw size={14} /> Recomeçar</button>
      </div>
      <p className="muted tr-dica-rev">Treinando juntos? Façam a série de um enquanto o outro descansa e troquem a carga no aparelho. Depois toquem em {outro} lá em cima para registrar o treino dele{outro === 'Yas' ? 'a' : ''}.</p>
    </section>
    {descanso && <Descanso fim={descanso.fim} total={descanso.total} onAjustar={s => setDescanso({ fim: Date.now() + s * 1000, total: s })} onFechar={() => setDescanso(null)} />}
  </>;
}

function bip() { try { const C = (window as any).AudioContext || (window as any).webkitAudioContext; const c = new C(); const o = c.createOscillator(), g = c.createGain(); o.connect(g); g.connect(c.destination); o.frequency.value = 880; g.gain.value = .15; o.start(); setTimeout(() => { o.stop(); c.close(); }, 350); } catch { /* sem áudio */ } }
function Descanso({ fim, total, onAjustar, onFechar }: { fim: number; total: number; onAjustar: (s: number) => void; onFechar: () => void }) {
  const [agora, setAgora] = useState(Date.now()); const avisou = useRef(false);
  useEffect(() => { avisou.current = false; const i = setInterval(() => setAgora(Date.now()), 250); return () => clearInterval(i); }, [fim]);
  const resta = Math.max(0, Math.ceil((fim - agora) / 1000));
  useEffect(() => { if (resta === 0 && !avisou.current) { avisou.current = true; bip(); try { navigator.vibrate?.([200, 100, 200]); } catch { /* */ } } }, [resta]);
  return <div className={'tr-descanso' + (resta === 0 ? ' pronto' : '')} role="timer" aria-live="polite">
    <Timer size={18} /><b>{resta === 0 ? 'Bora, próxima série!' : `${Math.floor(resta / 60)}:${String(resta % 60).padStart(2, '0')}`}</b>
    <span className="tr-descanso-barra"><i style={{ width: (1 - resta / total) * 100 + '%' }} /></span>
    {[60, 90, 120, 180].map(s => <button key={s} onClick={() => onAjustar(s)} aria-label={`Descanso de ${s} segundos`}>{s}s</button>)}
    <button aria-label="Fechar cronômetro" onClick={onFechar}><X size={16} /></button>
  </div>;
}

/* ---------------- Evolução ---------------- */
function Linha({ pts, cor, unidade = 'kg' }: { pts: { d: string; v: number }[]; cor: string; unidade?: string }) {
  if (pts.length < 2) return <p className="muted">{pts.length ? `Um registro: ${String(pts[0].v).replace('.', ',')} ${unidade}. Com mais treinos aparece o gráfico.` : 'Sem registros ainda.'}</p>;
  const W = 320, H = 120, min = Math.min(...pts.map(p => p.v)), max = Math.max(...pts.map(p => p.v)), rg = max - min || 1;
  const xy = pts.map((p, k) => [10 + k * (W - 20) / (pts.length - 1), H - 16 - (p.v - min) / rg * (H - 36)]);
  return <svg className="tr-linha" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`De ${String(pts[0].v).replace('.', ',')} para ${String(pts[pts.length - 1].v).replace('.', ',')} ${unidade}`}>
    <polyline fill="none" stroke={cor} strokeWidth="2.5" strokeLinejoin="round" points={xy.map(p => p.join(',')).join(' ')} />
    {xy.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r="3.5" fill={cor}><title>{deIso(pts[k].d).toLocaleDateString('pt-BR')}: {String(pts[k].v).replace('.', ',')} {unidade}</title></circle>)}
    <text x="10" y={H - 2} fontSize="10" fill="currentColor" opacity=".6">{deIso(pts[0].d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}</text>
    <text x={W - 10} y={H - 2} fontSize="10" textAnchor="end" fill="currentColor" opacity=".6">{deIso(pts[pts.length - 1].d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}</text>
    <text x={xy[xy.length - 1][0]} y={xy[xy.length - 1][1] - 8} fontSize="11" fontWeight="700" textAnchor="end" fill={cor}>{String(pts[pts.length - 1].v).replace('.', ',')}</text>
  </svg>;
}
const CAMPOS_MED: [keyof import('./treinos-logic').Medida, string, string][] = [['kg', 'Peso', 'kg'], ['cintura', 'Cintura', 'cm'], ['quadril', 'Quadril', 'cm'], ['braco', 'Braço', 'cm'], ['coxa', 'Coxa', 'cm']];
function Evolucao({ t, hoje, pessoa, setPessoa, busy, gravar }: { t: Treinos; hoje: string; pessoa: Pessoa; setPessoa: (p: Pessoa) => void; busy: boolean; gravar: (t: Treinos, m: string) => Promise<any> }) {
  const recs = recordes(t, pessoa);
  const usados = [...new Set(t.sessoes.filter(s => s.q === pessoa).flatMap(s => s.ex.map(e => e.id)))];
  const [exSel, setExSel] = useState(usados[0] || '');
  const meds = t.medidas.filter(m => m.q === pessoa).sort((a, b) => a.d < b.d ? -1 : 1);
  const [form, setForm] = useState<Record<string, string>>({});
  const vol = { Ale: volumeSemanal(t, 'Ale'), Yas: volumeSemanal(t, 'Yas') };
  const salvarMed = () => {
    const m: any = { d: hoje, q: pessoa }; CAMPOS_MED.forEach(([k]) => { const v = num(form[k as string] || ''); if (v != null) m[k] = v; });
    if (Object.keys(m).length <= 2) return;
    gravar({ ...t, medidas: [...t.medidas.filter(x => !(x.q === pessoa && x.d === hoje)), m] }, `Medidas de ${pessoa} registradas`).then(() => setForm({}));
  };
  return <>
    <section className="card">
      <div className="section-title"><div><span className="eyebrow">EVOLUÇÃO DAS CARGAS</span><h2>{pessoa}</h2></div><QuemToggle pessoa={pessoa} setPessoa={p => { setPessoa(p); setExSel(''); }} /></div>
      {!usados.length ? <p className="muted">Registre as cargas na aba Treinar e a evolução de cada exercício aparece aqui.</p> : <>
        <label className="tr-sel">Exercício <select value={exSel || usados[0]} onChange={e => setExSel(e.target.value)}>{usados.map(id => <option key={id} value={id}>{exPorId(t, id).nome}</option>)}</select></label>
        {(() => { const e = evolucao(t, pessoa, exSel || usados[0]); return <>
          <Linha pts={e.pts.map(p => ({ d: p.d, v: p.kg || p.r }))} cor={COR[pessoa]} unidade={e.pts.some(p => p.kg) ? 'kg' : 'reps'} />
          {e.rec && e.rec.kg > 0 && <p className="tr-rec">🏆 Recorde: <b>{fmtKg(e.rec.kg)} × {e.rec.r}</b> em {deIso(e.rec.d).toLocaleDateString('pt-BR')}</p>}</>; })()}
        {recs.length > 0 && <><h3 className="rit-h3">Recordes pessoais</h3><ul className="tr-recs">{recs.map(x => <li key={x.id}><span>{x.nome}</span><b>{fmtKg(x.rec!.kg)} × {x.rec!.r}</b><small>{deIso(x.rec!.d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}</small></li>)}</ul></>}
      </>}
    </section>
    <section className="card">
      <span className="eyebrow">PESO E MEDIDAS · {pessoa.toUpperCase()}</span>
      {meds.length > 0 && <>{(() => { const pk = meds.filter(m => m.kg != null).map(m => ({ d: m.d, v: m.kg! })); return pk.length ? <Linha pts={pk} cor={COR[pessoa]} /> : null; })()}
        <div className="tr-meds">{CAMPOS_MED.map(([k, n, u]) => { const l = meds.filter(m => m[k] != null); if (!l.length) return null; const ult = l[l.length - 1][k] as number, pri = l[0][k] as number, dif = ult - pri;
          return <div key={k}><small>{n}</small><b>{String(ult).replace('.', ',')} {u}</b>{l.length > 1 && <em className={dif > 0 ? 'up' : dif < 0 ? 'down' : ''}>{dif > 0 ? '+' : ''}{String(Math.round(dif * 10) / 10).replace('.', ',')} desde {deIso(l[0].d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}</em>}</div>; })}</div></>}
      <div className="tr-med-form">{CAMPOS_MED.map(([k, n, u]) => <label key={k}>{n} ({u})<input inputMode="decimal" value={form[k as string] || ''} placeholder={String((meds.filter(m => m[k] != null).pop()?.[k] as number | undefined) ?? '').replace('.', ',')} onChange={e => setForm({ ...form, [k]: e.target.value })} /></label>)}</div>
      <button className="secondary" disabled={busy || !CAMPOS_MED.some(([k]) => num(form[k as string] || '') != null)} onClick={salvarMed}><Plus size={15} /> Registrar medidas de hoje</button>
      <p className="muted">Uma pesagem a cada 1–2 semanas, de manhã e em jejum, já mostra a tendência.</p>
    </section>
    <section className="card">
      <span className="eyebrow">SÉRIES POR SEMANA POR MÚSCULO</span>
      <p className="muted">Calculado das fichas e da agenda (exercício principal conta 1 série; músculo auxiliar conta meia).</p>
      <table className="tr-vol"><thead><tr><th>Músculo</th>{PESSOAS.map(q => <th key={q}>{q}</th>)}</tr></thead>
        <tbody>{GRUPOS.map(g => <tr key={g}><td>{g}</td>{PESSOAS.map(q => { const v = vol[q][g]; return <td key={q}><span className="tr-vol-bar"><i style={{ width: Math.min(100, v / 20 * 100) + '%', background: COR[q] }} /></span>{String(Math.round(v * 2) / 2).replace('.', ',')}</td>; })}</tr>)}</tbody></table>
      <p className="muted">Como referência geral, muita gente cresce bem com algo entre 10 e 20 séries semanais por músculo. Na volta à academia, começar mais perto de 10 ajuda a recuperar.</p>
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
      <div className="chips" role="group" aria-label="Ficha">{(['A', 'B'] as Ficha[]).map(x => <button key={x} className={f === x ? 'selected' : ''} aria-pressed={f === x} onClick={() => setF(x)}>Treino {x} · {NOME_FICHA[x]}</button>)}</div>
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
function Plano({ t, hoje }: { t: Treinos; hoje: string }) {
  const fz = fase(t, hoje);
  const etapas = [['1–2', 'Adaptação', '2 séries por exercício, carga leve a moderada, 3–4 reps sobrando, sem falha.'], ['3–4', 'Aumentar volume', 'Séries da ficha aos poucos, 2–3 reps sobrando. Registrem cargas e como recuperaram.'], ['5–8', 'Progressão', 'Dupla progressão: complete todas as reps com boa técnica e só então suba a carga. 1–3 reps sobrando.'], ['9+', 'Reavaliar', 'Cargas, peso, medidas, frequência, sono e recuperação. Troquem exercícios só se pararem de evoluir.']];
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
      <span className="eyebrow">PONTOS PARA VALIDAR COM O PROFESSOR</span>
      <ul className="tr-param">
        <li><b>Stiff mais cedo.</b> É o exercício mais técnico do treino B e pesa na lombar. Fazê-lo logo depois do leg press, com o corpo descansado, é mais seguro que no fim.</li>
        <li><b>Posterior de ombro.</b> As fichas têm muito empurrar e puxar, mas nada direto para o deltoide posterior. Um crucifixo inverso ou face pull (2×15) no treino A ajuda postura e equilíbrio dos ombros.</li>
        <li><b>Volume da Yas no B.</b> São 8 exercícios e 20 séries: em academia cheia pode passar de 60 min. Se apertar, abdutora e abdominal podem ir para o treino A.</li>
        <li><b>Peito da Yas.</b> Com 2 séries de supino por treino, o peitoral fica com cerca de 4 séries diretas por semana, bem abaixo dos outros músculos. Para manter os superiores proporcionais, vale subir o supino para 3 séries na fase de progressão.</li>
        <li><b>Revezamento.</b> Os exercícios iguais nas duas fichas aparecem com a marca “revezar”: um faz a série enquanto o outro descansa, o que já cobre os 60–120 s de intervalo.</li>
        <li><b>Braços do Ale.</b> Bíceps e tríceps com 4 séries diretas por semana (mais o trabalho indireto) é bom para começar. Na fase de progressão, dá para subir para 3 séries.</li>
        <li><b>Seg/ter e qui/sex seguidos.</b> Funciona porque superior e inferior se alternam: cada região descansa 72 h até o próximo estímulo.</li>
      </ul>
      <p className="muted">As fichas são uma proposta inicial. Mostrem para um profissional de educação física e ajustem na aba Fichas.</p>
    </section>
  </>;
}
