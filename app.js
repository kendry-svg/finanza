import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyCQddAP5dqrxC0HM7gQRKh8GCpbRqLc86w',
  authDomain: 'gestiona-a28a0.firebaseapp.com',
  projectId: 'gestiona-a28a0',
  storageBucket: 'gestiona-a28a0.firebasestorage.app',
  messagingSenderId: '1099396884105',
  appId: '1:1099396884105:web:e059a42ee94b103859c858',
  measurementId: 'G-P5JCB0HZWK'
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

const STORAGE_KEY = 'finanzas_drag_drop_mobile_v3';

const traducciones = {
  es: {
    app_title: 'Finanzas Visuales',
    install_app: 'Instalar app',
    login_google: 'Iniciar con Google',
    logout_google: 'Cerrar sesión',
    ingresos: 'Ingresos',
    gastos: 'Gastos',
    saldo: 'Saldo',
    step1_title: 'Ingresos',
    btn_add_income: '+ Cobro',
    step1_hint: 'Toca un ingreso para ver el cierre del mes anterior; arrastra hacia una categoría para gastar, o mantén pulsado para editar/eliminar.',
    step2_title: 'Gastos del mes',
    step2_hint: 'Toca una categoría para ver y editar sus gastos del mes; mantén pulsado para editar o eliminar.',
    btn_nueva: '+ Nueva',
    rec_title: '🔁 Gastos recurrentes / fijos',
    btn_apply_rec: 'Aplicar pendientes',
    btn_new_rec: '+ Programar',
    rec_hint: 'Programa recibos o cuotas mensuales/semanales para registrarlos en un toque cuando correspondan.',
    stats_title: '📊 Estadísticas mensuales y flujo diario',
    label_mes: 'Mes:',
    monthly_expenses: 'Gastos mensuales',
    daily_flow: 'Flujo de gastos diarios',
    history_title: 'Historial de movimientos',
    filter_cat: 'Categoría:',
    export_title: 'Exportar y restaurar respaldo',
    export_hint: 'Descarga un Excel (.csv), guarda una copia completa (.json) o restaura un respaldo previo.',
    config_title: 'Configuración',
    cfg_theme: 'Tema visual',
    cfg_lang: 'Idioma',
    cfg_currency: 'Moneda',
    cfg_budget_warn: 'Resaltar categorías que superan su monto asignado',
    cfg_reset_title: 'Restablecer datos locales',
    cfg_reset_hint: 'Vuelve categorías y montos a los valores iniciales.',
    btn_reset: 'Restablecer',
    label_monto: 'Monto *',
    label_metodo: 'Método de pago',
    label_desc: 'Descripción (opcional)',
    label_fecha: 'Fecha',
    btn_cancelar: 'Cancelar',
    btn_guardar: 'Guardar',
    add_income_title: 'Registrar ingreso real',
    label_fuente: 'Fuente',
    new_rec_title: 'Programar gasto recurrente',
    label_freq: 'Frecuencia',
    label_dia: 'Día de referencia (1-28)',
    edit_income_title: 'Editar ingreso',
    label_nombre: 'Nombre',
    label_icono: 'Ícono (emoji)',
    label_tipo_ing: 'Tipo de fuente',
    label_monto_base: 'Cantidad / Monto base',
    label_asignado: 'Monto asignado',
    nav_inicio: 'Inicio y Gastos',
    nav_recurrentes: 'Recurrentes',
    nav_stats: 'Estadísticas y Flujo',
    nav_historial: 'Historial',
    nav_exportar: 'Exportar / Respaldo',
    nav_config: 'Configuración',
    btn_add_expense: '+ Nuevo gasto',
    btn_edit_cat: 'Editar categoría'
  },
  en: {
    app_title: 'Visual Finances',
    install_app: 'Install app',
    login_google: 'Sign in with Google',
    logout_google: 'Sign out',
    ingresos: 'Income',
    gastos: 'Expenses',
    saldo: 'Balance',
    step1_title: 'Income',
    btn_add_income: '+ Income',
    step1_hint: 'Tap an income to inspect last month closing; drag to a category to spend, or long-press to edit/delete.',
    step2_title: 'Monthly expenses',
    step2_hint: 'Tap a category to view and edit this month expenses; long-press to edit or delete.',
    btn_nueva: '+ New',
    rec_title: '🔁 Recurring / fixed expenses',
    btn_apply_rec: 'Apply due',
    btn_new_rec: '+ Schedule',
    rec_hint: 'Schedule monthly/weekly bills or installments to log them in one tap.',
    stats_title: '📊 Monthly statistics & daily flow',
    label_mes: 'Month:',
    monthly_expenses: 'Monthly expenses',
    daily_flow: 'Daily expense flow',
    history_title: 'Activity history',
    filter_cat: 'Category:',
    export_title: 'Export & restore backup',
    export_hint: 'Download Excel (.csv), save a full backup (.json), or restore a previous backup.',
    config_title: 'Settings',
    cfg_theme: 'Theme',
    cfg_lang: 'Language',
    cfg_currency: 'Currency',
    cfg_budget_warn: 'Highlight categories exceeding their assigned budget',
    cfg_reset_title: 'Reset local data',
    cfg_reset_hint: 'Restore default categories and amounts.',
    btn_reset: 'Reset',
    label_monto: 'Amount *',
    label_metodo: 'Payment method',
    label_desc: 'Description (optional)',
    label_fecha: 'Date',
    btn_cancelar: 'Cancel',
    btn_guardar: 'Save',
    add_income_title: 'Log real income',
    label_fuente: 'Source',
    new_rec_title: 'Schedule recurring expense',
    label_freq: 'Frequency',
    label_dia: 'Reference day (1-28)',
    edit_income_title: 'Edit income',
    label_nombre: 'Name',
    label_icono: 'Icon (emoji)',
    label_tipo_ing: 'Source type',
    label_monto_base: 'Base amount',
    label_asignado: 'Assigned budget',
    nav_inicio: 'Home & Expenses',
    nav_recurrentes: 'Recurring',
    nav_stats: 'Stats & Flow',
    nav_historial: 'History',
    nav_exportar: 'Export / Backup',
    nav_config: 'Settings',
    btn_add_expense: '+ New expense',
    btn_edit_cat: 'Edit category'
  }
};

const monedasConfig = {
  PEN: { locale: 'es-PE', currency: 'PEN' },
  USD: { locale: 'en-US', currency: 'USD' },
  EUR: { locale: 'es-ES', currency: 'EUR' }
};

function fechaHoyISO() {
  const hoy = new Date();
  const offset = hoy.getTimezoneOffset();
  const local = new Date(hoy.getTime() - offset * 60000);
  return local.toISOString().split('T')[0];
}

function mesActualISO() {
  return fechaHoyISO().slice(0, 7);
}

function mesAnteriorISO(mesYYYYMM) {
  const [y, m] = mesYYYYMM.split('-').map(Number);
  const d = new Date(y, m - 2, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

const estadoInicial = {
  ultimoMesVisto: mesActualISO(),
  arrastreActivo: 0,
  arrastreIgnoradoMes: {},
  cierresMensuales: {},
  eliminados: {},
  config: {
    tema: 'dark',
    idioma: 'es',
    moneda: 'PEN',
    alertaPresupuesto: true
  },
  ingresos: [
    { id: 'sueldo', nombre: 'Sueldo', icono: '💼', montoBase: 2000, tipo: 'base', reiniciarEnCero: false },
    { id: 'extras', nombre: 'Ingresos extras', icono: '✨', montoBase: 0, tipo: 'extra', reiniciarEnCero: true }
  ],
  categoriasGasto: [
    { id: 'vivienda', nombre: 'Vivienda', icono: '🏠', montoAsignado: 0 },
    { id: 'consumibles', nombre: 'Consumibles', icono: '🛒', montoAsignado: 0 },
    { id: 'transporte', nombre: 'Transporte', icono: '🚗', montoAsignado: 0 },
    { id: 'alimentacion', nombre: 'Alimentación', icono: '🍽️', montoAsignado: 0 },
    { id: 'ropa', nombre: 'Ropa', icono: '👕', montoAsignado: 0 },
    { id: 'golosinas', nombre: 'Golosinas', icono: '🍬', montoAsignado: 0 },
    { id: 'salud', nombre: 'Salud', icono: '💊', montoAsignado: 0 },
    { id: 'entretenimiento', nombre: 'Entretenimiento', icono: '🎮', montoAsignado: 0 },
    { id: 'ahorros', nombre: 'Ahorros', icono: '🐷', montoAsignado: 0 }
  ],
  movimientos: [],
  ingresosReales: [],
  recurrentes: []
};

function clonarEstadoInicial() {
  return JSON.parse(JSON.stringify(estadoInicial));
}

function normalizarEstado(rawObj) {
  const base = clonarEstadoInicial();
  if (!rawObj || typeof rawObj !== 'object') return base;

  const ingresosNorm = Array.isArray(rawObj.ingresos) && rawObj.ingresos.length
    ? rawObj.ingresos.map((i) => {
        const esExtra = i.tipo === 'extra' || i.reiniciarEnCero === true || i.id === 'extras';
        return {
          ...i,
          tipo: esExtra ? 'extra' : 'base',
          reiniciarEnCero: esExtra,
          montoBase: esExtra ? 0 : Number(i.montoBase || 0)
        };
      })
    : base.ingresos;

  return {
    ultimoMesVisto: rawObj.ultimoMesVisto || mesActualISO(),
    arrastreActivo: Number(rawObj.arrastreActivo || 0),
    arrastreIgnoradoMes: rawObj.arrastreIgnoradoMes && typeof rawObj.arrastreIgnoradoMes === 'object' ? rawObj.arrastreIgnoradoMes : {},
    cierresMensuales: rawObj.cierresMensuales && typeof rawObj.cierresMensuales === 'object' ? rawObj.cierresMensuales : {},
    eliminados: rawObj.eliminados && typeof rawObj.eliminados === 'object' ? rawObj.eliminados : {},
    config: {
      tema: rawObj.config?.tema === 'light' ? 'light' : 'dark',
      idioma: rawObj.config?.idioma === 'en' ? 'en' : 'es',
      moneda: ['PEN', 'USD', 'EUR'].includes(rawObj.config?.moneda) ? rawObj.config.moneda : 'PEN',
      alertaPresupuesto: rawObj.config?.alertaPresupuesto !== false
    },
    ingresos: ingresosNorm,
    categoriasGasto: Array.isArray(rawObj.categoriasGasto) && rawObj.categoriasGasto.length
      ? rawObj.categoriasGasto.map((c) => ({ ...c, montoAsignado: Number(c.montoAsignado || 0) }))
      : base.categoriasGasto,
    movimientos: Array.isArray(rawObj.movimientos)
      ? rawObj.movimientos.map((m) => ({
          ...m,
          metodoPago: m.metodoPago || 'Efectivo',
          descripcion: (m.descripcion && String(m.descripcion).trim()) || 'Sin descripción',
          fechaISO: m.fechaISO || fechaHoyISO()
        }))
      : [],
    ingresosReales: Array.isArray(rawObj.ingresosReales)
      ? rawObj.ingresosReales.map((r) => ({
          ...r,
          descripcion: (r.descripcion && String(r.descripcion).trim()) || 'Ingreso registrado',
          fechaISO: r.fechaISO || fechaHoyISO()
        }))
      : [],
    recurrentes: Array.isArray(rawObj.recurrentes)
      ? rawObj.recurrentes.map((rec) => ({
          ...rec,
          frecuencia: rec.frecuencia === 'weekly' ? 'weekly' : 'monthly',
          dia: Math.min(28, Math.max(1, Number(rec.dia || 1))),
          metodoPago: rec.metodoPago || 'Efectivo',
          ultimoPeriodo: rec.ultimoPeriodo || ''
        }))
      : []
  };
}

function cargarEstado() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return clonarEstadoInicial();
    return normalizarEstado(JSON.parse(raw));
  } catch {
    return clonarEstadoInicial();
  }
}

