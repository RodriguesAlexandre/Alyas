// Ponte com o Farol (app de finanças do Ale): leitura dos gastos da casa.
// Só leitura, com chave própria (FAROL_KEY) — nunca aceita a chave da casa.
// Contrato: action "financas", POST text/plain {action,key,de?,ate?} (GET também funciona).

const FAROL_TZ = 'America/Sao_Paulo';
const FAROL_PAGAMENTOS = ['Cartão de crédito', 'Cartão de débito', 'Pix', 'Dinheiro', 'Vale-alimentação', 'Outros'];
const FAROL_LUGARES = ['Supermercado', 'Sacolão', 'Açougue', 'Outros', 'iFood/delivery', 'Padaria', 'Restaurante', 'Farmácia', 'Outros fora'];

/** Rode no editor: cria a chave do Farol e mostra UMA vez no log. Rodar de novo troca a chave. */
function gerarChaveFarol() {
  const chave = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
  PropertiesService.getScriptProperties().setProperty('FAROL_KEY', chave);
  Logger.log('Chave do Farol (copie agora e cole no Farol como ALEYAS_KEY; ela não será mostrada de novo): ' + chave);
}

/** Rode no editor para cortar o acesso do Farol. */
function revogarChaveFarol() {
  PropertiesService.getScriptProperties().deleteProperty('FAROL_KEY');
  Logger.log('Chave do Farol revogada.');
}

function farolErro(erro, detalhe) { return detalhe ? { ok: false, erro: erro, detalhe: detalhe } : { ok: false, erro: erro }; }

function financas(p) {
  try {
    const chave = PropertiesService.getScriptProperties().getProperty('FAROL_KEY');
    if (!chave || !p.key || String(p.key) !== chave) return farolErro('chave_invalida');
    const hoje = Utilities.formatDate(new Date(), FAROL_TZ, 'yyyy-MM-dd');
    const re = /^\d{4}-\d{2}-\d{2}$/;
    if ((p.de && !re.test(p.de)) || (p.ate && !re.test(p.ate))) return farolErro('periodo_invalido', 'Use AAAA-MM-DD.');
    const ate = p.ate || hoje;
    const de = p.de || Utilities.formatDate(new Date(Date.parse(ate + 'T12:00:00-03:00') - 29 * 864e5), FAROL_TZ, 'yyyy-MM-dd');
    const dias = (Date.parse(ate) - Date.parse(de)) / 864e5;
    if (!(dias >= 0) || dias > 400) return farolErro('periodo_invalido', 'O período vai de 0 a 400 dias, com "de" antes de "ate".');
    const casa = lerCasa();
    if (!casa.ok) return farolErro('interno', 'Não consegui ler a planilha da casa.');
    const r = montarFinancas(casa.data || {}, de, ate);
    // Apagados de verdade (sumiram do JSON) também entram em "removidos": guardamos os ids já entregues.
    const ss = SpreadsheetApp.getActive();
    let aba = ss.getSheetByName('_farol');
    if (!aba) { aba = ss.insertSheet('_farol'); aba.getRange('A1').setValue('Ids já entregues ao Farol (não editar)'); aba.hideSheet(); }
    let vistos = {};
    try { vistos = JSON.parse(aba.getRange('A2').getValue() || '{}'); } catch (e) { vistos = {}; }
    const atuais = {};
    r.lancamentos.forEach(function (l) { atuais[l.id] = l.dia; });
    const removidos = r.removidos.slice();
    Object.keys(vistos).forEach(function (id) {
      if (!atuais[id] && removidos.indexOf(id) < 0 && vistos[id] >= de && vistos[id] <= ate) removidos.push(id);
    });
    const corte = Utilities.formatDate(new Date(Date.now() - 800 * 864e5), FAROL_TZ, 'yyyy-MM-dd');
    Object.keys(vistos).forEach(function (id) { if (vistos[id] < corte) delete vistos[id]; });
    Object.keys(atuais).forEach(function (id) { vistos[id] = atuais[id]; });
    const json = JSON.stringify(vistos);
    if (json.length < 49000) aba.getRange('A2').setValue(json);
    return {
      ok: true, versao: 1, revisao: casa.revision, geradoEm: new Date().toISOString(),
      periodo: { de: de, ate: ate }, lancamentos: r.lancamentos, removidos: removidos, resumoMensal: r.resumoMensal,
      orcamento: { mercadoMensal: Number(casa.data && casa.data.budget) || null, mercadoSemanal: null, porCategoria: (casa.data && casa.data.orcCat) || {} },
    };
  } catch (e) {
    return farolErro('interno');
  }
}

