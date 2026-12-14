// Tela de treino: um exercício por vez (ou lista), registro de cargas, treino em dupla e resumo no fim.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Plus, Minus, Repeat, Timer, X, TrendingUp, Users, PlayCircle, RotateCcw, Info, ChevronLeft, ChevronRight, Clock3, MapPin, Trophy, Send, List, Focus } from 'lucide-react';
import {
  PESSOAS, NOME_FICHA, COR_FICHA, COR_PESSOA, todosExercicios, exPorId, fichaDoDia, fase, seriesAlvo, repsAlvo, exEfetivo, ultimo, sugestao, fmtKg, compartilhados,
  gravarSessao, youtube, passoKg, cargaSugerida, resumoSessao, historicoEx, type Pessoa, type Ficha, type Treinos, type Serie, type ItemFicha, type Sessao,
} from './treinos-logic';
import { deIso } from './rituais-logic';
import Ilustra from './treino-ilustra';

type Ex = { id: string; de?: string; s: (Serie & { ok?: boolean })[] };
type Rasc = { f: Ficha; ex: Ex[]; ini?: number; obs?: string; aj?: Record<string, string> };
const COR = COR_PESSOA;
const num = (v: string) => { const n = Number(String(v).replace(',', '.')); return v.trim() === '' || !Number.isFinite(n) ? undefined : n; };
const br = (n?: number) => n == null ? '' : String(Math.round(n * 100) / 100).replace('.', ',');
const chave = (d: string, q: Pessoa) => `aleyas-treino:${d}:${q}`;
const lerLS = <T,>(k: string, pad: T): T => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : pad; } catch { return pad; } };
const gravarLS = (k: string, v: unknown) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento */ } };

function rascunhoInicial(t: Treinos, q: Pessoa, d: string, f: Ficha, maxSeries: number): Rasc {
  const salvo = lerLS<Rasc | null>(chave(d, q), null);
  if (salvo && salvo.f === f && Array.isArray(salvo.ex)) return salvo;
  const sessao = t.sessoes.find(s => s.q === q && s.d === d);
  const ex: Ex[] = t.fichas[q][f].map(it => { const ef = exEfetivo(t, it.ex); const reg = sessao?.ex.find(e => e.id === ef.id || e.de === it.ex);
    const n = Math.max(seriesAlvo(it, maxSeries), reg?.s.length || 0);
    return { id: reg?.id || ef.id, ...(reg?.de || ef.trocado ? { de: reg?.de || ef.trocado } : {}), s: Array.from({ length: n }, (_, k) => ({ ...(reg?.s[k] || {}), ok: !!reg?.s[k] })) }; });
  (sessao?.ex || []).filter(e => !ex.some(x => x.id === e.id)).forEach(e => ex.push({ id: e.id, s: e.s.map(s => ({ ...s, ok: true })) }));
  return { f, ex, obs: sessao?.obs };
}
const proximoPendente = (r: Rasc, de = 0) => { for (let k = 0; k < r.ex.length; k++) { const i = (de + k) % r.ex.length; if (r.ex[i].s.some(s => !s.ok)) return i; } return Math.min(de, r.ex.length - 1); };
const feitas = (r: Rasc) => r.ex.reduce((a, e) => a + e.s.filter(s => s.ok).length, 0);
const totalSeries = (r: Rasc) => r.ex.reduce((a, e) => a + e.s.length, 0);

function bip() { try { const C = (window as any).AudioContext || (window as any).webkitAudioContext; const c = new C(); [0, .45].forEach(t0 => { const o = c.createOscillator(), g = c.createGain(); o.connect(g); g.connect(c.destination); o.frequency.value = 880; g.gain.value = .18; o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + .25); }); setTimeout(() => c.close(), 1200); } catch { /* sem áudio */ } }
function avisarFimDescanso(q: Pessoa) {
  bip(); try { navigator.vibrate?.([300, 120, 300, 120, 300]); } catch { /* */ }
  if (typeof document !== 'undefined' && document.hidden && 'Notification' in window && Notification.permission === 'granted')
    navigator.serviceWorker?.ready.then(r => r.showNotification('Descanso acabou', { body: `Bora, próxima série ${q === 'Yas' ? 'da' : 'do'} ${q}!`, tag: 'aleyas-descanso', icon: 'icon-192.png' })).catch(() => {});
}

