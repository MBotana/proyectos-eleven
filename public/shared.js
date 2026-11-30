// Proyectos Eleven — datos y reglas compartidas entre el servidor y la app.

/** Estados de tarea de Link Building, en el orden en que avanza en AppSheet (lista oficial de Eleven, 29/11/2026).
 *  Después vienen las variantes de "Backlink Publicado" y otras marcas que AppSheet también muestra como estado. */
export const ESTADOS_LB_OFICIALES = ['Iniciación', 'Gestión de Backlink', 'Revisión y Validación', 'Para Enviar', 'Enviado a Medio', 'Revisión de Backlink', 'Backlink Publicado', 'Backlink Publicado - Sin Pago'];
export const ESTADOS_LB = [...ESTADOS_LB_OFICIALES, 'Backlink Publicado - MANUAL_INDEX', 'Backlink Publicado - REQUIERE ESQUEMA PRECIOS', 'FLAG NO_EDITION_DOC', 'No Iniciado', 'Cerrado', 'Anulado'];
/** AppSheet dice "Backlink Publicado" (cualquier variante) o Cerrado. Así cuenta las entregas el reporte de seguimiento. */
export const esPublicado = (e) => /^Backlink Publicado/.test(e || '') || e === 'Cerrado';
/** Publicado pero sin pagar: el estado lo dice, o la tarea tiene el botón «Ingresar información de Pago» en AppSheet (sin_pago). */
export const sinPago = (t) => !!t && t.estado !== 'Cerrado' && esPublicado(t.estado) && (t.estado === 'Backlink Publicado - Sin Pago' || Number(t.sin_pago) === 1);
/** Link que cuenta como hecho para el objetivo: publicado y con el pago resuelto. */
export const cuentaPublicado = (t) => !!t && esPublicado(t.estado) && !sinPago(t);
/** Fuera de la lista de activas (como en AppSheet). */
export const esCerradoLB = (e) => e === 'Cerrado' || e === 'Anulado';
/** Compatibilidad: objeto con .has() para el resto del código. */
export const PUBLICADOS = { has: esPublicado };
/** Estados de la negociación con el medio. */
export const ESTADOS_NEG = ['', 'Solicitado', 'En Negociación', 'Acuerdo Alcanzado', 'Acuerdo Vencido', 'Acuerdo Agotado', 'Cerrado'];
/** Estados de redacción vistos en AppSheet (Gestión Content → Tasks). "Pendiente" = creada acá, todavía no cargada en AppSheet. */
export const ESTADOS_RED = ['Pendiente', 'Revisión General', 'Entrega', 'Entrega - REQUIERE ESQUEMA PRECIOS', 'Para CMS', 'Para CMS - REQUIERE ESQUEMA PRECIOS', 'Cerrado'];
export const esCerradoRED = (e) => e === 'Cerrado' || e === 'Anulado';
/** Tu usuario en AppSheet. */
export const YO = 'Martín Botana';
export const PRIORIDADES = ['Baja', 'Normal', 'Alta'];
export const MONEDAS = ['USD', 'ARS', 'EUR'];
export const TIPOS_SERVICIO = ['Intervalo métrica 21-40', 'Intervalo métrica 41-60'];

/** Tipos de tarea de la planilla de horas, por tipo de proyecto. */
export const TAREAS = {
  LIN: ['A - Creación de links', 'B - Gestión de proyecto de LB'],
  RED: ['A - Redacción manual', 'B - Redacción automatizada', 'C - Carga manual pieza en CMS'],
};

/** Proyectos habilitados en AppSheet (verificado el 2026-11-20). Los de la planilla que no están en AppSheet quedan afuera (XUB-RED-1).
 *  Parámetros tomados de "Parámetros del Proyecto" en Gestión Link Building. */