let estado = cargarEstado();
let usuarioActual = null;
let vistaActiva = 'inicio';
let ingresoArrastradoId = null;
let categoriaDestinoId = null;
let categoriaDetalleId = null;
let ingresoDetalleId = null;
let editandoMovimientoId = null;
let editandoIngresoId = null;
let editandoCategoriaId = null;
let syncPendiente = false;

const LONG_PRESS_MS = 450;
const MOVE_CANCEL_PX = 10;
let tarjetaAccionesActiva = null;

// --- ARRASTRE MANUAL (NO SE ACUMULA SOLO NI INVENTA 2000) ---
function calcularCierreHistoricoMes(mesYYYYMM) {
  const cobrosMes = estado.ingresosReales.filter((r) => (r.fechaISO || '').startsWith(mesYYYYMM));
  const gastosMes = estado.movimientos.filter((m) => (m.fechaISO || '').startsWith(mesYYYYMM));
  const tieneActividad = cobrosMes.length > 0 || gastosMes.length > 0;
  const cobradoTotal = cobrosMes.reduce((a, r) => a + Number(r.monto || 0), 0);
  const gastadoTotal = gastosMes.reduce((a, m) => a + Number(m.monto || 0), 0);

  return {
    mes: mesYYYYMM,
    tieneActividad,
    cobradoTotal,
    gastadoTotal,
    sobranteReal: tieneActividad ? cobradoTotal - gastadoTotal : 0
  };
}

function obtenerSobranteMesAnterior() {
  const mesPrev = mesAnteriorISO(mesActualISO());
  const cierre = calcularCierreHistoricoMes(mesPrev);
  estado.cierresMensuales[mesPrev] = cierre;
  return cierre.sobranteReal;
}

function verificarTransicionMes() {
  const actual = mesActualISO();
  if (estado.ultimoMesVisto !== actual) {
    estado.ultimoMesVisto = actual;
    estado.ingresos = estado.ingresos.map((i) =>
      i.reiniciarEnCero || i.tipo === 'extra' ? { ...i, montoBase: 0 } : i
    );
    estado.arrastreActivo = 0;
  }
}

// --- TOGGLE FLECHA ARRASTRE ---
const btnToggleArrastre = document.getElementById('btn-toggle-arrastre');
const arrastreDrawer = document.getElementById('arrastre-drawer');

btnToggleArrastre?.addEventListener('click', (e) => {
  e.stopPropagation();
  const abierto = !arrastreDrawer?.classList.contains('hidden');
  arrastreDrawer?.classList.toggle('hidden', abierto);
  btnToggleArrastre.setAttribute('aria-expanded', String(!abierto));
});

// --- PWA INSTALL & ACTUALIZACIÓN SW ---
let deferredPrompt = null;
let swRegistrationEsperando = null;
const btnInstalar = document.getElementById('btn-instalar');
const updateBanner = document.getElementById('update-banner');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  btnInstalar?.classList.remove('hidden');
});

btnInstalar?.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  btnInstalar.classList.add('hidden');
});

document.getElementById('btn-recargar-app')?.addEventListener('click', () => {
  if (swRegistrationEsperando?.waiting) {
    swRegistrationEsperando.waiting.postMessage({ type: 'SKIP_WAITING' });
  } else {
    window.location.reload();
  }
});

if ('serviceWorker' in navigator) {
  let refrescando = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refrescando) return;
    refrescando = true;
    window.location.reload();
  });

  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('./service-worker.js');
      if (reg.waiting) {
        swRegistrationEsperando = reg;
        updateBanner?.classList.remove('hidden');
      }
      reg.addEventListener('updatefound', () => {
        const nuevo = reg.installing;
        nuevo?.addEventListener('statechange', () => {
          if (nuevo.state === 'installed' && navigator.serviceWorker.controller) {
            swRegistrationEsperando = reg;
            updateBanner?.classList.remove('hidden');
          }
        });
      });
    } catch {}
  });
}

// --- PERSISTENCIA, FUSIÓN CON TOMBSTONES Y NUBE ---
function registrarEliminado(id) {
  if (!id) return;
  estado.eliminados[id] = new Date().toISOString();
}

function limpiarEliminado(id) {
  if (!id) return;
  delete estado.eliminados[id];
}

function fusionarListasConTombstones(localArr = [], nubeArr = [], eliminadosMap = {}) {
  const mapa = new Map();
  for (const item of nubeArr) {
    if (item?.id && !eliminadosMap[item.id]) mapa.set(item.id, item);
  }
  for (const item of localArr) {
    if (item?.id && !eliminadosMap[item.id] && !mapa.has(item.id)) mapa.set(item.id, item);
  }
  return [...mapa.values()];
}

function fusionarEstado(localObj, nubeObj) {
  const normNube = normalizarEstado(nubeObj);
  const normLocal = normalizarEstado(localObj);
  const eliminados = { ...(normNube.eliminados || {}), ...(normLocal.eliminados || {}) };

  const fechaLocal = Date.parse(localObj?.actualizadoEn || 0) || 0;
  const fechaNube = Date.parse(nubeObj?.actualizadoEn || 0) || 0;

  return {
    ultimoMesVisto: mesActualISO(),
    arrastreActivo: fechaLocal >= fechaNube ? normLocal.arrastreActivo : normNube.arrastreActivo,
    arrastreIgnoradoMes: { ...(normNube.arrastreIgnoradoMes || {}), ...(normLocal.arrastreIgnoradoMes || {}) },
    cierresMensuales: { ...(normNube.cierresMensuales || {}), ...(normLocal.cierresMensuales || {}) },
    eliminados,
    config: fechaLocal > fechaNube ? normLocal.config : normNube.config,
    ingresos: fechaLocal > fechaNube ? normLocal.ingresos : normNube.ingresos,
    categoriasGasto: fechaLocal > fechaNube ? normLocal.categoriasGasto : normNube.categoriasGasto,
    movimientos: fusionarListasConTombstones(normLocal.movimientos, normNube.movimientos, eliminados),
    ingresosReales: fusionarListasConTombstones(normLocal.ingresosReales, normNube.ingresosReales, eliminados),
    recurrentes: fusionarListasConTombstones(normLocal.recurrentes, normNube.recurrentes, eliminados)
  };
}

const authEstado = document.getElementById('auth-estado');

function actualizarEstadoSync(texto) {
  if (!usuarioActual || !authEstado) return;
  authEstado.textContent = `${usuarioActual.email} · ${texto}`;
}

async function sincronizarNube() {
  if (!usuarioActual) return;
  if (!navigator.onLine) {
    syncPendiente = true;
    actualizarEstadoSync('Sin conexión (pendiente)');
    return;
  }

  const ts = new Date().toISOString();
  localStorage.setItem(`${STORAGE_KEY}_ts`, ts);
  actualizarEstadoSync('Sincronizando...');

  try {
    const ref = doc(db, 'usuarios', usuarioActual.uid, 'finanzas', 'datos');
    await setDoc(ref, { ...estado, actualizadoEn: ts }, { merge: true });
    syncPendiente = false;
    actualizarEstadoSync('Guardado en nube');
  } catch (err) {
    console.error('Error al sincronizar con Firestore:', err);
    syncPendiente = true;
    actualizarEstadoSync('Error al sincronizar');
  }
}

function guardarEstado(syncCloud = true) {
  const ts = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
  localStorage.setItem(`${STORAGE_KEY}_ts`, ts);
  if (syncCloud) sincronizarNube();
}

window.addEventListener('online', () => {
  if (syncPendiente && usuarioActual) sincronizarNube();
});

function formatoMoneda(valor) {
  const cfg = monedasConfig[estado.config?.moneda] || monedasConfig.PEN;
  return new Intl.NumberFormat(cfg.locale, {
    style: 'currency',
    currency: cfg.currency
  }).format(Number(valor || 0));
}

function aplicarPreferenciasVisuales() {
  const idioma = estado.config?.idioma === 'en' ? 'en' : 'es';
  const tema = estado.config?.tema === 'light' ? 'light' : 'dark';
  document.documentElement.lang = idioma;
  document.body.classList.toggle('theme-light', tema === 'light');

  const badge = document.getElementById('mes-activo-badge');
  if (badge) badge.textContent = `Mes: ${mesActualISO()}`;

  const dict = traducciones[idioma];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  const selectTema = document.getElementById('select-tema');
  const selectIdioma = document.getElementById('select-idioma');
  const selectMoneda = document.getElementById('select-moneda');
  const checkAlerta = document.getElementById('check-alerta-presupuesto');

  if (selectTema) selectTema.value = tema;
  if (selectIdioma) selectIdioma.value = idioma;
  if (selectMoneda) selectMoneda.value = estado.config?.moneda || 'PEN';
  if (checkAlerta) checkAlerta.checked = estado.config?.alertaPresupuesto !== false;
}

