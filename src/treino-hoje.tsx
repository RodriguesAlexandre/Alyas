// Cartão do Início: treino de hoje com o check dos dois, sem precisar abrir a aba Treinos.
import { Check, Dumbbell, ChevronRight, Flame } from 'lucide-react';
import { PESSOAS, NOME_FICHA, COR_FICHA, COR_PESSOA, lerTreinos, fichaDoDia, alternarPresenca, treinou, frequencia, proteinaDoDia, type Pessoa } from './treinos-logic';
import { iso } from './rituais-logic';
import { allRecipes } from './data';

export default function TreinoHoje({ data, save, busy, ready, abrir }: { data: any; save: (d: any, m?: string) => Promise<any>; busy: boolean; ready: boolean; abrir: () => void }) {
  const hoje = iso(new Date()), t = lerTreinos(data.treinos, hoje), f = fichaDoDia(t, hoje);
  const algum = PESSOAS.some(q => treinou(t, q, hoje));
  if (!data.treinos || (!f && !algum) || hoje < t.inicio) return null;
  const marcar = (q: Pessoa) => { const r = alternarPresenca(t, q, hoje); if (r.erro) { abrir(); return; } save({ ...data, treinos: r.t }, r.marcou ? `${q} treinou hoje ✓` : 'Treino desmarcado'); };
  const prot = PESSOAS.map(q => ({ q, p: proteinaDoDia(data, hoje, q, allRecipes(data)) })).filter(x => x.p);
  const seq = Math.max(...PESSOAS.map(q => frequencia(t, q, hoje).seq));
  return <section className="card tr-hoje-card">
    <div className="section-title"><div><span className="eyebrow">TREINO DE HOJE</span>
      <h2>{f ? <><span className="tr-ficha-tag" style={{ background: COR_FICHA[f] }}>{f}</span> {NOME_FICHA[f]}</> : 'Treino extra'}</h2></div>
      <button className="text-btn" onClick={abrir}><Dumbbell size={15} /> Abrir treino <ChevronRight size={15} /></button></div>
    <div className="tr-hoje-linha"><div className="tr-hoje-checks" role="group" aria-label="Quem treinou hoje">{PESSOAS.map(q => { const on = treinou(t, q, hoje); return <button key={q} className={on ? 'on' : ''} style={on ? { background: COR_PESSOA[q], borderColor: COR_PESSOA[q] } : undefined} aria-pressed={on} disabled={busy || !ready} onClick={() => marcar(q)}>{on ? <Check size={14} /> : null}{q} {on ? 'foi' : 'foi?'}</button>; })}</div>
      {seq > 0 && <span className="tr-seq"><Flame size={14} /> {seq} semana{seq > 1 ? 's' : ''} batendo a meta</span>}</div>
    {prot.length > 0 && <p className="muted">Proteína planejada no cardápio de hoje: {prot.map(x => `${x.q} ${x.p!.g} g`).join(' · ')}. Lanche antes do treino e jantar com proteína depois.</p>}
  </section>;
}