/** Puro: monta os lançamentos a partir do JSON da casa (sem chave, sem planilha). */
function montarFinancas(data, de, ate) {
  const cent = function (v) { return Math.round((Number(v) || 0) * 100); };
  const diaDe = function (iso) { const t = Date.parse(iso); return isFinite(t) ? Utilities.formatDate(new Date(t), FAROL_TZ, 'yyyy-MM-dd') : null; };
  const limpa = function (s) { return String(s || '').replace(/\d{3}\.?\d{3}\.?\d{3}-?\d{2}/g, '').replace(/\b\d{12,19}\b/g, '').replace(/\s+/g, ' ').trim().slice(0, 120); };
  const linha = function (i) { return i.lineTotal != null ? Number(i.lineTotal) : (i.price != null ? Number(i.price) * (Number(i.qty) || 1) : 0); };
  const lugarItem = function (i, h) { const l = i.lugar || h.lugar; return FAROL_LUGARES.indexOf(l) >= 0 ? l : (i.cat === 'Casa e bem-estar' ? 'Outros' : 'Supermercado'); };
  const pagamento = function (v) { return FAROL_PAGAMENTOS.indexOf(v) >= 0 ? v : null; };
  /** Divide o total por categoria em centavos; a diferença (desconto/arredondamento) vai para a maior. */
  const porCat = function (itens, totalCent) {
    const m = {};
    itens.forEach(function (i) { const c = i.cat || 'Outros'; m[c] = (m[c] || 0) + cent(linha(i)); });
    const lista = Object.keys(m).map(function (c) { return { cat: c, c: m[c] }; }).filter(function (x) { return x.c > 0; }).sort(function (a, b) { return b.c - a.c; });
    if (!lista.length) return [{ cat: 'Outros', valor: totalCent / 100 }];
    const soma = lista.reduce(function (a, x) { return a + x.c; }, 0);
    lista[0].c += totalCent - soma;
    if (lista[0].c < 0) { // desconto maior que a maior categoria: proporcional
      let resto = totalCent;
      lista.forEach(function (x, k) { x.c = k === lista.length - 1 ? resto : Math.round(x.c / soma * totalCent); if (k < lista.length - 1) resto -= x.c; });
    }
    return lista.map(function (x) { return { cat: x.cat, valor: x.c / 100 }; });
  };
  const lanc = [], removidos = [];
  (data.history || []).forEach(function (h) {
    if (!h || !h.id || !h.date) return;
    const id = 'aleyas:' + h.id, dia = diaDe(h.date);
    if (!dia || dia < de || dia > ate) return;
    if (h.archived) { removidos.push(id); return; }
    const itens = h.items || [];
    const totalCent = cent(h.total) || itens.reduce(function (a, i) { return a + cent(linha(i)); }, 0);
    if (totalCent <= 0) return;
    const lugares = {};
    itens.forEach(function (i) { const l = lugarItem(i, h); lugares[l] = (lugares[l] || 0) + linha(i); });
    const lugar = Object.keys(lugares).sort(function (a, b) { return lugares[b] - lugares[a]; })[0] || (FAROL_LUGARES.indexOf(h.lugar) >= 0 ? h.lugar : 'Supermercado');
    lanc.push({ id: id, origem: 'nota', data: h.date, dia: dia, valor: totalCent / 100, descricao: limpa(h.store) || 'Compra da casa', lugar: lugar,
      porCategoria: porCat(itens, totalCent), itens: itens.length, pagamento: pagamento(h.pagamento || h.payment), por: h.por || null });
  });
  (data.gastosFora || []).forEach(function (g) {
    if (!g || !g.id || !g.data) return;
    const id = 'aleyas:' + (/^fora/.test(g.id) ? g.id : 'fora-' + g.id), dia = diaDe(g.data);
    if (!dia || dia < de || dia > ate) return;
    const totalCent = cent(g.valor);
    if (totalCent <= 0) return;
    const cat = g.tipo === 'Farmácia' ? 'Farmácia' : g.tipo === 'Outros fora' ? 'Outros' : 'Comida pronta';
    lanc.push({ id: id, origem: 'fora', data: g.data, dia: dia, valor: totalCent / 100, descricao: limpa(g.desc || g.tipo) || 'Gasto fora', lugar: FAROL_LUGARES.indexOf(g.tipo) >= 0 ? g.tipo : 'Outros fora',
      porCategoria: [{ cat: cat, valor: totalCent / 100 }], itens: 1, pagamento: pagamento(g.pagamento), por: g.por || null });
  });
  lanc.sort(function (a, b) { return a.dia < b.dia ? 1 : a.dia > b.dia ? -1 : 0; });
  const meses = {};
  lanc.forEach(function (l) {
    const k = l.dia.slice(0, 7), m = meses[k] || (meses[k] = { mes: k, total: 0, mercado: 0, fora: 0, porCategoria: {} });
    const v = cent(l.valor);
    m.total += v; if (l.origem === 'fora') m.fora += v; else m.mercado += v;
    l.porCategoria.forEach(function (c) { m.porCategoria[c.cat] = (m.porCategoria[c.cat] || 0) + cent(c.valor); });
  });
  const resumoMensal = Object.keys(meses).sort().map(function (k) {
    const m = meses[k], pc = {};
    Object.keys(m.porCategoria).forEach(function (c) { pc[c] = m.porCategoria[c] / 100; });
    return { mes: k, total: m.total / 100, mercado: m.mercado / 100, fora: m.fora / 100, porCategoria: pc };
  });
  return { lancamentos: lanc, removidos: removidos, resumoMensal: resumoMensal };
}

/** Rode no editor: confere o que o Farol vai receber nos últimos 30 dias (só contagens e totais, sem chave). */
function testarFinancas() {
  const hoje = Utilities.formatDate(new Date(), FAROL_TZ, 'yyyy-MM-dd');
  const de = Utilities.formatDate(new Date(Date.now() - 29 * 864e5), FAROL_TZ, 'yyyy-MM-dd');
  const r = montarFinancas(lerCasa().data || {}, de, hoje);
  const soma = r.lancamentos.reduce(function (a, l) { return a + Math.round(l.valor * 100); }, 0) / 100;
  const ruins = r.lancamentos.filter(function (l) { return l.porCategoria.reduce(function (a, c) { return a + Math.round(c.valor * 100); }, 0) !== Math.round(l.valor * 100); }).length;
  Logger.log(JSON.stringify({ de: de, ate: hoje, lancamentos: r.lancamentos.length, total: soma, removidos: r.removidos.length, meses: r.resumoMensal, somaPorCategoriaErrada: ruins, exemplo: r.lancamentos[0] }));
}