// --- TOAST DESHACER (UNDO) ---
const undoToast = document.getElementById('undo-toast');
const undoTexto = document.getElementById('undo-texto');
let undoTimer = null;
let undoAccion = null;

function mostrarUndo(mensaje, revertirFn) {
  undoAccion = revertirFn;
  if (undoTexto) undoTexto.textContent = mensaje;
  undoToast?.classList.remove('hidden');
  if (undoTimer) clearTimeout(undoTimer);
  undoTimer = setTimeout(() => {
    undoToast?.classList.add('hidden');
    undoAccion = null;
  }, 5000);
}

document.getElementById('btn-deshacer')?.addEventListener('click', () => {
  if (!undoAccion) return;
  undoAccion();
  undoAccion = null;
  undoToast?.classList.add('hidden');
  if (undoTimer) clearTimeout(undoTimer);
});

// --- ACCIONES DEL ARRASTRE (NO TOCAN EL HISTORIAL) ---
document.getElementById('btn-arrastre-traer')?.addEventListener('click', () => {
  const sobrante = obtenerSobranteMesAnterior();
  if (sobrante <= 0) {
    alert('El mes anterior no tiene sobrante positivo registrado en historial.');
    return;
  }
  const anterior = Number(estado.arrastreActivo || 0);
  estado.arrastreActivo = sobrante;
  delete estado.arrastreIgnoradoMes[mesActualISO()];
  guardarEstado();
  renderTodo();
  mostrarUndo(`Arrastre actualizado a ${formatoMoneda(sobrante)}`, () => {
    estado.arrastreActivo = anterior;
    guardarEstado();
    renderTodo();
  });
});

document.getElementById('btn-arrastre-ahorros')?.addEventListener('click', () => {
  const monto = Number(estado.arrastreActivo || 0);
  if (monto <= 0) {
    alert('No hay arrastre activo para pasar a Ahorros.');
    return;
  }
  let catAhorros = estado.categoriasGasto.find((c) => c.id === 'ahorros' || c.nombre.toLowerCase() === 'ahorros');
  if (!catAhorros) {
    catAhorros = { id: 'ahorros', nombre: 'Ahorros', icono: '🐷', montoAsignado: 0 };
    estado.categoriasGasto.push(catAhorros);
  }
  const montoAnterior = Number(catAhorros.montoAsignado || 0);
  catAhorros.montoAsignado = montoAnterior + monto;
  estado.arrastreActivo = 0;
  estado.arrastreIgnoradoMes[mesActualISO()] = true;
  guardarEstado();
  renderTodo();
  mostrarUndo(`Se movieron ${formatoMoneda(monto)} a Ahorros`, () => {
    catAhorros.montoAsignado = montoAnterior;
    estado.arrastreActivo = monto;
    delete estado.arrastreIgnoradoMes[mesActualISO()];
    guardarEstado();
    renderTodo();
  });
});

document.getElementById('btn-arrastre-borrar')?.addEventListener('click', () => {
  const anterior = Number(estado.arrastreActivo || 0);
  const eraIgnorado = Boolean(estado.arrastreIgnoradoMes[mesActualISO()]);
  estado.arrastreActivo = 0;
  estado.arrastreIgnoradoMes[mesActualISO()] = true;
  guardarEstado();
  renderTodo();
  mostrarUndo('Arrastre eliminado (historial intacto)', () => {
    estado.arrastreActivo = anterior;
    if (!eraIgnorado) delete estado.arrastreIgnoradoMes[mesActualISO()];
    guardarEstado();
    renderTodo();
  });
});

// --- MODAL CONFIRMACIÓN INTELIGENTE ---
const modalConfirm = document.getElementById('modal-confirmar');
let confirmCallback = null;

function pedirConfirmacion(titulo, mensaje, onAccept) {
  document.getElementById('confirm-titulo').textContent = titulo;
  document.getElementById('confirm-mensaje').textContent = mensaje;
  confirmCallback = onAccept;
  modalConfirm?.classList.remove('hidden');
}

document.getElementById('btn-confirm-cancelar')?.addEventListener('click', () => {
  modalConfirm?.classList.add('hidden');
  confirmCallback = null;
});

document.getElementById('btn-confirm-aceptar')?.addEventListener('click', () => {
  const fn = confirmCallback;
  modalConfirm?.classList.add('hidden');
  confirmCallback = null;
  if (fn) fn();
});

// --- BARRA LATERAL ---
const drawer = document.getElementById('sidebar-drawer');
const backdrop = document.getElementById('drawer-backdrop');

function abrirMenu() { drawer?.classList.add('open'); backdrop?.classList.remove('hidden'); }
function cerrarMenu() { drawer?.classList.remove('open'); backdrop?.classList.add('hidden'); }

function cambiarVista(vista) {
  vistaActiva = vista;
  document.querySelectorAll('.app-view').forEach((sec) => sec.classList.toggle('hidden', sec.id !== `view-${vista}`));
  document.querySelectorAll('.nav-item').forEach((btn) => btn.classList.toggle('active', btn.dataset.view === vista));
  cerrarMenu();
  if (vista === 'estadisticas') renderGraficos();
}

document.getElementById('btn-abrir-menu')?.addEventListener('click', abrirMenu);
document.getElementById('btn-cerrar-menu')?.addEventListener('click', cerrarMenu);
backdrop?.addEventListener('click', cerrarMenu);
document.querySelectorAll('.nav-item').forEach((btn) => btn.addEventListener('click', () => cambiarVista(btn.dataset.view)));

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    cerrarMenu();
    cerrarModalDetalleCategoria();
    cerrarModalDetalleIngreso();
    ocultarAccionesTarjetas();
    modalConfirm?.classList.add('hidden');
  }
});

// --- AUTH GOOGLE ---
const btnLoginGoogle = document.getElementById('btn-login-google');
const btnLogoutGoogle = document.getElementById('btn-logout-google');

function mostrarAvisoAuth(mensaje) { if (authEstado) authEstado.textContent = mensaje; }

getRedirectResult(auth).catch((err) => {
  console.error('Error al completar redirect de Google:', err);
  mostrarAvisoAuth(`Error de acceso: ${err.code || 'revisa dominio/cookies'}`);
});

btnLoginGoogle?.addEventListener('click', async () => {
  const esStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const esBrave = Boolean(navigator.brave && (await navigator.brave.isBrave?.().catch(() => false)));
  mostrarAvisoAuth('Conectando con Google...');

  if (esStandalone || esBrave) {
    try { await signInWithRedirect(auth, googleProvider); return; } catch {}
  }

  try {
    await signInWithPopup(auth, googleProvider);
  } catch (err) {
    if (err.code === 'auth/popup-blocked' || err.code === 'auth/cancelled-popup-request') {
      mostrarAvisoAuth('Popup bloqueado; redirigiendo a Google...');
      await signInWithRedirect(auth, googleProvider);
      return;
    }
    if (err.code === 'auth/unauthorized-domain') {
      mostrarAvisoAuth('Dominio no autorizado en Firebase.');
      return;
    }
    mostrarAvisoAuth(`No se pudo iniciar sesión (${err.code || 'error'}).`);
  }
});

btnLogoutGoogle?.addEventListener('click', async () => {
  try { await signOut(auth); } catch (err) { console.error(err); }
});

onAuthStateChanged(auth, async (user) => {
  usuarioActual = user;
  if (user) {
    actualizarEstadoSync('Conectado');
    btnLoginGoogle?.classList.add('hidden');
    btnLogoutGoogle?.classList.remove('hidden');

    try {
      const ref = doc(db, 'usuarios', user.uid, 'finanzas', 'datos');
      const snap = await getDoc(ref);
      if (snap.exists()) {
        estado = fusionarEstado(
          { ...estado, actualizadoEn: localStorage.getItem(`${STORAGE_KEY}_ts`) || '' },
          snap.data()
        );
        verificarTransicionMes();
        guardarEstado(false);
        renderTodo();
      }
      await sincronizarNube();
    } catch (err) {
      console.error('Error al leer datos de Firestore:', err);
    }
  } else {
    if (authEstado) authEstado.textContent = 'Modo local (sin sesión)';
    btnLoginGoogle?.classList.remove('hidden');
    btnLogoutGoogle?.classList.add('hidden');
  }
});

// --- LONG-PRESS & ELIMINAR CON UNDO ---
function ocultarAccionesTarjetas() {
  document.querySelectorAll('.tile-actions').forEach((el) => el.classList.add('hidden'));
  document.querySelectorAll('.icon-tile.long-press-active').forEach((el) => el.classList.remove('long-press-active'));
  tarjetaAccionesActiva = null;
}

document.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.icon-tile')) ocultarAccionesTarjetas();
});

function eliminarIngreso(ingId) {
  if (estado.ingresos.length <= 1) { alert('Debes mantener al menos un ingreso.'); return; }
  const idx = estado.ingresos.findIndex((i) => i.id === ingId);
  if (idx === -1) return;
  const eliminado = estado.ingresos[idx];
  estado.ingresos.splice(idx, 1);
  registrarEliminado(ingId);
  guardarEstado(); renderTodo();
  mostrarUndo(`Ingreso "${eliminado.nombre}" eliminado`, () => {
    limpiarEliminado(ingId);
    estado.ingresos.splice(idx, 0, eliminado);
    guardarEstado(); renderTodo();
  });
}

function ejecutarBorradoCategoria(catId) {
  const catIdx = estado.categoriasGasto.findIndex((c) => c.id === catId);
  if (catIdx === -1) return;
  const catEliminada = estado.categoriasGasto[catIdx];
  const movsEliminados = estado.movimientos.filter((m) => m.categoriaId === catId);

  estado.categoriasGasto.splice(catIdx, 1);
  estado.movimientos = estado.movimientos.filter((m) => m.categoriaId !== catId);
  registrarEliminado(catId);
  movsEliminados.forEach((m) => registrarEliminado(m.id));
  guardarEstado(); renderTodo();

  mostrarUndo(`Categoría "${catEliminada.nombre}" eliminada`, () => {
    limpiarEliminado(catId);
    movsEliminados.forEach((m) => limpiarEliminado(m.id));
    estado.categoriasGasto.splice(catIdx, 0, catEliminada);
    estado.movimientos.push(...movsEliminados);
    guardarEstado(); renderTodo();
  });
}