export const SEED_VERSION = 2;
export const PROYECTOS_INICIALES = [
  { code: 'GAL-LIN-1', cliente: 'Galicia Seguros', tipo: 'LIN', params: { drMin: 20, trafMin: 500, precioMaxUSD: 100, repDias: 90, palabrasMin: 500, dominio: 'answerseguros.com.ar', paises: 'Argentina', servicio: 'Intervalo métrica 21-40' } },
  { code: 'GAL-RED-1', cliente: 'Galicia Seguros', tipo: 'RED', params: {} },
  { code: 'LAV-LIN-4', cliente: 'LaVirginia', tipo: 'LIN', params: { drMin: 21, trafMin: 300, precioMaxUSD: null, repDias: 90, palabrasMin: 500, dominio: 'alicante.com.ar', paises: 'Argentina', servicio: 'Intervalo métrica 21-40' } },
  { code: 'LAV-RED-5', cliente: 'LaVirginia', tipo: 'RED', params: {} },
  { code: 'NAV-LIN-5', cliente: 'Nave', tipo: 'LIN', params: { drMin: 1, trafMin: 300, precioMaxUSD: null, repDias: 90, palabrasMin: 500, dominio: 'navenegocios.ar', paises: 'Argentina', servicio: 'Intervalo métrica 21-40' } },
  { code: 'NAV-RED-5', cliente: 'Nave', tipo: 'RED', params: {} },
  { code: 'OMI-LIN-1', cliente: 'Omint', tipo: 'LIN', params: { drMin: 41, trafMin: 300, precioMaxUSD: null, repDias: 90, palabrasMin: 500, dominio: 'omint.com.ar', paises: 'Argentina', servicio: 'Intervalo métrica 41-60' } },
  { code: 'OMI-RED-2', cliente: 'Omint', tipo: 'RED', params: {} },
  { code: 'TEL-LIN-2', cliente: 'Telecom', tipo: 'LIN', params: { drMin: 20, trafMin: 1000, precioMaxUSD: 100, repDias: 60, palabrasMin: 800, dominio: 'personal.com.ar', paises: 'Argentina', servicio: 'Intervalo métrica 21-40' } },
  { code: 'TEL-RED-2', cliente: 'Telecom', tipo: 'RED', params: {} },
  { code: 'XUB-LIN-1', cliente: 'Xubio', tipo: 'LIN', params: { drMin: 21, trafMin: 300, precioMaxUSD: null, repDias: 90, palabrasMin: 500, dominio: 'xubio.com/ar', paises: 'Argentina, Colombia', servicio: 'Intervalo métrica 21-40' } },
  { code: 'XUB-LIN-2', cliente: 'Xubio', tipo: 'LIN', params: { drMin: 21, trafMin: 300, precioMaxUSD: null, repDias: 90, palabrasMin: 500, dominio: 'xubio.com/co', paises: 'Colombia', servicio: 'Intervalo métrica 21-40' } },
];

/** Plan de horas y unidades de la planilla (noviembre 2026). */
export const PLAN_INICIAL = {
  month: '2026-11',
  rows: [
    ['GAL-LIN-1', 'A - Creación de links', 0, 0], ['GAL-LIN-1', 'B - Gestión de proyecto de LB', 0, 0],
    ['GAL-RED-1', 'A - Redacción manual', 0, 0],
    ['LAV-LIN-4', 'A - Creación de links', 0, 0], ['LAV-LIN-4', 'B - Gestión de proyecto de LB', 0, 0],
    ['LAV-RED-5', 'A - Redacción manual', 0, 0], ['LAV-RED-5', 'B - Redacción automatizada', 0, 0], ['LAV-RED-5', 'C - Carga manual pieza en CMS', 0, 0],
    ['NAV-LIN-5', 'A - Creación de links', 8.79, 11], ['NAV-LIN-5', 'B - Gestión de proyecto de LB', 0, 0],
    ['NAV-RED-5', 'A - Redacción manual', 1.58, 2],
    ['OMI-LIN-1', 'A - Creación de links', 4.51, 6],
    ['OMI-RED-2', 'B - Redacción automatizada', 4.28, 16],
    ['TEL-LIN-2', 'A - Creación de links', 16, 20],
    ['TEL-RED-2', 'B - Redacción automatizada', 4.28, 16],
    ['XUB-LIN-1', 'A - Creación de links', 4.83, 7],
    ['XUB-LIN-2', 'A - Creación de links', 1.58, 2],
  ],
};

export const normDomain = (s) => String(s || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '');
const num = (v) => (v === '' || v === null || v === undefined || isNaN(Number(v)) ? null : Number(v));

/**
 * Avisos de una tarea de LB según los parámetros del proyecto (los mismos que valida AppSheet).
 * Devuelve textos; una lista vacía = sin problemas.
 */