export default function TreinoSessao({ t, hoje, dia, setDia, pessoa, busy, gravar }: { t: Treinos; hoje: string; dia: string; setDia: (d: string) => void; pessoa: Pessoa; busy: boolean; gravar: (t: Treinos, m: string) => Promise<any> }) {
  const fz = fase(t, dia, pessoa), fzQ = (q: Pessoa) => fase(t, dia, q);
  const existe = (q: Pessoa) => t.sessoes.find(s => s.q === q && s.d === dia);
  const [f, setF] = useState<Ficha>(() => { const e = existe(pessoa); return (e && e.f !== 'L' ? e.f : null) || fichaDoDia(t, dia) || 'A'; });
  const [quem, setQuem] = useState<Pessoa[]>(() => { const l = lerLS<Pessoa[]>('aleyas-treino-quem', ['Ale', 'Yas']).filter(q => PESSOAS.includes(q)); return l.length ? (l.includes(pessoa) ? l : [...l, pessoa]) : [pessoa]; });
  const [ativo, setAtivo] = useState<Pessoa>(pessoa);
  const [rasc, setRasc] = useState<Record<Pessoa, Rasc>>(() => ({ Ale: rascunhoInicial(t, 'Ale', dia, f, fzQ('Ale').maxSeries), Yas: rascunhoInicial(t, 'Yas', dia, f, fzQ('Yas').maxSeries) }));
  const [idx, setIdx] = useState<Record<Pessoa, number>>(() => ({ Ale: proximoPendente(rasc.Ale), Yas: proximoPendente(rasc.Yas) }));
  const [modo, setModo] = useState<'foco' | 'lista'>(() => lerLS('aleyas-treino-modo', 'foco'));
  const [timers, setTimers] = useState<Partial<Record<Pessoa, { fim: number; total: number }>>>({});
  const [vez, setVez] = useState('');
  const [resumo, setResumo] = useState<{ q: Pessoa; r: ReturnType<typeof resumoSessao> }[] | null>(null);
  useEffect(() => { const n = { Ale: rascunhoInicial(t, 'Ale', dia, f, fzQ('Ale').maxSeries), Yas: rascunhoInicial(t, 'Yas', dia, f, fzQ('Yas').maxSeries) }; setRasc(n); setIdx({ Ale: proximoPendente(n.Ale), Yas: proximoPendente(n.Yas) }); }, [f, dia]); // eslint-disable-line
  useEffect(() => { gravarLS('aleyas-treino-quem', quem); if (!quem.includes(ativo)) setAtivo(quem[0]); }, [quem]); // eslint-disable-line
  useEffect(() => { gravarLS('aleyas-treino-modo', modo); }, [modo]);
  // Tela acesa durante o treino
  useEffect(() => {
    let lock: any = null, vivo = true;
    const pedir = async () => { try { if (vivo && document.visibilityState === 'visible') lock = await (navigator as any).wakeLock?.request('screen'); } catch { /* sem suporte */ } };
    pedir(); document.addEventListener('visibilitychange', pedir);
    return () => { vivo = false; document.removeEventListener('visibilitychange', pedir); try { lock?.release(); } catch { /* */ } };
  }, []);

  const mudar = (q: Pessoa, r: Rasc) => { setRasc(x => ({ ...x, [q]: r })); gravarLS(chave(dia, q), r); };
  const itemDe = (q: Pessoa, e: Ex): ItemFicha => t.fichas[q][f].find(it => it.ex === (e.de || e.id)) || { ex: e.id, s: e.s.length, r: '12' };
  const shared = useMemo(() => compartilhados(t, f), [t, f]);
  const dupla = quem.length > 1;

  const setCampo = (q: Pessoa, i: number, k: number, campo: 'kg' | 'r', v: number | undefined) => {
    const r = rasc[q]; mudar(q, { ...r, ex: r.ex.map((e, j) => j !== i ? e : { ...e, s: e.s.map((s, m) => m !== k ? s : { ...s, [campo]: campo === 'r' && v != null ? Math.max(0, Math.round(v)) : v != null ? Math.max(0, Math.round(v * 100) / 100) : undefined }) }) });
  };
  const padraoKg = (q: Pessoa, i: number, k: number) => { const e = rasc[q].ex[i]; return [...e.s.slice(0, k)].reverse().find(x => x.kg != null)?.kg ?? cargaSugerida(t, q, itemDe(q, e), e.id, dia, fzQ(q).maxSeries, k); };
  const padraoReps = (q: Pessoa, i: number) => repsAlvo(itemDe(q, rasc[q].ex[i]).r);
  const bump = (q: Pessoa, i: number, k: number, campo: 'kg' | 'r', sinal: 1 | -1) => {
    const e = rasc[q].ex[i], s = e.s[k];
    const base = campo === 'kg' ? (s.kg ?? padraoKg(q, i, k) ?? 0) : (s.r ?? padraoReps(q, i));
    setCampo(q, i, k, campo, base + sinal * (campo === 'kg' ? passoKg(exPorId(t, e.id)) : 1));
  };
  const concluirSerie = (q: Pessoa, i: number, k: number) => {
    const r = rasc[q], e = r.ex[i], s = e.s[k], marca = !s.ok, ex = exPorId(t, e.id);
    const kg = ex.peso ? s.kg : s.kg ?? padraoKg(q, i, k), reps = s.r ?? padraoReps(q, i);
    const nr: Rasc = { ...r, ini: r.ini || Date.now(), ex: r.ex.map((x, j) => j !== i ? x : { ...x, s: x.s.map((y, m) => m !== k ? y : marca ? { ...y, kg, r: reps, ok: true } : { ...y, ok: false }) }) };
    mudar(q, nr);
    if (!marca) return;
    const seg = ex.exigente ? 120 : 90; setTimers(x => ({ ...x, [q]: { fim: Date.now() + seg * 1000, total: seg } }));
    const terminou = nr.ex[i].s.every(y => y.ok);
    if (terminou) setIdx(x => ({ ...x, [q]: proximoPendente(nr, i + 1) }));
    const outro = quem.find(x => x !== q);
    if (outro) {
      const j = rasc[outro].ex.findIndex(x => x.id === e.id && x.s.some(y => !y.ok));
      if (j >= 0) { setAtivo(outro); setIdx(x => ({ ...x, [outro]: j })); setVez(`Vez ${outro === 'Yas' ? 'da' : 'do'} ${outro} · ${ex.nome}`); return; }
      const jo = idx[outro]; if (rasc[outro].ex[jo]?.s.some(y => !y.ok) && !terminou) { setVez(''); return; }
    }
    setVez(terminou && !nr.ex.some(x => x.s.some(y => !y.ok)) ? 'Última série feita! Toque em Concluir treino.' : '');
  };
  const series = (q: Pessoa, i: number, d: 1 | -1) => { const r = rasc[q]; mudar(q, { ...r, ex: r.ex.map((x, j) => j !== i ? x : { ...x, s: d > 0 ? [...x.s, {}] : x.s.slice(0, -1) }) }); };
  const ocupado = (q: Pessoa, i: number) => { const r = rasc[q], l = [...r.ex]; const [x] = l.splice(i, 1); l.push(x); const nr = { ...r, ex: l }; mudar(q, nr); setIdx(v => ({ ...v, [q]: proximoPendente(nr, i) })); setVez(`${exPorId(t, x.id).nome} foi para o fim da fila.`); };
  const trocar = (q: Pessoa, i: number, novo: string, naFicha: boolean) => {
    const r = rasc[q], e = r.ex[i], orig = e.de || e.id;
    mudar(q, { ...r, ex: r.ex.map((x, j) => j !== i ? x : { id: novo, ...(novo !== orig ? { de: orig } : {}), s: x.s.map(() => ({})) }) });
    if (naFicha) gravar({ ...t, fichas: { ...t.fichas, [q]: { ...t.fichas[q], [f]: t.fichas[q][f].map(it => it.ex === orig ? { ...it, ex: novo } : it) } } }, `Ficha ${f} de ${q}: ${exPorId(t, novo).nome}`);
  };
  const setAjuste = (q: Pessoa, exId: string, v: string) => { const r = rasc[q]; mudar(q, { ...r, aj: { ...(r.aj || {}), [exId]: v.slice(0, 80) } }); };
  const ajusteDe = (q: Pessoa, exId: string) => rasc[q].aj?.[exId] ?? t.ajustes?.[q]?.[exId] ?? '';

  const concluir = async () => {
    let n = t; const salvos: { q: Pessoa; s: Sessao }[] = []; const aj = { ...(t.ajustes || {}) } as NonNullable<Treinos['ajustes']>;
    for (const q of quem) {
      const r = rasc[q], ant = existe(q), dur = r.ini ? Math.min(600, Math.round((Date.now() - r.ini) / 60000)) : ant?.dur;
      const s: Sessao = { id: `${q}-${dia}`, d: dia, q, f, ac: t.academia, ...(r.obs ? { obs: r.obs.slice(0, 300) } : {}), ...(dur ? { dur } : {}),
        ex: r.ex.map(e => ({ id: e.id, ...(e.de ? { de: e.de } : {}), s: e.s.filter(x => x.ok || x.kg != null || x.r != null).map(x => ({ ...(x.kg != null ? { kg: x.kg } : {}), ...(x.r != null ? { r: x.r } : {}) })) })) };
      n = gravarSessao(n, s); salvos.push({ q, s });
      if (r.aj) aj[q] = Object.fromEntries(Object.entries({ ...(aj[q] || {}), ...r.aj }).filter(([, v]) => v.trim()));
    }
    n = { ...n, ajustes: aj };
    const ok = await gravar(n, `${quem.join(' e ')} ${quem.length > 1 ? 'concluíram' : 'concluiu'} o treino ${f} (${NOME_FICHA[f]}) 💪`);
    if (ok === false) return;
    quem.forEach(q => gravarLS(chave(dia, q), null));
    setTimers({}); setResumo(salvos.map(({ q, s }) => ({ q, r: resumoSessao(t, gravarSessao(t, s).sessoes.find(x => x.q === q && x.d === dia)!) })));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (resumo) return <Resumo resumo={resumo} f={f} dia={dia} onFechar={() => setResumo(null)} />;
  const r = rasc[ativo], i = Math.min(idx[ativo], r.ex.length - 1), outroDe = (q: Pessoa): Pessoa => q === 'Ale' ? 'Yas' : 'Ale';
  const ehDescanso = !fichaDoDia(t, dia);

  const cartao = (q: Pessoa, j: number, foco: boolean) => <ExCard key={q + j} t={t} q={q} r={rasc[q]} i={j} item={itemDe(q, rasc[q].ex[j])} dia={dia} fz={fzQ(q)} foco={foco} junto={shared.has(rasc[q].ex[j].id) && dupla ? outroDe(q) : null}
    ajuste={ajusteDe(q, rasc[q].ex[j].id)} onAjuste={v => setAjuste(q, rasc[q].ex[j].id, v)} padraoKg={k => padraoKg(q, j, k)} padraoReps={() => padraoReps(q, j)}
    onCampo={(k, c, v) => setCampo(q, j, k, c, v)} onBump={(k, c, s) => bump(q, j, k, c, s)} onSerie={k => concluirSerie(q, j, k)} onSeries={d => series(q, j, d)}
    onOcupado={() => ocupado(q, j)} onTrocar={(novo, naFicha) => trocar(q, j, novo, naFicha)} />;

  return <>
    <section className="card tr-treino">
      <div className="tr-treino-topo">
        <div className="tr-quem-treina" role="group" aria-label="Quem treina hoje"><small>Quem treina</small>{PESSOAS.map(q => { const on = quem.includes(q); return <button key={q} aria-pressed={on} className={on ? 'on' : ''} style={on ? { background: COR[q], borderColor: COR[q] } : undefined} onClick={() => setQuem(on ? (quem.length > 1 ? quem.filter(x => x !== q) : quem) : PESSOAS.filter(x => x === q || quem.includes(x)))}>{on ? <Check size={13} /> : null}{q}</button>; })}</div>
        <div className="chips tr-fichas-sel" role="group" aria-label="Ficha">{(['A', 'B'] as Ficha[]).map(x => <button key={x} className={f === x ? 'selected' : ''} style={f === x ? { background: COR_FICHA[x], borderColor: COR_FICHA[x] } : undefined} aria-pressed={f === x} onClick={() => setF(x)}>{x} · {NOME_FICHA[x]}</button>)}</div>
        <label className="tr-data">Dia <input type="date" value={dia} max={hoje} onChange={e => e.target.value && setDia(e.target.value)} /></label>
        <div className="tr-modo" role="group" aria-label="Visualização"><button aria-pressed={modo === 'foco'} className={modo === 'foco' ? 'on' : ''} onClick={() => setModo('foco')}><Focus size={14} /> Um por vez</button><button aria-pressed={modo === 'lista'} className={modo === 'lista' ? 'on' : ''} onClick={() => setModo('lista')}><List size={14} /> Lista</button></div>
      </div>
      {ehDescanso && <p className="tr-aviso">Hoje seria folga: este treino conta como extra (ou reposição).</p>}
      <details className={'tr-fase f' + Math.min(4, Math.max(1, Math.ceil(fz.sem / 2)))}><summary><Info size={15} /> <b>{fz.sem >= 1 ? `Semana ${fz.sem} · ${fz.nome}` : fz.nome}</b> · {fz.rir} reps sobrando</summary><span> {fz.sem <= 2 ? `Carga leve a moderada, 3–4 repetições sobrando e nada de falha. Séries nesta fase: ${quem.map(q => `${q} ${fzQ(q).maxSeries}`).join(', ')}.` : fz.texto}</span></details>
      {dupla && <div className="tr-vez-pessoas">{quem.map(q => { const rr = rasc[q]; return <button key={q} className={ativo === q ? 'on' : ''} style={{ ['--c' as any]: COR[q] }} aria-pressed={ativo === q} onClick={() => { setAtivo(q); setVez(''); }}>
        <b>{q}</b><span>{feitas(rr)}/{totalSeries(rr)} séries</span><i><em style={{ width: (totalSeries(rr) ? feitas(rr) / totalSeries(rr) * 100 : 0) + '%' }} /></i></button>; })}</div>}
      {!dupla && <div className="tr-progresso" aria-label={`${feitas(r)} de ${totalSeries(r)} séries feitas`}><i style={{ width: (totalSeries(r) ? feitas(r) / totalSeries(r) * 100 : 0) + '%' }} /><span>{feitas(r)}/{totalSeries(r)} séries</span></div>}
      {vez && <p className="tr-vez" role="status"><Users size={15} /> {vez}</p>}
      {existe(ativo) && <p className="muted tr-ja">Treino {ativo === 'Yas' ? 'da' : 'do'} {ativo} já registrado neste dia. Ajuste o que quiser e salve de novo.</p>}

      {modo === 'foco' ? <>
        <div className="tr-dots" role="tablist" aria-label="Exercícios">{r.ex.map((e, j) => { const ok = e.s.every(s => s.ok), parcial = e.s.some(s => s.ok); return <button key={j} role="tab" aria-selected={j === i} aria-label={`${j + 1}. ${exPorId(t, e.id).nome}${ok ? ' (feito)' : ''}`} className={(j === i ? 'atual ' : '') + (ok ? 'ok' : parcial ? 'meio' : '')} onClick={() => setIdx(x => ({ ...x, [ativo]: j }))} />; })}<small>{i + 1} de {r.ex.length}</small></div>
        {r.ex.length > 0 && cartao(ativo, i, true)}
        <div className="tr-nav-ex">
          <button className="secondary" disabled={i === 0} onClick={() => setIdx(x => ({ ...x, [ativo]: i - 1 }))}><ChevronLeft size={18} /> Anterior</button>
          <button className="secondary" disabled={i >= r.ex.length - 1} onClick={() => setIdx(x => ({ ...x, [ativo]: i + 1 }))}>Próximo <ChevronRight size={18} /></button>
        </div>
      </> : <ol className="tr-exs">{r.ex.map((_, j) => cartao(ativo, j, false))}</ol>}

      <details className="tr-obs-det"><summary>Observações {r.obs ? '✓' : ''}</summary><textarea rows={2} maxLength={300} placeholder="Como foi? Dor, aparelho ocupado, energia…" value={r.obs || ''} onChange={e => mudar(ativo, { ...r, obs: e.target.value })} /></details>
      <div className="tr-fim">
        <button className="primary full" disabled={busy} onClick={concluir}><Check size={18} /> {quem.every(q => existe(q)) ? 'Salvar alterações' : dupla ? 'Concluir treino dos dois' : `Concluir treino ${ativo === 'Yas' ? 'da' : 'do'} ${ativo}`}</button>
        <button className="text-btn" onClick={() => { quem.forEach(q => gravarLS(chave(dia, q), null)); const n = { Ale: rascunhoInicial(t, 'Ale', dia, f, fzQ('Ale').maxSeries), Yas: rascunhoInicial(t, 'Yas', dia, f, fzQ('Yas').maxSeries) }; setRasc(n); setIdx({ Ale: proximoPendente(n.Ale), Yas: proximoPendente(n.Yas) }); }}><RotateCcw size={14} /> Recomeçar</button>
      </div>
    </section>
    {Object.keys(timers).length > 0 && <Descansos timers={timers} ativo={ativo} onAjustar={(q, s) => setTimers(x => ({ ...x, [q]: { fim: Date.now() + s * 1000, total: s } }))} onFechar={q => setTimers(x => { const n = { ...x }; delete n[q]; return n; })} />}
  </>;
}

function ExCard(p: { t: Treinos; q: Pessoa; r: Rasc; i: number; item: ItemFicha; dia: string; fz: ReturnType<typeof fase>; foco: boolean; junto: Pessoa | null; ajuste: string; onAjuste: (v: string) => void;
  padraoKg: (k: number) => number | undefined; padraoReps: () => number; onCampo: (k: number, c: 'kg' | 'r', v: number | undefined) => void; onBump: (k: number, c: 'kg' | 'r', s: 1 | -1) => void;
  onSerie: (k: number) => void; onSeries: (d: 1 | -1) => void; onOcupado: () => void; onTrocar: (novo: string, naFicha: boolean) => void }) {
  const { t, q, r, i, item, dia, fz, foco } = p;
  const e = r.ex[i], ex = exPorId(t, e.id), u = ultimo(t, q, e.id, dia), sug = sugestao(t, q, item, e.id, dia, fz.maxSeries);
  const [aba, setAba] = useState<'' | 'trocar' | 'dica' | 'hist' | 'ajuste'>('');
  useEffect(() => { setAba(''); }, [e.id, q]);
  const alts = [...new Set([...(exPorId(t, e.de || e.id).alt || []), e.de || e.id, ...(ex.alt || [])])].filter(a => a !== e.id);
  const semPeso = ex.peso === 'corpo' || ex.peso === 'tempo';
  const hist = aba === 'hist' ? historicoEx(t, q, e.id, 5) : [];
  const Tag = foco ? 'div' : 'li';
  return <Tag className={'tr-ex' + (foco ? ' foco' : '') + (e.s.every(s => s.ok) ? ' feito' : '')} style={{ ['--cf' as any]: COR_FICHA[r.f] }}>
    <div className="tr-ex-cab">
      {foco ? <Ilustra id={e.id} grupo={ex.grupo} cor={COR[q]} tam={64} /> : <span className="tr-num">{i + 1}</span>}
      <div className="tr-ex-tit">
        <button className="tr-ex-nome" aria-expanded={aba === 'hist'} onClick={() => setAba(aba === 'hist' ? '' : 'hist')}><h3>{ex.nome}</h3></button>
        <small>{ex.grupo}{ex.sec?.length ? ' · ' + ex.sec.join(', ') : ''} · <b>{seriesAlvo(item, fz.maxSeries)}×{item.r}</b>{fz.maxSeries < item.s ? ` (ficha: ${item.s})` : ''}</small>
        <div className="tr-tags">{p.junto && <span className="tr-tag junto"><Users size={12} /> revezar com {p.junto}</span>}{e.de && <span className="tr-tag troca">no lugar de {exPorId(t, e.de).nome}</span>}</div>
      </div>
    </div>
    <button className={'tr-ajuste' + (p.ajuste ? ' tem' : '')} onClick={() => setAba(aba === 'ajuste' ? '' : 'ajuste')}><MapPin size={13} /> {p.ajuste ? p.ajuste : 'Anotar ajuste do aparelho (banco, pegada…)'}</button>
    {aba === 'ajuste' && <div className="tr-painel"><label>Ajuste {q === 'Yas' ? 'da' : 'do'} {q} neste aparelho<input autoFocus maxLength={80} value={p.ajuste} placeholder="Ex.: banco no 4, pegada larga" onChange={ev => p.onAjuste(ev.target.value)} onKeyDown={ev => ev.key === 'Enter' && setAba('')} /></label><small>Fica salvo quando concluir o treino.</small></div>}
    <p className={'tr-sug ' + sug.tipo}>{sug.tipo === 'subir' ? <TrendingUp size={14} /> : null}{u ? <>Última ({deIso(u.d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'numeric' })}): {u.s.map(s => (s.kg != null ? br(s.kg) + '×' : '') + (s.r ?? '?')).join('  ')}. </> : null}{sug.texto}</p>
    {aba === 'hist' && <div className="tr-painel"><b>Últimos treinos</b>{hist.length ? <ul className="tr-hist">{hist.map(h => <li key={h.d}><span>{deIso(h.d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}</span><span>{h.s.map(s => (s.kg != null ? br(s.kg) + 'kg×' : '') + (s.r ?? '?')).join(' · ')}</span></li>)}</ul> : <p className="muted">Ainda sem registros deste exercício.</p>}</div>}
    <div className="tr-series">{e.s.map((s, k) => { const pk = p.padraoKg(k), pr = p.padraoReps();
      return <div key={k} className={'tr-serie' + (s.ok ? ' ok' : '') + (semPeso ? ' sem-peso' : '')}>
        <span>{k + 1}ª</span>
        {!semPeso && <div className="tr-campo"><button aria-label={`Menos carga na série ${k + 1}`} onClick={() => p.onBump(k, 'kg', -1)}>−</button><input inputMode="decimal" aria-label={`Carga da série ${k + 1} (kg)`} placeholder={pk != null ? br(pk) : 'kg'} value={br(s.kg)} onChange={ev => p.onCampo(k, 'kg', num(ev.target.value))} /><button aria-label={`Mais carga na série ${k + 1}`} onClick={() => p.onBump(k, 'kg', 1)}>+</button><em>kg</em></div>}
        <div className="tr-campo"><button aria-label={`Menos repetições na série ${k + 1}`} onClick={() => p.onBump(k, 'r', -1)}>−</button><input inputMode="numeric" aria-label={`Repetições da série ${k + 1}`} placeholder={String(pr)} value={s.r ?? ''} onChange={ev => p.onCampo(k, 'r', num(ev.target.value))} /><button aria-label={`Mais repetições na série ${k + 1}`} onClick={() => p.onBump(k, 'r', 1)}>+</button><em>{ex.peso === 'tempo' ? 'seg' : 'reps'}</em></div>
        <button className="tr-ok" aria-pressed={!!s.ok} aria-label={`${s.ok ? 'Desmarcar' : 'Concluir'} série ${k + 1}`} onClick={() => p.onSerie(k)}><Check size={22} /></button>
      </div>; })}</div>
    <div className="tr-ex-acoes">
      <button className="text-btn" aria-expanded={aba === 'trocar'} onClick={() => setAba(aba === 'trocar' ? '' : 'trocar')}><Repeat size={14} /> Trocar</button>
      <button className="text-btn" onClick={p.onOcupado}><Clock3 size={14} /> Ocupado, faço depois</button>
      <button className="text-btn" aria-expanded={aba === 'dica'} onClick={() => setAba(aba === 'dica' ? '' : 'dica')}><PlayCircle size={14} /> Como fazer</button>
      <span className="tr-series-ctrl"><button className="text-btn" aria-label="Uma série a mais" onClick={() => p.onSeries(1)}><Plus size={14} /> série</button>{e.s.length > 1 && <button className="text-btn" aria-label="Uma série a menos" onClick={() => p.onSeries(-1)}><Minus size={14} /></button>}</span>
    </div>
    {aba === 'trocar' && <div className="tr-painel"><small>Aparelho ocupado ou sem ele aqui? Troque por:</small>
      <div className="chips">{alts.map(a => <button key={a} onClick={() => { p.onTrocar(a, false); setAba(''); }}>{exPorId(t, a).nome}</button>)}
        <select aria-label="Outro exercício do mesmo grupo" value="" onChange={ev => { if (ev.target.value) { p.onTrocar(ev.target.value, false); setAba(''); } }}><option value="">Outro de {ex.grupo}…</option>{todosExercicios(t).filter(x => x.grupo === ex.grupo && x.id !== e.id).map(x => <option key={x.id} value={x.id}>{x.nome}</option>)}</select></div>
      {e.de && <button className="text-btn" onClick={() => { p.onTrocar(e.id, true); setAba(''); }}>Usar {ex.nome} sempre na ficha {r.f}</button>}</div>}
    {aba === 'dica' && <div className="tr-painel tr-dica"><Ilustra id={e.id} grupo={ex.grupo} cor={COR[q]} tam={88} /><div><p>{ex.dica || 'Movimento controlado, amplitude completa e sem dor nas articulações.'}</p><p className="muted">Aparelho: {ex.equip || '—'}</p><a href={youtube(ex.nome)} target="_blank" rel="noopener noreferrer">Ver vídeos de execução ↗</a></div></div>}
  </Tag>;
}

function Descansos({ timers, ativo, onAjustar, onFechar }: { timers: Partial<Record<Pessoa, { fim: number; total: number }>>; ativo: Pessoa; onAjustar: (q: Pessoa, s: number) => void; onFechar: (q: Pessoa) => void }) {
  const [agora, setAgora] = useState(Date.now()); const avisados = useRef<Record<string, boolean>>({});
  useEffect(() => { const it = setInterval(() => setAgora(Date.now()), 250); return () => clearInterval(it); }, []);
  const lista = (Object.entries(timers) as [Pessoa, { fim: number; total: number }][]);
  useEffect(() => { lista.forEach(([q, tm]) => { const k = q + tm.fim; if (agora >= tm.fim && !avisados.current[k]) { avisados.current[k] = true; avisarFimDescanso(q); } }); }, [agora]); // eslint-disable-line
  const principal = lista.find(([q]) => q === ativo) || lista[0];
  return <div className="tr-descanso-wrap" role="timer" aria-live="polite">{lista.map(([q, tm]) => { const resta = Math.max(0, Math.ceil((tm.fim - agora) / 1000)); return <div key={q} className={'tr-descanso' + (resta === 0 ? ' pronto' : '')} style={{ ['--c' as any]: COR[q] }}>
    <Timer size={17} /><span className="tr-desc-q">{q}</span><b>{resta === 0 ? 'Bora!' : `${Math.floor(resta / 60)}:${String(resta % 60).padStart(2, '0')}`}</b>
    {principal?.[0] === q && [60, 90, 120, 180].map(s => <button key={s} onClick={() => onAjustar(q, s)} aria-label={`Descanso de ${s} segundos para ${q}`}>{s}</button>)}
    <button aria-label={`Fechar cronômetro de ${q}`} onClick={() => onFechar(q)}><X size={15} /></button>
    <span className="tr-descanso-barra"><i style={{ width: (1 - resta / tm.total) * 100 + '%' }} /></span>
  </div>; })}</div>;
}

function Resumo({ resumo, f, dia, onFechar }: { resumo: { q: Pessoa; r: ReturnType<typeof resumoSessao> }[]; f: Ficha; dia: string; onFechar: () => void }) {
  const texto = `💪 Treino ${f} (${NOME_FICHA[f]}) · ${deIso(dia).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}\n` + resumo.map(({ q, r }) =>
    `${q}: ${r.series} séries${r.volume ? `, ${r.volume.toLocaleString('pt-BR')} kg levantados` : ''}${r.dur ? `, ${r.dur} min` : ''}` + (r.recordes.length ? `\n🏆 ${r.recordes.map(x => `${x.nome} ${fmtKg(x.kg)}`).join(', ')}` : '') + (r.ganho ? `\n📈 ${r.ganho.nome} +${br(r.ganho.mais)} kg em um mês` : '')).join('\n');
  return <section className="card tr-resumo">
    <span className="eyebrow">TREINO CONCLUÍDO · {deIso(dia).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase()}</span>
    <h2>Mandaram bem! Treino {f} · {NOME_FICHA[f]}</h2>
    <div className="tr-resumo-grid">{resumo.map(({ q, r }) => <div key={q} className="tr-resumo-p" style={{ borderTopColor: COR[q] }}>
      <h3>{q}</h3>
      <dl><div><dt>Séries</dt><dd>{r.series}</dd></div><div><dt>Duração</dt><dd>{r.dur ? r.dur + ' min' : '—'}</dd></div><div><dt>Volume</dt><dd>{r.volume ? r.volume.toLocaleString('pt-BR') + ' kg' : '—'}</dd></div></dl>
      {r.recordes.map(x => <p key={x.id} className="tr-rec"><Trophy size={14} /> Recorde: {x.nome} <b>{fmtKg(x.kg)}</b> <small>(antes {fmtKg(x.antes)})</small></p>)}
      {r.ganho && <p className="tr-ganho"><TrendingUp size={14} /> {r.ganho.nome}: <b>+{br(r.ganho.mais)} kg</b> desde o mês passado</p>}
      {!r.recordes.length && !r.ganho && <p className="muted">Constância é o que faz crescer. Próximo treino, tentem bater as repetições da ficha.</p>}
    </div>)}</div>
    <div className="tr-resumo-acoes"><a className="primary" href={'https://wa.me/?text=' + encodeURIComponent(texto)} target="_blank" rel="noopener noreferrer"><Send size={16} /> Mandar no WhatsApp</a><button className="secondary" onClick={onFechar}>Fechar</button></div>
  </section>;
}