function eliminarCategoriaGasto(catId) {
  const cat = estado.categoriasGasto.find((c) => c.id === catId);
  if (!cat) return;
  const count = estado.movimientos.filter((m) => m.categoriaId === catId).length;
  if (count > 0) {
    pedirConfirmacion(
      `Eliminar ${cat.nombre}`,
      `Esta categoría tiene ${count} gasto(s) registrado(s) en el historial. ¿Deseas eliminarla junto con sus movimientos?`,
      () => ejecutarBorradoCategoria(catId)
    );
    return;
  }
  ejecutarBorradoCategoria(catId);
}

// --- RESUMEN SOLO MES ACTUAL + DESPLEGABLE ARRASTRE ---
function renderResumen() {
  const mesAct = mesActualISO();
  const baseMes = estado.ingresos
    .filter((i) => !i.reiniciarEnCero && i.tipo !== 'extra')
    .reduce((acc, i) => acc + Number(i.montoBase || 0), 0);

  const cobrosMes = estado.ingresosReales
    .filter((r) => (r.fechaISO || '').startsWith(mesAct))
    .reduce((acc, r) => acc + Number(r.monto || 0), 0);

  const ingresosMes = baseMes + cobrosMes;
  const gastosMes = estado.movimientos
    .filter((m) => (m.fechaISO || '').startsWith(mesAct))
    .reduce((acc, m) => acc + Number(m.monto || 0), 0);
  const saldoMes = ingresosMes - gastosMes;

  const arrastreActivo = estado.arrastreIgnoradoMes?.[mesAct] ? 0 : Number(estado.arrastreActivo || 0);
  const saldoTotal = saldoMes + arrastreActivo;

  document.getElementById('total-ingresos').textContent = formatoMoneda(ingresosMes);
  document.getElementById('total-gastos').textContent = formatoMoneda(gastosMes);
  document.getElementById('saldo-disponible').textContent = formatoMoneda(saldoMes);
  document.getElementById('arrastre-activo-valor').textContent = formatoMoneda(arrastreActivo);
  document.getElementById('saldo-total-valor').textContent = formatoMoneda(saldoTotal);
}

// --- ARRASTRAR INGRESOS Y CATEGORÍAS ---
const dragGhost = document.getElementById('drag-ghost');
let arrastrandoActivo = false;

function limpiarResaltadoGastos() {
  document.querySelectorAll('.icon-tile.gasto').forEach((el) => el.classList.remove('drag-over'));
}

function detectarCategoriaBajoPunto(x, y) {
  for (const tile of document.querySelectorAll('.icon-tile.gasto')) {
    const r = tile.getBoundingClientRect();
    if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return tile;
  }
  return null;
}

function crearSlotMas(tipo) {
  const esIngreso = tipo === 'ingreso';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = esIngreso ? 'slot-mas-ingreso' : 'slot-mas-gasto';
  btn.setAttribute('aria-label', esIngreso ? 'Agregar categoría de ingreso' : 'Agregar categoría de gasto');
  btn.innerHTML = `
    <span class="slot-mas-simbolo">+</span>
    <span class="slot-mas-texto">Nueva</span>
  `;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    ocultarAccionesTarjetas();
    if (esIngreso) abrirModalIngreso(null);
    else abrirModalCategoria(null);
  });
  return btn;
}

function renderIngresos() {
  const cont = document.getElementById('ingresos-list');
  cont.innerHTML = '';
  const mesAct = mesActualISO();

  estado.ingresos.forEach((ing) => {
    const esExtra = ing.reiniciarEnCero || ing.tipo === 'extra';
    const cobrosMesFuente = estado.ingresosReales
      .filter((r) => r.ingresoId === ing.id && (r.fechaISO || '').startsWith(mesAct))
      .reduce((acc, r) => acc + Number(r.monto || 0), 0);

    const montoVisible = esExtra
      ? cobrosMesFuente
      : Number(ing.montoBase || 0) + cobrosMesFuente;

    const tile = document.createElement('div');
    tile.className = 'icon-tile ingreso';
    tile.dataset.id = ing.id;
    tile.innerHTML = `
      <div class="tile-actions hidden">
        <button type="button" class="btn-action-icon edit" title="Editar" aria-label="Editar">✏️</button>
        <button type="button" class="btn-action-icon delete" title="Eliminar" aria-label="Eliminar">✕</button>
      </div>
      <span class="icon-symbol">${ing.icono}</span>
      <span class="icon-label">${ing.nombre}</span>
      <span class="icon-meta">${formatoMoneda(montoVisible)}</span>
      <span class="icon-submeta">${esExtra ? 'Extra (mes)' : 'Base prog.'}</span>
    `;

    const actions = tile.querySelector('.tile-actions');
    tile.querySelector('.edit').addEventListener('pointerdown', (e) => e.stopPropagation());
    tile.querySelector('.edit').addEventListener('click', (e) => { e.stopPropagation(); ocultarAccionesTarjetas(); abrirModalIngreso(ing.id); });
    tile.querySelector('.delete').addEventListener('pointerdown', (e) => e.stopPropagation());
    tile.querySelector('.delete').addEventListener('click', (e) => { e.stopPropagation(); ocultarAccionesTarjetas(); eliminarIngreso(ing.id); });

    let pressTimer = null, startX = 0, startY = 0, longPressTriggered = false, draggingStarted = false;
    const cancelarTimer = () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } };

    tile.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.tile-actions')) return;
      if (tarjetaAccionesActiva && tarjetaAccionesActiva !== tile) ocultarAccionesTarjetas();
      e.preventDefault();
      startX = e.clientX; startY = e.clientY;
      longPressTriggered = false; draggingStarted = false;
      ingresoArrastradoId = ing.id;

      pressTimer = setTimeout(() => {
        if (draggingStarted) return;
        longPressTriggered = true; arrastrandoActivo = false;
        dragGhost?.classList.add('hidden');
        limpiarResaltadoGastos();
        ocultarAccionesTarjetas();
        tile.classList.add('long-press-active');
        actions.classList.remove('hidden');
        tarjetaAccionesActiva = tile;
      }, LONG_PRESS_MS);

      tile.setPointerCapture(e.pointerId);
    });

    tile.addEventListener('pointermove', (e) => {
      if (ingresoArrastradoId !== ing.id || longPressTriggered) return;
      if (!draggingStarted && (Math.abs(e.clientX - startX) > MOVE_CANCEL_PX || Math.abs(e.clientY - startY) > MOVE_CANCEL_PX)) {
        cancelarTimer();
        draggingStarted = true; arrastrandoActivo = true;
        if (dragGhost) {
          dragGhost.innerHTML = `<span>${ing.icono}</span><span>${ing.nombre}</span>`;
          dragGhost.style.left = `${e.clientX}px`; dragGhost.style.top = `${e.clientY}px`;
          dragGhost.classList.remove('hidden');
        }
      }
      if (draggingStarted && arrastrandoActivo) {
        if (dragGhost) { dragGhost.style.left = `${e.clientX}px`; dragGhost.style.top = `${e.clientY}px`; }
        limpiarResaltadoGastos();
        const target = detectarCategoriaBajoPunto(e.clientX, e.clientY);
        if (target) target.classList.add('drag-over');
      }
    });

    const finalizar = (e) => {
      cancelarTimer();
      if (ingresoArrastradoId !== ing.id) return;
      if (draggingStarted && arrastrandoActivo) {
        const target = detectarCategoriaBajoPunto(e.clientX, e.clientY);
        limpiarResaltadoGastos();
        dragGhost?.classList.add('hidden');
        arrastrandoActivo = false; draggingStarted = false;
        if (target?.dataset.id) abrirModalGastoNuevo(ing.id, target.dataset.id);
        else ingresoArrastradoId = null;
        return;
      }
      draggingStarted = false; arrastrandoActivo = false;
      dragGhost?.classList.add('hidden');
      if (!longPressTriggered && actions.classList.contains('hidden')) {
        abrirModalDetalleIngreso(ing.id);
      }
      ingresoArrastradoId = null;
    };

    tile.addEventListener('pointerup', finalizar);
    tile.addEventListener('pointercancel', finalizar);
    cont.appendChild(tile);
  });

  cont.appendChild(crearSlotMas('ingreso'));
}

function renderGastos() {
  const cont = document.getElementById('gastos-list');
  cont.innerHTML = '';
  const mesAct = mesActualISO();

  estado.categoriasGasto.forEach((cat) => {
    const gastadoMesCat = estado.movimientos
      .filter((m) => m.categoriaId === cat.id && (m.fechaISO || '').startsWith(mesAct))
      .reduce((acc, m) => acc + Number(m.monto || 0), 0);
    const asignado = Number(cat.montoAsignado || 0);
    const superaMonto = estado.config?.alertaPresupuesto !== false && asignado > 0 && gastadoMesCat > asignado;
    const submetaHtml = asignado > 0 ? `<span class="icon-submeta">${formatoMoneda(asignado)}</span>` : '';

    const tile = document.createElement('div');
    tile.className = `icon-tile gasto${superaMonto ? ' over-budget' : ''}`;
    tile.dataset.id = cat.id;
    tile.innerHTML = `
      <div class="tile-actions hidden">
        <button type="button" class="btn-action-icon edit" title="Editar" aria-label="Editar">✏️</button>
        <button type="button" class="btn-action-icon delete" title="Eliminar" aria-label="Eliminar">✕</button>
      </div>
      <span class="icon-symbol">${cat.icono}</span>
      <span class="icon-label">${cat.nombre}</span>
      <span class="icon-meta">${formatoMoneda(gastadoMesCat)}</span>
      ${submetaHtml}
    `;

    const actions = tile.querySelector('.tile-actions');
    tile.querySelector('.edit').addEventListener('pointerdown', (e) => e.stopPropagation());
    tile.querySelector('.edit').addEventListener('click', (e) => { e.stopPropagation(); ocultarAccionesTarjetas(); abrirModalCategoria(cat.id); });
    tile.querySelector('.delete').addEventListener('pointerdown', (e) => e.stopPropagation());
    tile.querySelector('.delete').addEventListener('click', (e) => { e.stopPropagation(); ocultarAccionesTarjetas(); eliminarCategoriaGasto(cat.id); });

    let pressTimer = null, longPressTriggered = false;
    const cancelarTimer = () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } };

    tile.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.tile-actions')) return;
      if (tarjetaAccionesActiva && tarjetaAccionesActiva !== tile) ocultarAccionesTarjetas();
      longPressTriggered = false;
      pressTimer = setTimeout(() => {
        longPressTriggered = true;
        ocultarAccionesTarjetas();
        tile.classList.add('long-press-active');
        actions.classList.remove('hidden');
        tarjetaAccionesActiva = tile;
      }, LONG_PRESS_MS);
    });

    tile.addEventListener('pointermove', cancelarTimer);
    tile.addEventListener('pointercancel', cancelarTimer);
    tile.addEventListener('pointerup', () => {
      cancelarTimer();
      if (!longPressTriggered && actions.classList.contains('hidden')) abrirModalDetalleCategoria(cat.id);
    });
    cont.appendChild(tile);
  });

  cont.appendChild(crearSlotMas('gasto'));
}