export function avisosLB(t, proyecto, todas = []) {
  const p = (proyecto && proyecto.params) || {}, out = [];
  const dr = num(t.dr), traf = num(t.trafico), precio = num(t.precio);
  const dom = normDomain(t.medio);
  if (dom) {
    const dias = num(p.repDias) ?? 0, ref = Date.parse((t.deadline || t.created || '').slice(0, 10)) || Date.now();
    const rep = todas.find((o) => o.id !== t.id && o.project === t.project && normDomain(o.medio) === dom && o.estado !== 'Anulado' &&
      (!dias || Math.abs((Date.parse((o.deadline || o.created || '').slice(0, 10)) || ref) - ref) < dias * 864e5));
    // Texto igual al de AppSheet
    if (rep) out.push(`❗Medio repetido: ya está en otra tarea de este proyecto y todavía no puede repetirse. Revise qué tarea debe conservarlo; mientras tanto esta no va a poder avanzar. (${rep.as_code || 'otra tarea'})`);
  }
  if (num(p.drMin) !== null && dr !== null && dr < Number(p.drMin)) out.push(`❗ El valor de DR ingresado (${dr.toFixed(2)}) es menor al mínimo permitido (${p.drMin}). De continuar será necesaria la validación del líder del proyecto.`);
  // Estos dos no los vi escritos en AppSheet: texto propio
  if (num(p.trafMin) !== null && traf !== null && traf < Number(p.trafMin)) out.push(`Tráfico ${traf} menor al mínimo del proyecto (${p.trafMin}).`);
  if (num(p.precioMaxUSD) !== null && precio !== null && (t.moneda || 'USD') === 'USD' && precio > Number(p.precioMaxUSD)) out.push(`Precio USD ${precio} mayor al máximo del proyecto (${p.precioMaxUSD}).`);
  return out;
}

/**
 * Qué pide AppSheet en cada estado de una tarea de link building (relevado el 20/11/2026 mirando tareas reales).
 * botones = acciones que muestra AppSheet en ese estado; falta = qué completar para que aparezca "Continuar".
 * confirmado: false = deducido, falta verificarlo con las tareas de prueba.
 */
export const PASOS_LB = {
  'Iniciación': { botones: ['Edit'], falta: ['URL del cliente', 'Anchor text', 'Medio (dominio, tráfico, DR)'], sigue: 'Gestión de Backlink', confirmado: false },
  'No Iniciado': { botones: ['Edit'], falta: ['URL del cliente', 'Anchor text', 'Medio (dominio, tráfico, DR)'], sigue: 'Gestión de Backlink', confirmado: false },
  'Gestión de Backlink': { botones: ['Crear redacción', 'Solicitar Negociación', 'Edit'], falta: ['Negociación en "Acuerdo Alcanzado" (aparece "Continuar")', 'Sin avisos de medio repetido', 'Redacción creada'], sigue: 'Para Enviar', confirmado: false },
  'Para Enviar': { botones: ['Auditar Redacción', 'Continuar', 'Edit'], falta: ['Redacción auditada', 'Pago solicitado (se genera en "Pagos")'], sigue: 'Enviado a Medio', confirmado: false },
  'FLAG NO_EDITION_DOC': { botones: ['Auditar Redacción', 'Continuar'], falta: ['El documento de redacción no está editado/auditado: auditar la redacción'], sigue: 'Para Enviar', confirmado: false },
  'Enviado a Medio': { botones: ['Continuar', 'Edit'], falta: ['Que el medio publique la nota'], sigue: 'Backlink Publicado', confirmado: false },
  'Revisión y Validación': { botones: [], falta: ['Validación del líder del proyecto (por DR o parámetros fuera de rango)'], sigue: 'Gestión de Backlink', confirmado: false },
  'Revisión de Backlink': { botones: [], falta: ['Que se revise el backlink publicado'], sigue: 'Backlink Publicado', confirmado: false },
  'Backlink Publicado': { botones: ['Continuar', 'Edit'], falta: ['URL de la publicación', 'Pago / comprobante'], sigue: 'Cerrado', confirmado: false },
  'Backlink Publicado - MANUAL_INDEX': { botones: ['Continuar'], falta: ['Indexación manual de la URL publicada'], sigue: 'Cerrado', confirmado: false },
  'Backlink Publicado - Sin Pago': { botones: ['Continuar'], falta: ['Registrar o eximir el pago'], sigue: 'Cerrado', confirmado: false },
  'Backlink Publicado - REQUIERE ESQUEMA PRECIOS': { botones: [], falta: ['Que Operaciones cargue el esquema de precios del cliente'], sigue: 'Cerrado', confirmado: false },
};
export const PASOS_RED = {
  'Revisión General': { botones: ['Edit'], falta: ['Revisión del texto'], sigue: 'Entrega', confirmado: false },
  'Entrega': { botones: ['Edit'], falta: ['Entregable listo (Post_Entregable)'], sigue: 'Para CMS', confirmado: false },
  'Entrega - REQUIERE ESQUEMA PRECIOS': { botones: ['Edit'], falta: ['Que Operaciones cargue el esquema de precios'], sigue: 'Para CMS', confirmado: false },
  'Para CMS': { botones: ['Edit'], falta: ['Cargar la pieza en el CMS del cliente'], sigue: 'Cerrado', confirmado: false },
  'Para CMS - REQUIERE ESQUEMA PRECIOS': { botones: ['Edit'], falta: ['Esquema de precios + carga en CMS'], sigue: 'Cerrado', confirmado: false },
};
/** Desde qué estado se puede cargar la redacción de un link (en AppSheet aparece "Crear redacción" en Gestión de Backlink). */
/** Estados de link building en los que AppSheet deja editar el documento de redacción. */
export const DOC_EDITABLE_LB = ['Gestión de Backlink', 'FLAG NO_EDITION_DOC'];
export const puedeRedactarLB = (estado) => estado !== 'No Iniciado' && estado !== 'Iniciación' && estado !== 'Anulado';

