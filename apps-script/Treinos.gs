// ---------- Treinos: lembrete do dia e números do mês para o relatório ----------
const TR_TZ = 'America/Sao_Paulo';
const TR_NOME = { A: 'A · Superiores', B: 'B · Inferiores' };

function trDia(t) { return Utilities.formatDate(t, TR_TZ, 'yyyy-MM-dd'); }
function trSemana(d) { return (d.treinos && d.treinos.semana) || { '1': 'A', '2': 'B', '4': 'A', '5': 'B' }; }
function trFicha(d, dia) { return trSemana(d)[String(new Date(dia + 'T12:00:00').getDay())] || null; }

/** Gatilho de hora em hora: no horário escolhido (padrão 17h), avisa que hoje tem treino, se ninguém marcou ainda. */
function lembreteTreino() {
  const c = lerCasa(); if (!c.ok || !c.data || !c.data.treinos) return;
  const d = c.data, t = d.treinos, agora = new Date(), hoje = trDia(agora);
  const hora = Number(Utilities.formatDate(agora, TR_TZ, 'H')), alvo = t.lembreteHora != null ? t.lembreteHora : 17;
  if (hora !== alvo || hoje < (t.inicio || '')) return;
  const f = trFicha(d, hoje); if (!f) return;
  const pr = PropertiesService.getScriptProperties(); if (pr.getProperty('TREINO_AVISADO') === hoje) return;
  const foram = (t.sessoes || []).filter(function (s) { return s.d === hoje; }).map(function (s) { return s.q; });
  if (foram.indexOf('Ale') >= 0 && foram.indexOf('Yas') >= 0) return;
  pr.setProperty('TREINO_AVISADO', hoje);
  pushNotificar({ texto: 'Hoje tem treino ' + TR_NOME[f] + ' 💪 Bora juntos depois do trabalho?', aba: 'Treinos' });
}

/** Números de treino de um período, para o relatório do mês. */
function resumoTreinosMes(d, ini, fim) {
  const t = d.treinos; if (!t || !(t.sessoes || []).length) return null;
  const de = trDia(ini), ate = trDia(new Date(Math.min(fim.getTime() - 864e5, Date.now())));
  let plan = 0; for (let x = new Date(ini); trDia(x) <= ate; x = new Date(x.getTime() + 864e5)) { const s = trDia(x); if (s >= t.inicio && trFicha(d, s)) plan++; }
  const pessoas = ['Ale', 'Yas'].map(function (q) {
    const ses = t.sessoes.filter(function (s) { return s.q === q; });
    const noMes = ses.filter(function (s) { return s.d >= de && s.d <= ate; });
    const dias = {}; noMes.forEach(function (s) { dias[s.d] = 1; });
    const recs = [];
    noMes.forEach(function (s) { s.ex.forEach(function (e) {
      const kg = Math.max.apply(null, [0].concat(e.s.map(function (z) { return z.kg || 0; }))); if (!kg) return;
      const antes = Math.max.apply(null, [0].concat(ses.filter(function (x) { return x.d < de; }).reduce(function (a, x) { return a.concat(x.ex.filter(function (y) { return y.id === e.id; }).reduce(function (b, y) { return b.concat(y.s.map(function (z) { return z.kg || 0; })); }, [])); }, [])));
      if (antes > 0 && kg > antes) { const ja = recs.filter(function (r) { return r.id === e.id; })[0]; if (ja) { ja.kg = Math.max(ja.kg, kg); } else recs.push({ id: e.id, kg: kg, antes: antes }); }
    }); });
    const pesos = (t.medidas || []).filter(function (m) { return m.q === q && m.kg != null; }).sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    const pIni = pesos.filter(function (m) { return m.d < de; }).pop(), pFim = pesos.filter(function (m) { return m.d <= ate; }).pop();
    return { q: q, feitos: Object.keys(dias).length, plan: plan, recs: recs, peso: pFim ? pFim.kg : null, varPeso: pIni && pFim && pFim.d >= de ? Math.round((pFim.kg - pIni.kg) * 10) / 10 : null };
  });
  const diasAle = {}; t.sessoes.forEach(function (s) { if (s.q === 'Ale' && s.d >= de && s.d <= ate) diasAle[s.d] = 1; });
  const juntos = Object.keys(t.sessoes.filter(function (s) { return s.q === 'Yas' && diasAle[s.d]; }).reduce(function (a, s) { a[s.d] = 1; return a; }, {})).length;
  return { plan: plan, pessoas: pessoas, juntos: juntos };
}
const TR_EX_NOMES = { 'supino-maquina': 'Supino reto', 'puxada-alta': 'Puxada alta', 'remada-baixa': 'Remada baixa', 'leg-press-45': 'Leg press 45°', 'cadeira-extensora': 'Extensora', 'cadeira-flexora': 'Flexora', 'stiff-halteres': 'Stiff', 'elevacao-pelvica': 'Elevação pélvica', 'desenvolvimento-maquina': 'Desenvolvimento', 'elevacao-lateral': 'Elevação lateral', 'rosca-direta': 'Rosca direta', 'triceps-polia': 'Tríceps na polia', 'supino-inclinado-halteres': 'Supino inclinado', 'cadeira-abdutora': 'Abdutora', 'panturrilha-maquina': 'Panturrilha' };
function trNomeEx(id) { return TR_EX_NOMES[id] || String(id).replace(/^meu-/, '').replace(/-/g, ' ').replace(/^./, function (c) { return c.toUpperCase(); }); }