// --- MODAL DETALLE DE INGRESO (CIERRE HISTÓRICO MES ANTERIOR) ---
const modalDetalleIngreso = document.getElementById('modal-detalle-ingreso');

function abrirModalDetalleIngreso(ingId) {
  const ing = estado.ingresos.find((i) => i.id === ingId);
  if (!ing) return;
  ingresoDetalleId = ingId;
  const mesAct = mesActualISO();
  const mesPrev = mesAnteriorISO(mesAct);
  const cierrePrev = calcularCierreHistoricoMes(mesPrev);

  const cobrosMes = estado.ingresosReales
    .filter((r) => r.ingresoId === ingId && (r.fechaISO || '').startsWith(mesAct))
    .reduce((acc, r) => acc + Number(r.monto || 0), 0);
  const baseActual = ing.reiniciarEnCero || ing.tipo === 'extra' ? 0 : Number(ing.montoBase || 0);

  document.getElementById('detalle-ing-titulo').textContent = `${ing.icono} ${ing.nombre}`;
  document.getElementById('detalle-ing-mes').textContent = `Mes actual: ${mesAct} · Cierre anterior: ${mesPrev}`;

  document.getElementById('detalle-ing-contenido').innerHTML = `
    <div class="detalle-ingreso-fila"><span>Tipo de fuente</span><strong>${ing.reiniciarEnCero || ing.tipo === 'extra' ? 'Extra (reinicia en 0)' : 'Base programado'}</strong></div>
    <div class="detalle-ingreso-fila"><span>Programado este mes</span><strong>${formatoMoneda(baseActual)}</strong></div>
    <div class="detalle-ingreso-fila"><span>Cobros reales este mes</span><strong>${formatoMoneda(cobrosMes)}</strong></div>
    <hr style="border-color: var(--border); opacity: 0.4;" />
    <div class="detalle-ingreso-fila"><span>${mesPrev} · Cobrado real</span><span>${formatoMoneda(cierrePrev.cobradoTotal)}</span></div>
    <div class="detalle-ingreso-fila"><span>${mesPrev} · Gastado real</span><span>-${formatoMoneda(cierrePrev.gastadoTotal)}</span></div>
    <div class="detalle-ingreso-fila"><span>Sobrante real ${mesPrev}</span><strong>${formatoMoneda(cierrePrev.sobranteReal)}</strong></div>
  `;

  modalDetalleIngreso.classList.remove('hidden');
}

function cerrarModalDetalleIngreso() {
  modalDetalleIngreso?.classList.add('hidden');
  ingresoDetalleId = null;
}

document.getElementById('btn-cerrar-detalle-ing')?.addEventListener('click', cerrarModalDetalleIngreso);
document.getElementById('btn-cerrar-detalle-ing-btn')?.addEventListener('click', cerrarModalDetalleIngreso);
document.getElementById('btn-editar-ing-desde-detalle')?.addEventListener('click', () => {
  if (!ingresoDetalleId) return;
  const id = ingresoDetalleId;
  cerrarModalDetalleIngreso();
  abrirModalIngreso(id);
});

// --- RECURRENTES ---
function periodoActual(freq) {
  const hoy = fechaHoyISO();
  if (freq === 'weekly') {
    const d = new Date(`${hoy}T00:00:00`);
    const inicioAno = new Date(d.getFullYear(), 0, 1);
    const semana = Math.ceil(((d - inicioAno) / 86400000 + inicioAno.getDay() + 1) / 7);
    return `${d.getFullYear()}-W${String(semana).padStart(2, '0')}`;
  }
  return hoy.slice(0, 7);
}

function aplicarRecurrente(recId) {
  const rec = estado.recurrentes.find((r) => r.id === recId);
  if (!rec) return;
  estado.movimientos.push({
    id: crypto.randomUUID(),
    ingresoId: estado.ingresos[0]?.id || 'sueldo',
    categoriaId: rec.categoriaId,
    monto: Number(rec.monto || 0),
    metodoPago: rec.metodoPago || 'Efectivo',
    descripcion: rec.descripcion || 'Gasto recurrente',
    fechaISO: fechaHoyISO()
  });
  rec.ultimoPeriodo = periodoActual(rec.frecuencia);
  guardarEstado(); renderTodo();
}

function renderRecurrentes() {
  const ul = document.getElementById('recurrentes-list');
  if (!ul) return;
  ul.innerHTML = '';
  if (estado.recurrentes.length === 0) {
    ul.innerHTML = `<li style="color: var(--muted);">Sin gastos recurrentes programados.</li>`;
    return;
  }
  estado.recurrentes.forEach((rec) => {
    const cat = estado.categoriasGasto.find((c) => c.id === rec.categoriaId);
    const aplicado = rec.ultimoPeriodo === periodoActual(rec.frecuencia);
    const li = document.createElement('li');
    li.innerHTML = `
      <div>
        <strong>${cat ? `${cat.icono} ${cat.nombre}` : 'Gasto'} — ${rec.descripcion}</strong>
        <div style="font-size: 0.76rem; color: var(--muted);">${rec.frecuencia === 'weekly' ? 'Semanal' : 'Mensual'} · Día ${rec.dia} · ${rec.metodoPago} · ${aplicado ? 'Aplicado' : 'Pendiente'}</div>
      </div>
      <div class="historial-actions">
        <span class="monto-gasto">-${formatoMoneda(rec.monto)}</span>
        <div>
          <button type="button" class="btn-mini btn-aplicar-uno">${aplicado ? 'Repetir hoy' : 'Aplicar'}</button>
          <button type="button" class="btn-mini btn-borrar-rec">Eliminar</button>
        </div>
      </div>
    `;
    li.querySelector('.btn-aplicar-uno').addEventListener('click', () => aplicarRecurrente(rec.id));
    li.querySelector('.btn-borrar-rec').addEventListener('click', () => {
      const idx = estado.recurrentes.findIndex((r) => r.id === rec.id);
      if (idx === -1) return;
      const eliminado = estado.recurrentes[idx];
      estado.recurrentes.splice(idx, 1);
      registrarEliminado(rec.id);
      guardarEstado(); renderTodo();
      mostrarUndo(`Recurrente "${eliminado.descripcion}" eliminado`, () => {
        limpiarEliminado(rec.id);
        estado.recurrentes.splice(idx, 0, eliminado);
        guardarEstado(); renderTodo();
      });
    });
    ul.appendChild(li);
  });
}

document.getElementById('btn-aplicar-recurrentes')?.addEventListener('click', () => {
  let aplicados = 0;
  estado.recurrentes.forEach((rec) => {
    if (rec.ultimoPeriodo !== periodoActual(rec.frecuencia)) { aplicarRecurrente(rec.id); aplicados += 1; }
  });
  if (aplicados === 0) alert('No hay gastos recurrentes pendientes en este periodo.');
});

// --- MODAL DETALLE DE CATEGORÍA ---
const modalDetalleCategoria = document.getElementById('modal-detalle-categoria');

function abrirModalDetalleCategoria(catId) {
  const cat = estado.categoriasGasto.find((c) => c.id === catId);
  if (!cat) return;
  categoriaDetalleId = catId;
  const mesAct = mesActualISO();
  const movsCat = estado.movimientos.filter((m) => m.categoriaId === catId && (m.fechaISO || '').startsWith(mesAct));
  const gastado = movsCat.reduce((acc, m) => acc + Number(m.monto || 0), 0);
  const asignado = Number(cat.montoAsignado || 0);

  document.getElementById('detalle-cat-titulo').textContent = `${cat.icono} ${cat.nombre}`;
  document.getElementById('detalle-cat-resumen').textContent =
    `Mes ${mesAct} · Gastado: ${formatoMoneda(gastado)}${asignado > 0 ? ` · Asignado: ${formatoMoneda(asignado)}` : ''}`;

  const ul = document.getElementById('detalle-cat-lista');
  ul.innerHTML = '';
  if (movsCat.length === 0) {
    ul.innerHTML = `<li style="color: var(--muted);">Sin gastos en este mes. (El historial completo está en Historial).</li>`;
  } else {
    [...movsCat].reverse().forEach((mov) => {
      const ing = estado.ingresos.find((i) => i.id === mov.ingresoId);
      const li = document.createElement('li');
      li.innerHTML = `
        <div>
          <strong>${mov.descripcion || 'Sin descripción'}</strong>
          <div style="font-size: 0.76rem; color: var(--muted);">${ing ? `${ing.icono} ${ing.nombre}` : 'Ingreso'} · ${mov.metodoPago || 'Efectivo'} · ${mov.fechaISO || ''}</div>
        </div>
        <div class="historial-actions">
          <span class="monto-gasto">-${formatoMoneda(mov.monto)}</span>
          <div>
            <button type="button" class="btn-mini btn-repetir-mov">Repetir</button>
            <button type="button" class="btn-mini btn-editar-mov">Editar</button>
            <button type="button" class="btn-mini btn-borrar-mov">Eliminar</button>
          </div>
        </div>
      `;
      li.querySelector('.btn-repetir-mov').addEventListener('click', () => { repetirGasto(mov.id); abrirModalDetalleCategoria(catId); });
      li.querySelector('.btn-editar-mov').addEventListener('click', () => { cerrarModalDetalleCategoria(); abrirModalEditarGasto(mov.id); });
      li.querySelector('.btn-borrar-mov').addEventListener('click', () => { borrarGastoConUndo(mov.id); abrirModalDetalleCategoria(catId); });
      ul.appendChild(li);
    });
  }
  modalDetalleCategoria.classList.remove('hidden');
}