/** Fecha AAAA-MM-DD en una zona horaria. */
export function hoyEn(tz = 'America/Argentina/Buenos_Aires', ms = Date.now()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms));
}
export const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);

// ======================= Compilado de medios =======================
/** CSV → filas (soporta comillas y saltos de línea dentro de celdas). */
export function parseCSV(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; continue; }
    if (c === '"') q = true; else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const numAR = (s) => { const t = String(s ?? '').trim(); if (!t) return null; const n = Number(t.replace(/\./g, '').replace(',', '.')); return isFinite(n) ? n : null; };
const fechaAR = (s) => { const m = String(s ?? '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/); return m ? `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}` : ''; };
const RANGO_ESTADO = { Activo: 0, Outreach: 1, Default: 2, Drenado: 3 };
/**
 * Compilado de medios (planilla finance_01_report de Eleven) → un registro por dominio con lo que importa:
 * dominio, mail de contacto (Cuenta Avatar), DR, tráfico, precio, país e idioma. Media_id, categorías y demás quedan afuera.
 * Precio = el deal vigente más barato (en USD). Solo idiomas pedidos (por defecto español).
 */
export function compiladoAMedios(text, { idiomas = ['Español'], hoy = hoyEn() } = {}) {
  const rows = parseCSV(text), hi = rows.findIndex((r) => r[0] === 'Dominio');
  if (hi < 0) throw new Error('No encontré la columna "Dominio": ¿es el compilado de medios?');
  const H = rows[hi], ix = (n) => H.indexOf(n), g = (r, n) => (ix(n) >= 0 ? (r[ix(n)] ?? '').trim() : '');
  const out = new Map();
  for (const r of rows.slice(hi + 1)) {
    const dom = normDomain(g(r, 'Dominio')); if (!dom || dom === 'media_domain') continue;
    if (idiomas.length && !idiomas.includes(g(r, 'Idioma'))) continue;
    const estado = g(r, 'Estado'); if (estado === 'Drenado') continue;
    const m = out.get(dom) || { dominio: dom, estado, mail: '', mails: {}, dr: null, trafico: null, pais: '', idioma: g(r, 'Idioma'), sensible: 0, precio_usd: null, precio: null, moneda: '', vence: '', proveedor: '', actualizado: '' };
    if ((RANGO_ESTADO[estado] ?? 9) < (RANGO_ESTADO[m.estado] ?? 9)) m.estado = estado;
    const dr = numAR(g(r, 'DR')), tr = numAR(g(r, 'Tráfico'));
    if (dr !== null) m.dr = Math.max(m.dr ?? 0, dr);
    if (tr !== null) m.trafico = Math.max(m.trafico ?? 0, tr);
    m.pais = m.pais || g(r, 'País Principal');
    if (g(r, 'Admite temática sensible') === 'TRUE') m.sensible = 1;
    const mail = g(r, 'Cuenta Avatar').toLowerCase(); if (mail) m.mails[mail] = (m.mails[mail] || 0) + 1;
    m.actualizado = fechaAR(g(r, 'Fecha Actualización Métricas')) || m.actualizado;
    const pu = numAR(g(r, 'Deal Precio (USD)')), vence = fechaAR(g(r, 'Deal Vencimiento'));
    if (pu !== null && pu > 0 && (!vence || vence >= hoy) && (m.precio_usd === null || pu < m.precio_usd)) {
      m.precio_usd = pu; m.precio = numAR(g(r, 'Deal Precio')); m.moneda = g(r, 'Deal Moneda'); m.vence = vence; m.proveedor = g(r, 'Proveedor');
    }
    if (!m.proveedor) m.proveedor = g(r, 'Proveedor');
    out.set(dom, m);
  }
  return [...out.values()].map(({ mails, ...m }) => ({ ...m, mail: Object.entries(mails).sort((a, b) => b[1] - a[1])[0]?.[0] || '' }));
}

/** Países del proyecto ("Argentina, Colombia") → lista. */
const paisesDe = (p) => String(p?.params?.paises || '').split(/[,;/]/).map((s) => s.trim()).filter(Boolean);
/**
 * ¿Se puede usar este medio en este proyecto? Mismos topes que valida AppSheet (DR, tráfico, precio, país)
 * más la regla de medio repetido (otra tarea del proyecto con el mismo dominio dentro de los días de espera).
 */
export function aptoMedio(m, p, lb = [], hoy = hoyEn()) {
  const pp = (p && p.params) || {}, motivos = [];
  const paises = paisesDe(p);
  if (paises.length && !paises.includes(m.pais)) motivos.push(m.pais ? `País ${m.pais}` : 'País sin dato');
  if (num(pp.drMin) !== null && (m.dr ?? -1) < Number(pp.drMin)) motivos.push(`DR ${m.dr ?? '—'} < ${pp.drMin}`);
  if (num(pp.trafMin) !== null && (m.trafico ?? -1) < Number(pp.trafMin)) motivos.push(`Tráfico ${m.trafico ?? '—'} < ${pp.trafMin}`);
  if (num(pp.precioMaxUSD) !== null && m.precio_usd !== null && m.precio_usd > Number(pp.precioMaxUSD)) motivos.push(`USD ${m.precio_usd} > ${pp.precioMaxUSD}`);
  const dias = num(pp.repDias) ?? 0, ref = Date.parse(hoy);
  const rep = lb.find((t) => t.project === p.code && t.estado !== 'Anulado' && normDomain(t.medio) === m.dominio &&
    (!dias || Math.abs((Date.parse((t.publicado || t.deadline || hoy).slice(0, 10)) || ref) - ref) < dias * 864e5));
  if (rep) motivos.push(`Ya usado (${rep.as_code || 'tarea'})`);
  return { ok: !motivos.length, motivos };
}

// ======================= Planificación del mes =======================
/** Tipo de cambio ARS por USD que usa el compilado (mediana de los deals en pesos). */
export function tipoCambio(medios) {
  const r = medios.filter((m) => m.moneda === 'ARS' && m.precio && m.precio_usd).map((m) => m.precio / m.precio_usd).sort((a, b) => a - b);
  return r.length ? r[Math.floor(r.length / 2)] : null;
}
/** Costo de un medio en pesos (precio en ARS si el deal es en pesos; si no, USD × tipo de cambio). */
export const costoARS = (m, tc) => (m.precio_usd === null || m.precio_usd === undefined ? null : m.moneda === 'ARS' && m.precio ? m.precio : tc ? Math.round(m.precio_usd * tc) : null);
/**
 * Arma la planificación del mes. Por proyecto: links a cubrir (plan de unidades del mes o, si no hay, la cantidad mensual de AppSheet,
 * menos las tareas ya planificadas en ese mes) y plata disponible = tope de "Costos Mensuales" de AppSheet (presupuesto × % costo objetivo)
 * menos lo ya gastado ese mes. Prioriza medios que sirven para varios proyectos (un mismo contacto, varias notas) y, entre esos,
 * el más barato con mejor DR. Medios sin precio quedan como alternativas para negociar. Montos en ARS.
 */
export function planificar({ projects, medios, lb, plan, month, hoy = hoyEn() }) {
  const tc = tipoCambio(medios);
  const lin = projects.filter((p) => p.active && p.tipo === 'LIN');
  const aptos = new Map(lin.map((p) => [p.code, medios.filter((m) => aptoMedio(m, p, lb, hoy).ok)]));
  const usoCount = new Map();
  for (const [, arr] of aptos) for (const m of arr) usoCount.set(m.dominio, (usoCount.get(m.dominio) || 0) + 1);
  const proyectos = lin.map((p) => {
    const pp = p.params || {}, c = (pp.costos || {})[month];
    const delPlan = plan.filter((r) => r.month === month && r.project === p.code && /^A /.test(r.task_type)).reduce((a, r) => a + (r.units || 0), 0);
    const unidades = delPlan || num(pp.linksMes) || 0;
    const ya = lb.filter((t) => t.project === p.code && t.estado !== 'Anulado' && (t.deadline || '').startsWith(month));
    const tope = c ? num(c.tope) : num(pp.presupuestoMensualARS) !== null ? Math.round(pp.presupuestoMensualARS * (num(pp.costoObjetivo) ?? 30) / 100) : null;
    const gastado = c ? num(c.gastado) || 0 : 0;
    return { code: p.code, cliente: p.cliente, unidades, yaPlanificadas: ya.length, falta: Math.max(0, unidades - ya.length), presupuesto: tope, gastado, disponible: tope === null ? null : Math.max(0, tope - gastado), items: [], alternativas: [], aptos: aptos.get(p.code).length };
  });
  const usados = new Map();
  for (const pr of [...proyectos].sort((a, b) => a.aptos - b.aptos)) {
    const cand = aptos.get(pr.code).map((m) => ({ m, ars: costoARS(m, tc) })).filter((x) => x.ars !== null)
      .sort((a, b) => (usoCount.get(b.m.dominio) - usoCount.get(a.m.dominio)) || ((usados.has(b.m.dominio) ? 1 : 0) - (usados.has(a.m.dominio) ? 1 : 0)) || (a.ars - b.ars) || ((b.m.dr || 0) - (a.m.dr || 0)));
    const piso = cand.length ? Math.min(...cand.map((x) => x.ars)) : 0;
    let resto = pr.disponible;
    for (const { m, ars } of cand) {
      if (pr.items.length >= pr.falta) break;
      if (resto !== null && ars + piso * (pr.falta - pr.items.length - 1) > resto) continue;
      pr.items.push({ dominio: m.dominio, mail: m.mail, dr: m.dr, trafico: m.trafico, pais: m.pais, precio_usd: m.precio_usd, ars, moneda: m.moneda, proveedor: m.proveedor, compartible: usoCount.get(m.dominio) });
      if (resto !== null) resto -= ars;
      usados.set(m.dominio, [...(usados.get(m.dominio) || []), pr.code]);
    }
    pr.alternativas = aptos.get(pr.code).filter((m) => m.precio_usd === null).sort((a, b) => (usoCount.get(b.dominio) - usoCount.get(a.dominio)) || ((b.dr || 0) - (a.dr || 0)))
      .slice(0, Math.max(5, pr.falta * 2)).map((m) => ({ dominio: m.dominio, mail: m.mail, dr: m.dr, trafico: m.trafico, compartible: usoCount.get(m.dominio) }));
    pr.total = pr.items.reduce((a, x) => a + x.ars, 0);
  }
  for (const pr of proyectos) for (const it of pr.items) it.tambien = (usados.get(it.dominio) || []).filter((c) => c !== pr.code);
  return { month, creado: Date.now(), tipoCambio: tc, proyectos };
}

// ======================= Alertas, notas y sugerencias =======================
const LIDER_RE = /Revisión y Validación/i;
const ESQUEMA_RE = /REQUIERE ESQUEMA PRECIOS/i;
/** Por qué un link publicado no cuenta como pagado (texto para el líder). */
export function motivoSinPago(t) {
  const e = String(t.pago_estado || '').trim();
  if (e) return `Pago «${e}»: falta ingresar la información de pago`;
  return t.estado === 'Backlink Publicado - Sin Pago' ? 'Estado «Sin Pago»: falta ingresar la información de pago' : 'Sin pago registrado: falta ingresar la información de pago';
}
/**
 * Alertas: qué hablar con el líder, tareas quietas hace mucho, links publicados sin pagar,
 * problemas de indexación y avisos que muestra AppSheet. Devuelve { lider, quietas, impagas, pagoSolicitado, indexacion, appsheet, sugerencias }.
 * todas = true: todas las tareas de tus proyectos (vista de líder); si no, solo las asignadas a vos.
 */
export function alertas({ lb, red, projects }, { hoy = hoyEn(), diasQuieta = 14, yo = YO, todas = false } = {}) {
  const activos = new Set(projects.filter((p) => p.active !== 0).map((p) => p.code));
  const mias = todas ? lb.filter((t) => activos.has(t.project)) : lb.filter((t) => t.usuario === yo);
  const miasR = todas ? red.filter((r) => activos.has(r.project)) : red.filter((r) => r.usuario === yo);
  const P = (c) => projects.find((p) => p.code === c);
  const out = { lider: [], quietas: [], impagas: [], pagoSolicitado: [], indexacion: [], appsheet: [], sugerencias: [] };
  const lim = Date.parse(hoy) - diasQuieta * 864e5;
  // "requiere esquema de precios" es del proyecto, no de cada tarea: una sola alerta por proyecto
  const esquema = {};
  const marcaEsquema = (t, kind) => { const e = (esquema[t.project] ||= { kind: 'proyecto', id: t.project, code: t.project, project: t.project, titulo: P(t.project)?.cliente || '', n: 0, estados: new Set() }); e.n++; e.estados.add(t.estado.replace(/\s*-\s*REQUIERE ESQUEMA PRECIOS/i, '')); };
  for (const t of mias) {
    if (esCerradoLB(t.estado)) continue;
    const it = { kind: 'lb', id: t.id, code: t.as_code || t.project, project: t.project, estado: t.estado, titulo: t.anchor || normDomain(t.medio) };
    if (ESQUEMA_RE.test(t.estado)) marcaEsquema(t, 'lb');
    else if (LIDER_RE.test(t.estado)) out.lider.push({ ...it, motivo: t.estado });
    else { const av = esPublicado(t.estado) ? [] : avisosLB(t, P(t.project), lb).filter((a) => /líder/.test(a)); if (av.length) out.lider.push({ ...it, motivo: av[0] }); }
    if (t.estado === 'Backlink Publicado - MANUAL_INDEX' || /indexaci/i.test(t.as_aviso || '')) out.indexacion.push({ ...it, motivo: t.as_aviso || 'Publicado con indexación manual: revisar que Google la indexe' });
    // sin pago = AppSheet muestra «Ingresar información de Pago» (o el estado lo dice): no cuenta como publicado
    if (sinPago(t)) out.impagas.push({ ...it, motivo: motivoSinPago(t) + (t.precio ? ` · ${t.moneda} ${t.precio}` : '') });
    else if (esPublicado(t.estado) && t.estado !== 'Cerrado' && /solicitad/i.test(t.pago_estado || '') && !/pagad/i.test(t.pago_estado || '')) out.pagoSolicitado.push({ ...it, motivo: `Pago solicitado, todavía sin pagar${t.precio ? ` · ${t.moneda} ${t.precio}` : ''}` });
    if (t.as_aviso && !/indexaci/i.test(t.as_aviso)) out.appsheet.push({ ...it, motivo: t.as_aviso });
    if (t.estado_at && t.estado_at < lim && t.estado !== 'Cerrado') out.quietas.push({ ...it, motivo: `${Math.floor((Date.parse(hoy) - t.estado_at) / 864e5)} días en "${t.estado}"`, dias: Math.floor((Date.parse(hoy) - t.estado_at) / 864e5) });
  }
  for (const r of miasR) {
    if (esCerradoRED(r.estado)) continue;
    const it = { kind: 'red', id: r.id, code: r.as_code || r.project, project: r.project, estado: r.estado, titulo: r.tema };
    if (ESQUEMA_RE.test(r.estado)) marcaEsquema(r, 'red');
    else if (LIDER_RE.test(r.estado)) out.lider.push({ ...it, motivo: r.estado });
    if (r.as_aviso) out.appsheet.push({ ...it, motivo: r.as_aviso });
    if (r.estado_at && r.estado_at < lim) out.quietas.push({ ...it, motivo: `${Math.floor((Date.parse(hoy) - r.estado_at) / 864e5)} días en "${r.estado}"`, dias: Math.floor((Date.parse(hoy) - r.estado_at) / 864e5) });
  }
  out.quietas.sort((a, b) => b.dias - a.dias);
  out.lider.unshift(...Object.values(esquema).map((e) => ({ kind: e.kind, id: e.id, code: e.code, project: e.project, titulo: e.titulo, motivo: `El proyecto requiere esquema de precios · ${e.n} tarea${e.n > 1 ? 's' : ''} frenada${e.n > 1 ? 's' : ''} (${[...e.estados].join(', ')})` })));
  // sugerencias: trabajo por acción
  const porMail = {};
  for (const t of mias.filter((t) => t.estado === 'Para Enviar')) (porMail[t.mail_eleven || '(sin mail)'] ||= []).push(t);
  for (const [mail, arr] of Object.entries(porMail)) out.sugerencias.push({ texto: `Enviar ${arr.length} link${arr.length > 1 ? 's' : ''} desde ${mail}`, detalle: [...new Set(arr.map((t) => t.project))].join(', '), filtro: { lbEstado: 'Para Enviar', lbMail: mail === '(sin mail)' ? '' : mail } });
  const gest = mias.filter((t) => t.estado === 'Gestión de Backlink');
  if (gest.length) out.sugerencias.push({ texto: `${gest.length} link${gest.length > 1 ? 's' : ''} en Gestión de Backlink: redactar o negociar`, detalle: [...new Set(gest.map((t) => t.project))].join(', '), filtro: { lbEstado: 'Gestión de Backlink' } });
  const flag = mias.filter((t) => t.estado === 'FLAG NO_EDITION_DOC');
  if (flag.length) out.sugerencias.push({ texto: `${flag.length} con FLAG NO_EDITION_DOC: falta el documento de redacción`, detalle: flag.map((t) => t.as_code).join(', '), filtro: { lbEstado: 'FLAG NO_EDITION_DOC' } });
  const venceRed = miasR.filter((r) => r.fecha_entrega && r.fecha_entrega <= addDays(hoy, 3) && !r.entregada);
  if (venceRed.length) out.sugerencias.push({ texto: `${venceRed.length} redacci${venceRed.length > 1 ? 'ones vencen' : 'ón vence'} en 3 días o menos`, detalle: [...new Set(venceRed.map((r) => r.project))].join(', '), filtro: { view: 'red' } });
  return out;
}

// ======================= Registro automático de tiempo =======================
/** A qué tarea de la planilla de horas va el tiempo de una tarea de la app. */
export function tipoHoras(kind, t, planMes = []) {
  let tipo;
  if (kind === 'lb') tipo = 'A - Creación de links';
  else tipo = /^Para CMS/.test(t.estado || '') ? 'C - Carga manual pieza en CMS' : t.ia ? 'B - Redacción automatizada' : 'A - Redacción manual';
  const delProy = planMes.filter((p) => p.project === t.project && (p.hours > 0 || p.units > 0)).map((p) => p.task_type);
  return delProy.length && !delProy.includes(tipo) ? delProy[0] : tipo;
}
export const QUIEN = { yo: 'Vos', ia: 'IA (Gemini)', claude: 'Claude', sync: 'Sincronización AppSheet' };

// ======================= Modo líder =======================
/** Semáforo de una tarea: ok = terminada (link publicado y pagado), warn = vence en 7 días o menos, bad = vencida o publicada sin pago, '' = en curso. */
export function semaforo(kind, t, hoy = hoyEn()) {
  if (kind === 'lb') {
    if (t.estado === 'Anulado') return { c: 'off', txt: 'Anulada' };
    // publicado sin pago: no cuenta como hecho hasta que se cargue el pago
    if (sinPago(t)) return { c: 'bad', txt: 'Publicado sin pago' };
    // publicado con indexación manual: cuenta como publicado (igual que el reporte), con aviso en «Para revisar»
    if (esPublicado(t.estado)) return { c: 'ok', txt: t.estado === 'Backlink Publicado - MANUAL_INDEX' || /indexaci/i.test(t.as_aviso || '') ? 'Publicado · indexación manual' : 'Publicado' };
    const d = t.deadline;
    if (d && d < hoy) return { c: 'bad', txt: 'Vencida' };
    if (d && d <= addDays(hoy, 7)) return { c: 'warn', txt: 'Por vencer' };
    return { c: '', txt: 'En curso' };
  }
  if (t.estado === 'Anulado') return { c: 'off', txt: 'Anulada' };
  if (t.estado === 'Cerrado' || t.entregada) return { c: 'ok', txt: 'Entregada' };
  const d = t.fecha_entrega;
  if (d && d < hoy) return { c: 'bad', txt: 'Vencida' };
  if (d && d <= addDays(hoy, 7)) return { c: 'warn', txt: 'Por vencer' };
  return { c: '', txt: 'En curso' };
}
/** Números de un proyecto en un mes para el líder: avance, semáforo y presupuesto. */
export function resumenProyecto(p, { lb, red }, mes, hoy = hoyEn()) {
  const lin = p.tipo === 'LIN', arr = (lin ? lb : red).filter((t) => t.project === p.code && !t.prueba);
  const delMes = arr.filter((t) => (lin ? t.deadline : t.fecha_entrega || '').startsWith(mes) && t.estado !== 'Anulado');
  const cuenta = { ok: 0, warn: 0, bad: 0, '': 0 };
  for (const t of delMes) { const c = semaforo(lin ? 'lb' : 'red', t, hoy).c; if (c in cuenta) cuenta[c]++; }
  const abiertasViejas = arr.filter((t) => !delMes.includes(t) && semaforo(lin ? 'lb' : 'red', t, hoy).c === 'bad').length;
  // cómo lo cuenta el reporte de seguimiento (todo «Backlink Publicado», pagado o no) y lo que queda afuera por falta de pago
  const publicadosAS = lin ? delMes.filter((t) => esPublicado(t.estado)).length : null, sinPagoMes = lin ? delMes.filter(sinPago).length : 0;
  const delReporte = num(p.params?.entregadasMes);
  const c = (p.params?.costos || {})[mes];
  const tope = c ? num(c.tope) : null, gastado = c ? num(c.gastado) || 0 : null;
  return {
    code: p.code, cliente: p.cliente, tipo: p.tipo, total: delMes.length, terminadas: cuenta.ok, porVencer: cuenta.warn, vencidas: cuenta.bad, enCurso: cuenta[''],
    objetivo: num(lin ? p.params?.linksMes : p.params?.piezasMes) || null, atrasadasDeOtrosMeses: abiertasViejas,
    publicadosAS, sinPago: sinPagoMes, entregadasReporte: delReporte, reporteAl: p.params?.objetivosAt || '',
    tope, gastado, pctPresupuesto: tope ? Math.round((gastado / tope) * 100) : null,
  };
}