function cerrarModalDetalleCategoria() { modalDetalleCategoria?.classList.add('hidden'); categoriaDetalleId = null; }
document.getElementById('btn-cerrar-detalle-cat')?.addEventListener('click', cerrarModalDetalleCategoria);
document.getElementById('btn-agregar-gasto-cat')?.addEventListener('click', () => {
  if (!categoriaDetalleId) return;
  const catId = categoriaDetalleId; cerrarModalDetalleCategoria();
  abrirModalGastoNuevo(estado.ingresos[0]?.id || 'sueldo', catId);
});
document.getElementById('btn-editar-cat-desde-detalle')?.addEventListener('click', () => {
  if (!categoriaDetalleId) return;
  const catId = categoriaDetalleId; cerrarModalDetalleCategoria(); abrirModalCategoria(catId);
});

// --- ESTADÍSTICAS Y GRÁFICOS CANVAS ---
function obtenerMesesDisponibles() {
  const setMeses = new Set([mesActualISO()]);
  estado.movimientos.forEach((m) => m.fechaISO && setMeses.add(m.fechaISO.slice(0, 7)));
  estado.ingresosReales.forEach((r) => r.fechaISO && setMeses.add(r.fechaISO.slice(0, 7)));
  return [...setMeses].sort().reverse();
}

function renderGraficos() {
  const mesSel = document.getElementById('select-mes')?.value || mesActualISO();
  const movsMes = estado.movimientos.filter((m) => (m.fechaISO || '').startsWith(mesSel));

  const canvasDona = document.getElementById('canvas-dona');
  if (canvasDona) {
    const ctx = canvasDona.getContext('2d');
    ctx.clearRect(0, 0, canvasDona.width, canvasDona.height);
    const datos = estado.categoriasGasto
      .map((c) => ({ nombre: c.nombre, monto: movsMes.filter((m) => m.categoriaId === c.id).reduce((a, m) => a + Number(m.monto || 0), 0) }))
      .filter((d) => d.monto > 0);
    const total = datos.reduce((a, d) => a + d.monto, 0);
    const colores = ['#22c55e', '#38bdf8', '#f59e0b', '#f87171', '#a78bfa', '#ec4899', '#14b8a6', '#fb923c'];

    if (total === 0) {
      ctx.fillStyle = '#94a3b8'; ctx.font = '13px system-ui'; ctx.fillText('Sin gastos en este mes', 65, 115);
    } else {
      let ang = -Math.PI / 2;
      datos.forEach((d, idx) => {
        const slice = (d.monto / total) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(110, 110); ctx.arc(110, 110, 78, ang, ang + slice); ctx.closePath();
        ctx.fillStyle = colores[idx % colores.length]; ctx.fill(); ang += slice;
      });
      ctx.beginPath(); ctx.arc(110, 110, 46, 0, Math.PI * 2);
      ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--panel').trim() || '#1e293b'; ctx.fill();
      datos.slice(0, 5).forEach((d, idx) => {
        const y = 34 + idx * 34;
        ctx.fillStyle = colores[idx % colores.length]; ctx.fillRect(204, y - 9, 10, 10);
        ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--text').trim() || '#f8fafc';
        ctx.font = '11px system-ui'; ctx.fillText(d.nombre.slice(0, 10), 220, y);
      });
    }
  }

  const canvasComp = document.getElementById('canvas-comparativa');
  if (canvasComp) {
    const ctx = canvasComp.getContext('2d');
    ctx.clearRect(0, 0, canvasComp.width, canvasComp.height);
    const mesPrev = mesAnteriorISO(mesSel);
    const totalActual = movsMes.reduce((a, m) => a + Number(m.monto || 0), 0);
    const totalPrev = estado.movimientos.filter((m) => (m.fechaISO || '').startsWith(mesPrev)).reduce((a, m) => a + Number(m.monto || 0), 0);
    const maxVal = Math.max(totalActual, totalPrev, 1);

    [
      { label: mesPrev, val: totalPrev, color: '#64748b' },
      { label: mesSel, val: totalActual, color: '#22c55e' }
    ].forEach((b, i) => {
      const x = 60 + i * 125;
      const h = Math.round((b.val / maxVal) * 130);
      const y = 175 - h;
      ctx.fillStyle = b.color; ctx.fillRect(x, y, 64, h);
      ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--text').trim() || '#f8fafc';
      ctx.font = '12px system-ui'; ctx.fillText(b.label, x, 198); ctx.fillText(formatoMoneda(b.val), x - 8, Math.max(18, y - 8));
    });
  }
}

function renderEstadisticas() {
  const selectMes = document.getElementById('select-mes');
  const meses = obtenerMesesDisponibles();
  const mesPrevio = selectMes.value;
  selectMes.innerHTML = meses.map((mes) => `<option value="${mes}">${mes}</option>`).join('');
  selectMes.value = mesPrevio && meses.includes(mesPrevio) ? mesPrevio : meses[0];

  const mesSeleccionado = selectMes.value;
  const movsMes = estado.movimientos.filter((m) => (m.fechaISO || '').startsWith(mesSeleccionado));
  const cobrosMes = estado.ingresosReales.filter((r) => (r.fechaISO || '').startsWith(mesSeleccionado)).reduce((acc, r) => acc + Number(r.monto || 0), 0);
  const totalMes = movsMes.reduce((acc, m) => acc + Number(m.monto || 0), 0);
  const baseIngresos = estado.ingresos.filter((i) => !i.reiniciarEnCero && i.tipo !== 'extra').reduce((acc, i) => acc + Number(i.montoBase || 0), 0);
  const diasConGasto = new Set(movsMes.map((m) => m.fechaISO)).size;
  const promedioDiario = diasConGasto > 0 ? totalMes / diasConGasto : 0;

  document.getElementById('resumen-mensual-cards').innerHTML = `
    <div class="mini-card"><span>Gasto del mes</span><strong>${formatoMoneda(totalMes)}</strong></div>
    <div class="mini-card"><span>Ingresos del mes</span><strong>${formatoMoneda(baseIngresos + cobrosMes)}</strong></div>
    <div class="mini-card"><span>Días con gasto</span><strong>${diasConGasto}</strong></div>
    <div class="mini-card"><span>Promedio día activo</span><strong>${formatoMoneda(promedioDiario)}</strong></div>
  `;

  const barsCont = document.getElementById('estadisticas-categorias');
  const porCategoria = estado.categoriasGasto
    .map((cat) => ({ ...cat, monto: movsMes.filter((m) => m.categoriaId === cat.id).reduce((a, m) => a + Number(m.monto || 0), 0) }))
    .filter((c) => c.monto > 0 || Number(c.montoAsignado || 0) > 0)
    .sort((a, b) => b.monto - a.monto);

  barsCont.innerHTML = porCategoria.length === 0
    ? `<p class="hint">Sin movimientos en este mes.</p>`
    : porCategoria.map((item) => {
        const pct = totalMes > 0 ? Math.min(100, (item.monto / totalMes) * 100) : 0;
        const asigTxt = Number(item.montoAsignado || 0) > 0 ? ` / ${formatoMoneda(item.montoAsignado)}` : '';
        return `<div class="bar-row"><div class="bar-header"><span>${item.icono} ${item.nombre} (${pct.toFixed(0)}%)</span><strong>${formatoMoneda(item.monto)}${asigTxt}</strong></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div></div>`;
      }).join('');

  const flujoCont = document.getElementById('flujo-diario');
  if (movsMes.length === 0) {
    flujoCont.innerHTML = `<p class="hint">No hay gastos diarios registrados en este mes.</p>`;
  } else {
    const porDia = {};
    movsMes.forEach((m) => { (porDia[m.fechaISO || fechaHoyISO()] ||= []).push(m); });
    flujoCont.innerHTML = Object.keys(porDia).sort().reverse().map((dia) => {
      const items = porDia[dia];
      const sub = items.reduce((a, i) => a + Number(i.monto || 0), 0);
      const filas = items.map((mov) => {
        const cat = estado.categoriasGasto.find((c) => c.id === mov.categoriaId);
        return `<div class="dia-item"><span>${cat ? `${cat.icono} ${cat.nombre}` : 'Gasto'} · ${mov.descripcion}</span><strong>-${formatoMoneda(mov.monto)}</strong></div>`;
      }).join('');
      return `<div class="dia-bloque"><div class="dia-header"><span>📅 ${dia}</span><span>-${formatoMoneda(sub)}</span></div><div class="dia-items">${filas}</div></div>`;
    }).join('');
  }
  renderGraficos();
}

// --- HISTORIAL ---
function actualizarFiltroCategorias() {
  const selectFiltro = document.getElementById('filtro-categoria');
  if (!selectFiltro) return;
  const actual = selectFiltro.value || 'todas';
  selectFiltro.innerHTML = `<option value="todas">Todas</option>` + estado.categoriasGasto.map((c) => `<option value="${c.id}">${c.icono} ${c.nombre}</option>`).join('');
  selectFiltro.value = [...selectFiltro.options].some((o) => o.value === actual) ? actual : 'todas';
}

function repetirGasto(movId) {
  const orig = estado.movimientos.find((m) => m.id === movId);
  if (!orig) return;
  estado.movimientos.push({
    id: crypto.randomUUID(), ingresoId: orig.ingresoId, categoriaId: orig.categoriaId,
    monto: Number(orig.monto || 0), metodoPago: orig.metodoPago || 'Efectivo',
    descripcion: orig.descripcion || 'Sin descripción', fechaISO: fechaHoyISO()
  });
  guardarEstado(); renderTodo();
}

function borrarGastoConUndo(movId) {
  const idx = estado.movimientos.findIndex((m) => m.id === movId);
  if (idx === -1) return;
  const eliminado = estado.movimientos[idx];
  estado.movimientos.splice(idx, 1);
  registrarEliminado(movId);
  guardarEstado(); renderTodo();
  mostrarUndo(`Gasto "${eliminado.descripcion}" eliminado`, () => {
    limpiarEliminado(movId);
    estado.movimientos.splice(idx, 0, eliminado);
    guardarEstado(); renderTodo();
  });
}

function renderHistorial() {
  actualizarFiltroCategorias();
  const filtroTexto = (document.getElementById('filtro-texto')?.value || '').trim().toLowerCase();
  const filtroTipo = document.getElementById('filtro-tipo')?.value || 'todos';
  const filtroCat = document.getElementById('filtro-categoria')?.value || 'todas';
  const filtroMes = document.getElementById('filtro-mes-hist')?.value || '';

  const ul = document.getElementById('historial-list');
  ul.innerHTML = '';
  const items = [];

  if (filtroTipo !== 'ingreso') {
    estado.movimientos.forEach((m) => {
      if (filtroCat !== 'todas' && m.categoriaId !== filtroCat) return;
      if (filtroMes && !(m.fechaISO || '').startsWith(filtroMes)) return;
      const cat = estado.categoriasGasto.find((c) => c.id === m.categoriaId);
      const ing = estado.ingresos.find((i) => i.id === m.ingresoId);
      const desc = m.descripcion || 'Sin descripción';
      if (filtroTexto && !desc.toLowerCase().includes(filtroTexto) && !(cat?.nombre || '').toLowerCase().includes(filtroTexto)) return;
      items.push({ tipo: 'gasto', raw: m, cat, ing, desc, fechaISO: m.fechaISO || '' });
    });
  }

  if (filtroTipo !== 'gasto' && filtroCat === 'todas') {
    estado.ingresosReales.forEach((r) => {
      if (filtroMes && !(r.fechaISO || '').startsWith(filtroMes)) return;
      const ing = estado.ingresos.find((i) => i.id === r.ingresoId);
      const desc = r.descripcion || 'Ingreso registrado';
      if (filtroTexto && !desc.toLowerCase().includes(filtroTexto) && !(ing?.nombre || '').toLowerCase().includes(filtroTexto)) return;
      items.push({ tipo: 'ingreso', raw: r, ing, desc, fechaISO: r.fechaISO || '' });
    });
  }

  if (items.length === 0) { ul.innerHTML = `<li style="color: var(--muted);">Sin movimientos que coincidan con el filtro.</li>`; return; }

  items.reverse().forEach((item) => {
    const li = document.createElement('li');
    if (item.tipo === 'gasto') {
      const mov = item.raw;
      li.innerHTML = `
        <div>
          <strong>${item.cat ? `${item.cat.icono} ${item.cat.nombre}` : 'Categoría'}</strong> — ${item.desc}
          <div style="font-size: 0.76rem; color: var(--muted);">${item.ing ? `${item.ing.icono} ${item.ing.nombre}` : 'Ingreso'} · ${mov.metodoPago || 'Efectivo'} · ${item.fechaISO}</div>
        </div>
        <div class="historial-actions">
          <span class="monto-gasto">-${formatoMoneda(mov.monto)}</span>
          <div>
            <button type="button" class="btn-mini btn-repetir-mov">Repetir</button>
            <button type="button" class="btn-mini btn-editar-mov">Editar</button>
            <button type="button" class="btn-mini btn-borrar-mov">Eliminar</button>
          </div>
        </div>
      `;
      li.querySelector('.btn-repetir-mov').addEventListener('click', () => repetirGasto(mov.id));
      li.querySelector('.btn-editar-mov').addEventListener('click', () => abrirModalEditarGasto(mov.id));
      li.querySelector('.btn-borrar-mov').addEventListener('click', () => borrarGastoConUndo(mov.id));
    } else {
      const cobro = item.raw;
      li.innerHTML = `
        <div>
          <strong>${item.ing ? `${item.ing.icono} ${item.ing.nombre}` : 'Ingreso'}</strong> — ${item.desc}
          <div style="font-size: 0.76rem; color: var(--muted);">Ingreso real · ${item.fechaISO}</div>
        </div>
        <div class="historial-actions">
          <span class="monto-ingreso">+${formatoMoneda(cobro.monto)}</span>
          <button type="button" class="btn-mini btn-borrar-cobro">Eliminar</button>
        </div>
      `;
      li.querySelector('.btn-borrar-cobro').addEventListener('click', () => {
        const idx = estado.ingresosReales.findIndex((r) => r.id === cobro.id);
        if (idx === -1) return;
        const eliminado = estado.ingresosReales[idx];
        estado.ingresosReales.splice(idx, 1);
        registrarEliminado(cobro.id);
        guardarEstado(); renderTodo();
        mostrarUndo(`Ingreso "${eliminado.descripcion}" eliminado`, () => {
          limpiarEliminado(cobro.id);
          estado.ingresosReales.splice(idx, 0, eliminado);
          guardarEstado(); renderTodo();
        });
      });
    }
    ul.appendChild(li);
  });
}

function renderExportar() {
  const contador = document.getElementById('export-contador');
  if (!contador) return;
  contador.textContent = `${estado.movimientos.length + estado.ingresosReales.length} movimientos listos para exportar`;
}

function renderTodo() {
  verificarTransicionMes();
  aplicarPreferenciasVisuales();
  renderResumen();
  renderIngresos();
  renderGastos();
  renderRecurrentes();
  renderEstadisticas();
  renderHistorial();
  renderExportar();
}

document.getElementById('select-mes')?.addEventListener('change', renderEstadisticas);
['filtro-texto', 'filtro-tipo', 'filtro-categoria', 'filtro-mes-hist'].forEach((id) => {
  document.getElementById(id)?.addEventListener('input', renderHistorial);
  document.getElementById(id)?.addEventListener('change', renderHistorial);
});

// --- EXPORTAR CSV / JSON & IMPORTAR ---
function escaparCSV(valor) { return `"${String(valor ?? '').replace(/"/g, '""')}"`; }
function descargarArchivo(contenido, nombre, mime) {
  const blob = new Blob([contenido], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = nombre;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

document.getElementById('btn-exportar-excel')?.addEventListener('click', () => {
  const enc = ['Fecha', 'Tipo', 'Categoria/Fuente', 'Descripcion', 'Metodo de pago', 'Monto', 'Moneda'];
  const filasG = estado.movimientos.map((m) => {
    const cat = estado.categoriasGasto.find((c) => c.id === m.categoriaId);
    return [escaparCSV(m.fechaISO), escaparCSV('Gasto'), escaparCSV(cat?.nombre || 'Sin categoría'), escaparCSV(m.descripcion), escaparCSV(m.metodoPago || 'Efectivo'), escaparCSV((-Number(m.monto || 0)).toFixed(2)), escaparCSV(estado.config.moneda)].join(';');
  });
  const filasI = estado.ingresosReales.map((r) => {
    const ing = estado.ingresos.find((i) => i.id === r.ingresoId);
    return [escaparCSV(r.fechaISO), escaparCSV('Ingreso'), escaparCSV(ing?.nombre || 'Ingreso'), escaparCSV(r.descripcion), escaparCSV('—'), escaparCSV(Number(r.monto || 0).toFixed(2)), escaparCSV(estado.config.moneda)].join(';');
  });
  descargarArchivo('\uFEFF' + [enc.join(';'), ...filasG, ...filasI].join('\r\n'), `finanzas_${fechaHoyISO()}.csv`, 'text/csv;charset=utf-8;');
});

document.getElementById('btn-exportar-json')?.addEventListener('click', () => {
  descargarArchivo(JSON.stringify(estado, null, 2), `respaldo_finanzas_${fechaHoyISO()}.json`, 'application/json');
});

document.getElementById('input-importar-respaldo')?.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const texto = await file.text();
  if (file.name.toLowerCase().endsWith('.json')) {
    try { estado = normalizarEstado(JSON.parse(texto)); guardarEstado(); renderTodo(); alert('Respaldo JSON restaurado correctamente.'); }
    catch { alert('Archivo JSON inválido.'); }
  } else {
    const lineas = texto.replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean);
    if (lineas.length < 2) return;
    const sep = lineas[0].includes(';') ? ';' : ',';
    let importados = 0;
    for (let i = 1; i < lineas.length; i += 1) {
      const cols = lineas[i].split(sep).map((c) => c.replace(/^"|"$/g, '').replace(/""/g, '"').trim());
      const [fechaISO, tipo, catNombre, desc, metodo, montoStr] = cols;
      const montoNum = Math.abs(parseFloat(montoStr));
      if (!montoNum || Number.isNaN(montoNum)) continue;
      if ((tipo || '').toLowerCase() === 'ingreso') {
        const ing = estado.ingresos.find((x) => x.nombre.toLowerCase() === (catNombre || '').toLowerCase()) || estado.ingresos[0];
        estado.ingresosReales.push({ id: crypto.randomUUID(), ingresoId: ing?.id || 'sueldo', monto: montoNum, descripcion: desc || 'Importado CSV', fechaISO: fechaISO || fechaHoyISO() });
      } else {
        let cat = estado.categoriasGasto.find((x) => x.nombre.toLowerCase() === (catNombre || '').toLowerCase());
        if (!cat) { cat = { id: `imp-${Date.now()}-${i}`, nombre: catNombre || 'Importado', icono: '📦', montoAsignado: 0 }; estado.categoriasGasto.push(cat); }
        estado.movimientos.push({ id: crypto.randomUUID(), ingresoId: estado.ingresos[0]?.id || 'sueldo', categoriaId: cat.id, monto: montoNum, metodoPago: metodo || 'Efectivo', descripcion: desc || 'Sin descripción', fechaISO: fechaISO || fechaHoyISO() });
      }
      importados += 1;
    }
    guardarEstado(); renderTodo(); alert(`Se importaron ${importados} movimiento(s) desde CSV.`);
  }
  e.target.value = '';
});

// --- CONFIGURACIÓN ---
document.getElementById('select-tema')?.addEventListener('change', (e) => { estado.config.tema = e.target.value === 'light' ? 'light' : 'dark'; guardarEstado(); aplicarPreferenciasVisuales(); renderGraficos(); });
document.getElementById('select-idioma')?.addEventListener('change', (e) => { estado.config.idioma = e.target.value === 'en' ? 'en' : 'es'; guardarEstado(); renderTodo(); });
document.getElementById('select-moneda')?.addEventListener('change', (e) => { estado.config.moneda = ['PEN', 'USD', 'EUR'].includes(e.target.value) ? e.target.value : 'PEN'; guardarEstado(); renderTodo(); });
document.getElementById('check-alerta-presupuesto')?.addEventListener('change', (e) => { estado.config.alertaPresupuesto = Boolean(e.target.checked); guardarEstado(); renderGastos(); });
document.getElementById('btn-restablecer-datos')?.addEventListener('click', () => {
  const cfg = { ...estado.config };
  estado = clonarEstadoInicial(); estado.config = cfg;
  guardarEstado(); renderTodo();
});

// --- MODALES ---
const modalGasto = document.getElementById('modal-gasto');
const formGasto = document.getElementById('form-gasto');
const inputMonto = document.getElementById('input-monto');
const inputMetodo = document.getElementById('input-metodo');
const inputDescripcion = document.getElementById('input-descripcion');
const inputFecha = document.getElementById('input-fecha');

function abrirModalGastoNuevo(ingresoId, categoriaId) {
  const ing = estado.ingresos.find((i) => i.id === ingresoId);
  const cat = estado.categoriasGasto.find((c) => c.id === categoriaId);
  if (!ing || !cat) return;
  editandoMovimientoId = null; categoriaDestinoId = categoriaId; ingresoArrastradoId = ingresoId;
  document.getElementById('modal-titulo').textContent = `${cat.icono} ${cat.nombre}`;
  document.getElementById('modal-contexto').textContent = `${ing.icono} ${ing.nombre}`;
  inputMonto.value = ''; inputMetodo.value = 'Efectivo'; inputDescripcion.value = ''; inputFecha.value = fechaHoyISO();
  modalGasto.classList.remove('hidden'); inputMonto.focus();
}

function abrirModalEditarGasto(movId) {
  const mov = estado.movimientos.find((m) => m.id === movId);
  if (!mov) return;
  const cat = estado.categoriasGasto.find((c) => c.id === mov.categoriaId);
  editandoMovimientoId = mov.id; categoriaDestinoId = mov.categoriaId; ingresoArrastradoId = mov.ingresoId;
  document.getElementById('modal-titulo').textContent = `${cat ? `${cat.icono} ${cat.nombre}` : 'Gasto'}`;
  document.getElementById('modal-contexto').textContent = mov.fechaISO || fechaHoyISO();
  inputMonto.value = mov.monto; inputMetodo.value = mov.metodoPago || 'Efectivo';
  inputDescripcion.value = mov.descripcion && mov.descripcion !== 'Sin descripción' ? mov.descripcion : '';
  inputFecha.value = mov.fechaISO || fechaHoyISO();
  modalGasto.classList.remove('hidden'); inputMonto.focus();
}

document.getElementById('btn-cancelar-gasto')?.addEventListener('click', () => modalGasto.classList.add('hidden'));
formGasto?.addEventListener('submit', (e) => {
  e.preventDefault();
  const monto = parseFloat(inputMonto.value);
  const metodoPago = inputMetodo.value || 'Efectivo';
  const descripcion = inputDescripcion.value.trim() || 'Sin descripción';
  const fechaISO = inputFecha.value || fechaHoyISO();
  if (!monto || monto <= 0) return;

  if (editandoMovimientoId) {
    const mov = estado.movimientos.find((m) => m.id === editandoMovimientoId);
    if (mov) { mov.monto = monto; mov.metodoPago = metodoPago; mov.descripcion = descripcion; mov.fechaISO = fechaISO; }
  } else if (categoriaDestinoId) {
    estado.movimientos.push({ id: crypto.randomUUID(), ingresoId: ingresoArrastradoId, categoriaId: categoriaDestinoId, monto, metodoPago, descripcion, fechaISO });
  }
  guardarEstado(); renderTodo(); modalGasto.classList.add('hidden');
});

const modalCobro = document.getElementById('modal-cobro');
document.getElementById('btn-registrar-ingreso')?.addEventListener('click', () => {
  document.getElementById('input-cobro-fuente').innerHTML = estado.ingresos.map((i) => `<option value="${i.id}">${i.icono} ${i.nombre}</option>`).join('');
  document.getElementById('input-cobro-monto').value = '';
  document.getElementById('input-cobro-desc').value = '';
  document.getElementById('input-cobro-fecha').value = fechaHoyISO();
  modalCobro.classList.remove('hidden');
});
document.getElementById('btn-cancelar-cobro')?.addEventListener('click', () => modalCobro.classList.add('hidden'));
document.getElementById('form-cobro')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const monto = parseFloat(document.getElementById('input-cobro-monto').value);
  if (!monto || monto <= 0) return;
  estado.ingresosReales.push({
    id: crypto.randomUUID(),
    ingresoId: document.getElementById('input-cobro-fuente').value,
    monto,
    descripcion: document.getElementById('input-cobro-desc').value.trim() || 'Ingreso registrado',
    fechaISO: document.getElementById('input-cobro-fecha').value || fechaHoyISO()
  });
  guardarEstado(); renderTodo(); modalCobro.classList.add('hidden');
});

const modalRec = document.getElementById('modal-recurrente');
document.getElementById('btn-nuevo-recurrente')?.addEventListener('click', () => {
  document.getElementById('input-rec-cat').innerHTML = estado.categoriasGasto.map((c) => `<option value="${c.id}">${c.icono} ${c.nombre}</option>`).join('');
  document.getElementById('input-rec-desc').value = ''; document.getElementById('input-rec-monto').value = '';
  document.getElementById('input-rec-freq').value = 'monthly'; document.getElementById('input-rec-dia').value = '1';
  document.getElementById('input-rec-metodo').value = 'Efectivo';
  modalRec.classList.remove('hidden');
});
document.getElementById('btn-cancelar-rec')?.addEventListener('click', () => modalRec.classList.add('hidden'));
document.getElementById('form-recurrente')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const descripcion = document.getElementById('input-rec-desc').value.trim();
  const monto = parseFloat(document.getElementById('input-rec-monto').value);
  if (!descripcion || !monto || monto <= 0) return;
  estado.recurrentes.push({
    id: crypto.randomUUID(), descripcion, monto,
    categoriaId: document.getElementById('input-rec-cat').value,
    frecuencia: document.getElementById('input-rec-freq').value === 'weekly' ? 'weekly' : 'monthly',
    dia: Math.min(28, Math.max(1, parseInt(document.getElementById('input-rec-dia').value, 10) || 1)),
    metodoPago: document.getElementById('input-rec-metodo').value || 'Efectivo',
    ultimoPeriodo: ''
  });
  guardarEstado(); renderTodo(); modalRec.classList.add('hidden');
});

const modalIngreso = document.getElementById('modal-ingreso');
function abrirModalIngreso(ingId = null) {
  editandoIngresoId = ingId;
  const heading = modalIngreso?.querySelector('h3');
  if (ingId) {
    const ing = estado.ingresos.find((i) => i.id === ingId);
    if (!ing) return;
    if (heading) heading.textContent = traducciones[estado.config?.idioma || 'es'].edit_income_title;
    const esExtra = ing.reiniciarEnCero || ing.tipo === 'extra';
    document.getElementById('input-ing-nombre').value = ing.nombre;
    document.getElementById('input-ing-icono').value = ing.icono;
    document.getElementById('input-ing-tipo').value = esExtra ? 'extra' : 'base';
    document.getElementById('input-ing-monto').value = esExtra ? 0 : Number(ing.montoBase || 0);
  } else {
    if (heading) heading.textContent = 'Nueva fuente de ingreso';
    document.getElementById('input-ing-nombre').value = '';
    document.getElementById('input-ing-icono').value = '💵';
    document.getElementById('input-ing-tipo').value = 'extra';
    document.getElementById('input-ing-monto').value = '0';
  }
  modalIngreso.classList.remove('hidden');
  document.getElementById('input-ing-nombre')?.focus();
}
document.getElementById('btn-cancelar-ing')?.addEventListener('click', () => modalIngreso.classList.add('hidden'));
document.getElementById('form-ingreso')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const tipo = document.getElementById('input-ing-tipo').value === 'extra' ? 'extra' : 'base';
  const esExtra = tipo === 'extra';
  const nombre = document.getElementById('input-ing-nombre').value.trim();
  const icono = document.getElementById('input-ing-icono').value.trim() || '💰';
  const montoBase = esExtra ? 0 : Math.max(0, parseFloat(document.getElementById('input-ing-monto').value) || 0);

  if (editandoIngresoId) {
    const ing = estado.ingresos.find((i) => i.id === editandoIngresoId);
    if (ing) {
      ing.nombre = nombre || ing.nombre;
      ing.icono = icono;
      ing.tipo = tipo;
      ing.reiniciarEnCero = esExtra;
      ing.montoBase = montoBase;
    }
  } else if (nombre) {
    const slug = nombre.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'ingreso';
    estado.ingresos.push({
      id: `${slug}-${Date.now()}`,
      nombre,
      icono,
      tipo,
      reiniciarEnCero: esExtra,
      montoBase
    });
  }
  guardarEstado();
  renderTodo();
  modalIngreso.classList.add('hidden');
});

const modalCategoria = document.getElementById('modal-categoria');
function abrirModalCategoria(catId = null) {
  editandoCategoriaId = catId;
  if (catId) {
    const cat = estado.categoriasGasto.find((c) => c.id === catId);
    document.getElementById('modal-cat-titulo').textContent = 'Editar categoría';
    document.getElementById('input-cat-nombre').value = cat.nombre;
    document.getElementById('input-cat-icono').value = cat.icono;
    document.getElementById('input-cat-monto').value = Number(cat.montoAsignado || 0);
  } else {
    document.getElementById('modal-cat-titulo').textContent = 'Nueva categoría';
    document.getElementById('input-cat-nombre').value = '';
    document.getElementById('input-cat-icono').value = '📦';
    document.getElementById('input-cat-monto').value = '0';
  }
  modalCategoria.classList.remove('hidden');
  document.getElementById('input-cat-nombre')?.focus();
}
document.getElementById('btn-nueva-categoria')?.addEventListener('click', () => abrirModalCategoria(null));
document.getElementById('btn-cancelar-cat')?.addEventListener('click', () => modalCategoria.classList.add('hidden'));
document.querySelectorAll('.emoji-chip').forEach((btn) => btn.addEventListener('click', () => { document.getElementById('input-cat-icono').value = btn.dataset.emoji; }));
document.getElementById('form-categoria')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('input-cat-nombre').value.trim();
  const icono = document.getElementById('input-cat-icono').value.trim() || '📦';
  const montoFinal = Math.max(0, parseFloat(document.getElementById('input-cat-monto').value) || 0);
  if (!nombre) return;
  if (editandoCategoriaId) {
    const cat = estado.categoriasGasto.find((c) => c.id === editandoCategoriaId);
    if (cat) { cat.nombre = nombre; cat.icono = icono; cat.montoAsignado = montoFinal; }
  } else {
    estado.categoriasGasto.push({ id: `${nombre.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`, nombre, icono, montoAsignado: montoFinal });
  }
  guardarEstado(); renderTodo(); modalCategoria.classList.add('hidden');
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { verificarTransicionMes(); cambiarVista(vistaActiva); renderTodo(); });
} else {
  verificarTransicionMes(); cambiarVista(vistaActiva); renderTodo();
}