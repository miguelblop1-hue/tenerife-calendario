/**
 * =========================================================
 * CALENDARIO SEMANAL DINÁMICO - PLAN DE VIAJE
 * ---------------------------------------------------------
 * Edita WEEK para cambiar días/actividades.
 * - time / end: "HH:MM" (08:00 a 24:00)
 * - people: ["Todos"] o nombres concretos (para filtros)
 * - type: visita | comida | traslado | familia | alojamiento | playa | naturaleza
 * Si dos actividades coinciden en hora, se muestran en paralelo.
 * =========================================================
 */

const DAY_START = 8;
const DAY_END = 24;
const TOTAL_HOURS = DAY_END - DAY_START;

const WEEK = [
  {
    id: 'dia-29',
    short: 'Día',
    name: 'Día 29',
    date: '29 dic',
    accommodation: 'Alojamiento: casas de Juan Carlos y de Cristóbal (antes) / casa de Juan Carlos (después).',
    activities: [
      {
        time: '10:00',
        end: '14:00',
        category: 'Visita',
        type: 'visita',
        title: 'Loro Parque',
        location: 'Puerto de la Cruz',
        people: ['Cristina', 'Miguel', 'Carmen', 'Niños'],
        peopleLabel: 'Cristina, Miguel, Carmen y los niños',
        image: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1200&q=70',
        description: 'Visita en grupo a Loro Parque. Plan de mañana para el grupo 1. Confirmar hora de salida y entradas.'
      },
      {
        time: '10:30',
        end: '13:00',
        category: 'Visita',
        type: 'visita',
        title: 'Cuartel y casa familiar',
        location: 'Zona local (por confirmar)',
        people: ['Gonzalo'],
        peopleLabel: 'Gonzalo',
        image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=70',
        description: 'Visita al cuartel, la casa donde vivieron, etc. Plan en paralelo al grupo de Loro Parque. Pendiente concretar ubicaciones y horario exacto.'
      },
      {
        time: '20:00',
        end: '21:15',
        category: 'Comida',
        type: 'comida',
        title: 'Cena en Casa Tomás',
        location: 'Restaurante Casa Tomás',
        people: ['Todos'],
        peopleLabel: 'Todo el grupo',
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=70',
        description: 'Cena de grupo en Casa Tomás. Buena ocasión para reunir a todos al final del día.'
      },
      {
        time: '21:15',
        end: '22:15',
        category: 'Traslado',
        type: 'traslado',
        title: 'Recogida de Cris',
        location: 'Aeropuerto Tenerife Norte–Ciudad de La Laguna (Los Rodeos)',
        people: ['Todos', 'Cris'],
        peopleLabel: 'Grupo (recogida de Cris)',
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=70',
        description: 'Recogida de Cris en el aeropuerto de Los Rodeos (Tenerife Norte). Hora aproximada: 21:00 (confirmar hora de llegada).'
      }
    ]
  },
  {
    id: 'dia-30',
    short: 'Día',
    name: 'Día 30',
    date: '30 dic',
    accommodation: 'Alojamiento: casas de Juan Carlos.',
    activities: [
      {
        time: '09:00',
        end: '14:00',
        category: 'Naturaleza',
        type: 'naturaleza',
        title: 'Anaga: Teresitas y Taganana',
        location: 'Playa de Las Teresitas, El Bailadero y Cordillera de Anaga',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=70',
        description: 'Mañana completa en la zona de Anaga: Playa de Las Teresitas, El Bailadero y la cordillera de Taganana. Llevar calzado cómodo y algo de abrigo para los miradores.'
      },
      {
        time: '14:30',
        end: '16:00',
        category: 'Comida',
        type: 'comida',
        title: 'Comida en Casa África',
        location: 'Restaurante Casa África',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=70',
        description: 'Parada para comer todos juntos en Casa África después de la ruta por Anaga.'
      },
      {
        time: '17:00',
        end: '20:00',
        category: 'Visita',
        type: 'visita',
        title: 'San Cristóbal de La Laguna',
        location: 'Casco histórico de La Laguna',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=70',
        description: 'Paseo por el casco histórico de San Cristóbal de La Laguna. Tarde tranquila para ver calles, plazas y ambiente local.'
      }
    ]
  },
  {
    id: 'dia-31',
    short: 'Día',
    name: 'Día 31',
    date: '31 dic',
    accommodation: 'Alojamiento: por confirmar (misma zona).',
    activities: [
      {
        time: '10:00',
        end: '13:30',
        category: 'Visita',
        type: 'visita',
        title: 'Santa Cruz (Paso Alto)',
        location: 'Santa Cruz de Tenerife, zona de Paso Alto',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=1200&q=70',
        description: 'Visita a Santa Cruz de Tenerife, con paseo por la zona de Paso Alto. Tambi?n puede cuadrar este d?a para ver el cuartel y la casa donde vivieron (alternativa al D?a 29).'
      },
      {
        time: '17:00',
        end: '21:00',
        category: 'Familia',
        type: 'familia',
        title: 'Encuentro con la familia de Cristóbal',
        location: 'Lugar por confirmar',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=70',
        description: 'Tarde de encuentro con la familia de Cristóbal. Confirmar punto de encuentro y hora exacta.'
      }
    ]
  },
  {
    id: 'dia-1',
    short: 'Día',
    name: 'Día 1',
    date: '1 ene',
    accommodation: 'Alojamiento: casa de Juan Carlos (tras el Día 1).',
    activities: [
      {
        time: '10:00',
        end: '13:30',
        category: 'Playa',
        type: 'playa',
        title: 'Playa, churros y baño',
        location: 'Playa (por confirmar)',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=70',
        description: 'Mañana relajada de Año Nuevo: baño en la playa, churros y tiempo tranquilo en grupo.'
      },
      {
        time: '14:00',
        end: '16:30',
        category: 'Familia',
        type: 'familia',
        title: 'Comida en familia (Crist?bal / Zarzo)',
        location: 'Por confirmar',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=70',
        description: 'Seg?n coment? Zarzo, comida preparada con la familia de Crist?bal. Alternativa: excursi?n y llevar bocatas si se complica comer por ah?. Confirmar plan final.'
      },
      {
        time: '18:00',
        end: '19:30',
        category: 'Traslado',
        type: 'traslado',
        title: 'Recogida de Jorge',
        location: 'Aeropuerto Tenerife Norte–Ciudad de La Laguna (Los Rodeos)',
        people: ['Todos', 'Jorge'],
        peopleLabel: 'Grupo (recogida de Jorge)',
        image: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?auto=format&fit=crop&w=1200&q=70',
        description: 'Recogida de Jorge en Los Rodeos (Tenerife Norte). Hora de llegada pendiente de confirmar.'
      }
    ]
  },
  {
    id: 'dia-2',
    short: 'Día',
    name: 'Día 2',
    date: '2 ene',
    accommodation: 'Alojamiento: casa de Juan Carlos.',
    activities: [
      {
        time: '10:00',
        end: '14:00',
        category: 'Visita',
        type: 'visita',
        title: 'Santa Cruz y Candelaria',
        location: 'Santa Cruz de Tenerife y Candelaria',
        people: ['Todos', 'Cris', 'Jorge'],
        peopleLabel: 'Grupo general (con Cris y Jorge)',
        image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=70',
        description: 'Salida del grupo general para visitar Santa Cruz y Candelaria. Cris y Jorge (Zarzo) nos ense\u00f1an el pueblo y la Bas\u00edlica. Ubicaci\u00f3n de referencia: https://maps.app.goo.gl/G4BKGQgudwF2eNPu7?g_st=iw'
      },
      {
        time: '10:00',
        end: '14:00',
        category: 'Plan paralelo',
        type: 'visita',
        title: 'MAQUINEROS',
        location: 'Ubicación por confirmar',
        people: ['Gonzalo', 'Cristina'],
        peopleLabel: 'Gonzalo y Cristina',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=70',
        description: 'Plan paralelo etiquetado como "MAQUINEROS". Sin franja fija indicada en el borrador; se muestra en paralelo al plan general. Pendiente confirmar ubicaci?n y horario.'
      },
      {
        time: '16:00',
        end: '20:00',
        category: 'Plan libre',
        type: 'visita',
        title: 'Tarde a vuestro aire (sugerencias)',
        location: 'Garachico / Puerto de la Cruz',
        people: ['Todos'],
        peopleLabel: 'Quien est? libre',
        image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=70',
        description: 'Sugerencias: Garachico (piscinas naturales y pueblo), Puerto de la Cruz y Lago Marti?nez. Tambi?n opci?n de playa. Plan flexible.'
      }
    ]
  },
  {
    id: 'dia-3',
    short: 'Día',
    name: 'Día 3',
    date: '3 ene',
    accommodation: 'Alojamiento: por confirmar.',
    activities: [
      {
        time: '09:00',
        end: '14:30',
        category: 'Naturaleza',
        type: 'naturaleza',
        title: 'El Teide',
        location: 'Parque Nacional del Teide',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=70',
        description: 'Excursión al Teide por la mañana (en el borrador aparece como "el día Teide"; confirmar si ocupa también parte de la tarde). Llevar abrigo, agua y protección solar.'
      },
      {
        time: '16:00',
        end: '21:00',
        category: 'Excursión',
        type: 'visita',
        title: 'Costa suroeste',
        location: 'Acantilados de Los Gigantes, Los Cristianos y Las Américas',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=70',
        description: 'Ruta por la costa suroeste: Acantilado de Los Gigantes, Los Cristianos y Las Américas. Tarde completa con varios puntos.'
      }
    ]
  },
  {
    id: 'dia-4',
    short: 'Día',
    name: 'Día 4',
    date: '4 ene',
    accommodation: 'Salida / regreso.',
    activities: [
      {
        time: '10:00',
        end: '12:00',
        category: 'Salida',
        type: 'traslado',
        title: 'Regreso a Madrid',
        location: 'Hora y punto de salida por confirmar',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=70',
        description: 'Día de regreso a Madrid. Pendiente confirmar hora exacta de salida y logística de traslado al aeropuerto.'
      }
    ]
  }
];

const FILTERS = ['Todos', 'Cristina', 'Miguel', 'Carmen', 'Niños', 'Gonzalo', 'Jorge', 'Cris'];
let activeFilter = 'Todos';

const NOTES = [
  'Hora exacta de salida del D?a 4 (regreso a Madrid).',
  'Hora de llegada de Jorge el D?a 1 (Los Rodeos / Tenerife Norte).',
  'Confirmar qu? casa corresponde a cada persona mientras dura el reparto entre Juan Carlos y Crist?bal.',
  'Ubicaci?n exacta y horario del plan ?MAQUINEROS? (D?a 2, Gonzalo y Cristina).',
  'D?a 3: confirmar si el Teide ocupa todo el d?a o solo la ma?ana (seg?n borrador).',
  'Hora aproximada de recogida de Cris (D?a 29, ~21:00) y reserva en Casa Tom?s.',
  'Llevar lomo para Juan Carlos y para Crist?bal; tambi?n jam?n (y jam?n para nosotros).',
  'D?a 1: confirmar comida en familia con la familia de Crist?bal (Zarzo) o alternativa de excursi?n con bocatas.',
  'Casa/cuartel: puede hacerse el d?a que vayamos a Santa Cruz (D?a 31) como alternativa.'
];

/* ---------------------------------------------------------
   STATE
--------------------------------------------------------- */
let currentIndex = 0;
let pointerStartX = 0;
let pointerStartY = 0;
let pointerDeltaX = 0;
let isDragging = false;
let pointerId = null;

const STORAGE_KEY = 'tenerife-calendar-custom-events-v1';

function loadCustomEvents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCustomEvents(events) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

function getCustomEvents() {
  return loadCustomEvents();
}

function addCustomEvent(event) {
  const events = loadCustomEvents();
  events.push(event);
  saveCustomEvents(events);
}

function mergeCustomEvents() {
  // Remove previously merged custom events
  WEEK.forEach((day) => {
    day.activities = day.activities.filter((a) => !a._customId);
  });

  const custom = loadCustomEvents();
  custom.forEach((evt) => {
    const day = WEEK.find((d) => d.id === evt.dayId);
    if (!day) return;
    day.activities.push({
      _customId: evt.id,
      time: evt.time,
      end: evt.end,
      category: evt.category || 'Plan',
      type: evt.type || 'visita',
      title: evt.title,
      location: evt.location || 'Por confirmar',
      people: evt.people && evt.people.length ? evt.people : ['Todos'],
      peopleLabel: evt.peopleLabel || 'Todos',
      image: evt.image || pickImageForType(evt.type || 'visita'),
      description: evt.description || 'Sin descripción.'
    });
  });
}

function pickImageForType(type) {
  const images = {
    visita: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=70',
    comida: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=70',
    playa: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=70',
    naturaleza: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=70',
    familia: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=70',
    traslado: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=70'
  };
  return images[type] || images.visita;
}

/* ---------------------------------------------------------
   HELPERS
--------------------------------------------------------- */
function timeToMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatDuration(start, end) {
  const total = timeToMinutes(end) - timeToMinutes(start);
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  if (hours && mins) return `${hours} h ${mins} min`;
  if (hours) return `${hours} h`;
  return `${mins} min`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function activityMatchesFilter(activity, filter) {
  if (filter === 'Todos') return true;
  const people = activity.people || [];
  if (people.includes('Todos')) return true;
  return people.includes(filter);
}

function getVisibleActivities(day) {
  return day.activities.filter((a) => activityMatchesFilter(a, activeFilter));
}

function typeIcon(type) {
  const icons = {
    comida: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3v8a2 2 0 0 0 4 0V3M8 11v10M16 3v10m0 0v8m0-8a3 3 0 0 0 3-3V3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    traslado: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 17h14l-1.2-5.2A2 2 0 0 0 15.8 10H8.2a2 2 0 0 0-2 1.6L5 17Z" stroke="currentColor" stroke-width="1.6"/><circle cx="8.5" cy="17.5" r="1.5" fill="currentColor"/><circle cx="15.5" cy="17.5" r="1.5" fill="currentColor"/></svg>',
    familia: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1" stroke="currentColor" stroke-width="1.6"/><circle cx="9.5" cy="7.5" r="3" stroke="currentColor" stroke-width="1.6"/><path d="M21 20v-1a4 4 0 0 0-3-3.87M16 4.13a3 3 0 0 1 0 5.75" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    playa: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 5a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7Z" stroke="currentColor" stroke-width="1.6"/><path d="M12 2v3m0 7v10M5 21h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    naturaleza: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 4 19h16L12 3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 19l3-5 3 5" stroke="currentColor" stroke-width="1.4"/></svg>'
  };
  return icons[type] || '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="11" r="2.5" stroke="currentColor" stroke-width="1.5"/></svg>';
}

/**
 * Calcula columnas para actividades que se solapan (layout en paralelo).
 */
function layoutActivities(activities) {
  const items = activities
    .map((act, index) => ({
      act,
      index,
      start: timeToMinutes(act.time),
      end: timeToMinutes(act.end)
    }))
    .sort((a, b) => a.start - b.start || a.end - b.end);

  const clusters = [];
  let currentCluster = null;
  let clusterEnd = -1;

  items.forEach((item) => {
    if (!currentCluster || item.start >= clusterEnd) {
      currentCluster = { items: [item], end: item.end };
      clusters.push(currentCluster);
      clusterEnd = item.end;
    } else {
      currentCluster.items.push(item);
      clusterEnd = Math.max(clusterEnd, item.end);
      currentCluster.end = clusterEnd;
    }
  });

  const layout = new Map();
  clusters.forEach((cluster) => {
    const colEndTimes = [];
    const assignments = [];
    cluster.items.forEach((item) => {
      let assignedCol = -1;
      for (let c = 0; c < colEndTimes.length; c += 1) {
        if (item.start >= colEndTimes[c]) {
          assignedCol = c;
          break;
        }
      }
      if (assignedCol === -1) {
        assignedCol = colEndTimes.length;
        colEndTimes.push(item.end);
      } else {
        colEndTimes[assignedCol] = item.end;
      }
      assignments.push({ item, col: assignedCol });
    });
    const totalCols = colEndTimes.length;
    assignments.forEach(({ item, col }) => {
      layout.set(item.act, { col, totalCols });
    });
  });

  return layout;
}

/* ---------------------------------------------------------
   RENDER
--------------------------------------------------------- */
function buildFilters() {
  const container = document.getElementById('filtersChips');
  container.innerHTML = FILTERS.map((f) => `
    <button
      type="button"
      class="filter-chip ${f === activeFilter ? 'active' : ''}"
      data-filter="${escapeHtml(f)}"
      aria-pressed="${f === activeFilter ? 'true' : 'false'}"
    >
      ${escapeHtml(f)}
    </button>
  `).join('');

  container.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      render();
      // keep current day in view
      goToDay(currentIndex, false);
    });
  });
}

function buildDayStrip() {
  const strip = document.getElementById('dayStrip');
  strip.innerHTML = WEEK.map((day, index) => `
    <button
      class="day-chip ${index === currentIndex ? 'active' : ''}"
      role="tab"
      aria-selected="${index === currentIndex ? 'true' : 'false'}"
      aria-controls="day-panel-${day.id}"
      id="tab-${day.id}"
      data-index="${index}"
      type="button"
    >
      <span class="day-short">${escapeHtml(day.short)}</span>
      <span class="day-num">${escapeHtml(day.date.split(' ')[0])}</span>
      <span class="day-month">${escapeHtml(day.date.split(' ')[1] || '')}</span>
    </button>
  `).join('');

  strip.querySelectorAll('.day-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = Number(btn.dataset.index);
      goToDay(index);
    });
  });
}

function buildHourLabels() {
  let html = '';
  for (let hour = DAY_START; hour <= DAY_END; hour += 1) {
    const topPct = ((hour - DAY_START) / TOTAL_HOURS) * 100;
    const label = `${String(hour).padStart(2, '0')}:00`;
    html += `<div class="hour-label" style="top:${topPct}%">${label}</div>`;
  }
  return html;
}

function buildHourDots() {
  let html = '';
  for (let hour = DAY_START; hour <= DAY_END; hour += 1) {
    const topPct = ((hour - DAY_START) / TOTAL_HOURS) * 100;
    html += `<div class="hour-dot" style="top:${topPct}%" aria-hidden="true"></div>`;
  }
  return html;
}

function buildCard(activity, layoutInfo) {
  const startMin = timeToMinutes(activity.time);
  const endMin = timeToMinutes(activity.end);
  const dayStartMin = DAY_START * 60;
  const dayEndMin = DAY_END * 60;

  const clampedStart = clamp(startMin, dayStartMin, dayEndMin);
  const clampedEnd = clamp(endMin, dayStartMin, dayEndMin);

  const startOffsetMin = clampedStart - dayStartMin;
  const durationMin = Math.max(clampedEnd - clampedStart, 30);
  const topPct = (startOffsetMin / (TOTAL_HOURS * 60)) * 100;
  const heightPct = (durationMin / (TOTAL_HOURS * 60)) * 100;

  const approxHeightPx = (durationMin / 60) * 96;
  const isCompact = approxHeightPx < 150;
  const duration = formatDuration(activity.time, activity.end);

  const totalCols = layoutInfo ? layoutInfo.totalCols : 1;
  const col = layoutInfo ? layoutInfo.col : 0;
  const gap = 8;
  const leftBase = 18;
  const rightMargin = 10;

  const leftStyle = `calc(${leftBase}px + ((100% - ${leftBase + rightMargin}px) * ${col} / ${totalCols}) + ${col > 0 ? gap / 2 : 0}px)`;
  const widthStyle = `calc(((100% - ${leftBase + rightMargin}px) / ${totalCols}) - ${totalCols > 1 ? gap / 2 : 0}px)`;

  const peopleLabel = activity.peopleLabel || (activity.people || []).join(', ');
  const type = activity.type || 'visita';

  return `
    <div class="card-slot ${isCompact ? 'is-compact' : ''} ${totalCols > 1 ? 'is-parallel' : ''}" style="top:calc(${topPct}% + 2px);height:calc(${heightPct}% - 6px);left:${leftStyle};width:${widthStyle};right:auto;">
      <button
        class="card type-${escapeHtml(type)}"
        type="button"
        aria-pressed="false"
        aria-label="Ver detalles de ${escapeHtml(activity.title)}"
      >
        <div class="card-inner">
          <div class="card-face card-front">
            <div class="card-media">
              <img src="${escapeHtml(activity.image)}" alt="${escapeHtml(activity.title)}" loading="lazy" />
              <div class="card-media-overlay"></div>
              <div class="card-time-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.6"/><path d="M12 8v4l2.5 2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
                <span>${escapeHtml(activity.time)} - ${escapeHtml(activity.end)}</span>
              </div>
              <div class="card-flip-hint" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M7 7h10v10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M17 7L7 17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
              </div>
            </div>
            <div class="card-body">
              <div class="card-body-main">
                <p class="card-category"><span class="card-type-icon">${typeIcon(type)}</span>${escapeHtml(activity.category)}</p>
                <h3 class="card-title">${escapeHtml(activity.title)}</h3>
                <p class="card-location">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="11" r="2.5" stroke="currentColor" stroke-width="1.5"/></svg>
                  <span>${escapeHtml(activity.location)}</span>
                </p>
                <p class="card-people">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1" stroke="currentColor" stroke-width="1.5"/><circle cx="9.5" cy="7.5" r="3" stroke="currentColor" stroke-width="1.5"/><path d="M20 20v-1a3.5 3.5 0 0 0-2.5-3.36M16 4.14a3 3 0 0 1 0 5.72" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                  <span>${escapeHtml(peopleLabel)}</span>
                </p>
              </div>
              <span class="card-duration">${escapeHtml(duration)}</span>
            </div>
          </div>

          <div class="card-face card-back">
            <div class="card-back-top">
              <div>
                <p class="card-back-label">${escapeHtml(activity.category)}</p>
                <h3 class="card-back-title">${escapeHtml(activity.title)}</h3>
                <p class="card-back-time">${escapeHtml(activity.time)} - ${escapeHtml(activity.end)} · ${escapeHtml(duration)}</p>
              </div>
              <span class="card-back-close" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M7 7l10 10M17 7 7 17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
              </span>
            </div>
            <p class="card-back-desc">${escapeHtml(activity.description)}</p>
            <div class="card-back-footer">
              <div class="card-back-meta">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="11" r="2.5" stroke="currentColor" stroke-width="1.5"/></svg>
                <span>${escapeHtml(activity.location)}</span>
              </div>
              <div class="card-back-meta">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1" stroke="currentColor" stroke-width="1.5"/><circle cx="9.5" cy="7.5" r="3" stroke="currentColor" stroke-width="1.5"/></svg>
                <span>${escapeHtml(peopleLabel)}</span>
              </div>
              ${activity._customId ? `<button type="button" class="card-delete" data-delete-id="${escapeHtml(activity._customId)}">Eliminar evento</button>` : ''}
            </div>
          </div>
        </div>
      </button>
    </div>
  `;
}

function buildDayPanel(day, index) {
  const visible = getVisibleActivities(day);
  const layout = layoutActivities(visible);
  const cardsHtml = visible.length
    ? visible.map((act) => buildCard(act, layout.get(act))).join('')
    : `
      <div class="empty-state">
        <div class="empty-icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M3 9h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        </div>
        <h3>Sin actividades</h3>
        <p>${activeFilter === 'Todos'
          ? 'No hay actividades programadas para este día.'
          : `No hay actividades para <strong>${escapeHtml(activeFilter)}</strong> en este día con el filtro actual.`}</p>
      </div>
    `;

  return `
    <section
      class="day-panel"
      id="day-panel-${day.id}"
      role="tabpanel"
      aria-labelledby="tab-${day.id}"
      aria-hidden="${index === currentIndex ? 'false' : 'true'}"
      data-day-index="${index}"
    >
      <div class="timeline">
        <div class="hours-col" aria-hidden="true">
          ${buildHourLabels()}
        </div>
        <div class="grid-col">
          ${buildHourDots()}
          ${cardsHtml}
        </div>
      </div>
    </section>
  `;
}

function render() {
  buildFilters();
  buildDayStrip();

  const slider = document.getElementById('slider');
  slider.innerHTML = WEEK.map((day, index) => buildDayPanel(day, index)).join('');

  // Card flip handlers
  slider.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', (e) => {
      const deleteBtn = e.target.closest('[data-delete-id]');
      if (deleteBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = deleteBtn.getAttribute('data-delete-id');
        const remaining = loadCustomEvents().filter((evt) => evt.id !== id);
        saveCustomEvents(remaining);
        mergeCustomEvents();
        render();
        return;
      }
      const isFlipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', String(isFlipped));
    });
  });

  updateUI();
  updateSliderPosition(false);
}

/* ---------------------------------------------------------
   NAVIGATION / STATE
--------------------------------------------------------- */
function updateUI() {
  const day = WEEK[currentIndex];
  const visible = getVisibleActivities(day);

  document.getElementById('dayTitle').textContent = day.name;
  document.getElementById('dayDate').textContent = day.date;
  const count = visible.length;
  const total = day.activities.length;
  const countLabel = count === 1 ? '1 actividad' : `${count} actividades`;
  document.getElementById('dayCount').textContent =
    activeFilter === 'Todos' ? countLabel : `${countLabel} (de ${total})`;

  const acc = document.getElementById('dayAccommodation');
  acc.textContent = day.accommodation || '';

  const start = WEEK[0].date;
  const end = WEEK[WEEK.length - 1].date;
  document.getElementById('weekRange').textContent = `Viaje del ${start} al ${end} · 1 semana`;

  document.querySelectorAll('.day-chip').forEach((chip, index) => {
    const isActive = index === currentIndex;
    chip.classList.toggle('active', isActive);
    chip.setAttribute('aria-selected', String(isActive));
    chip.setAttribute('tabindex', isActive ? '0' : '-1');
  });

  document.querySelectorAll('.day-panel').forEach((panel, index) => {
    panel.setAttribute('aria-hidden', String(index !== currentIndex));
  });

  document.getElementById('prevDay').disabled = currentIndex === 0;
  document.getElementById('nextDay').disabled = currentIndex === WEEK.length - 1;
}

function updateSliderPosition(animate) {
  const slider = document.getElementById('slider');
  if (!animate) slider.classList.add('no-anim');
  slider.style.transform = `translateX(-${currentIndex * 100}%)`;
  if (!animate) {
    // force reflow then restore animation
    void slider.offsetHeight;
    slider.classList.remove('no-anim');
  }
}

function goToDay(index, animate = true) {
  const next = clamp(index, 0, WEEK.length - 1);
  if (next === currentIndex) {
    updateSliderPosition(true);
    updateUI();
    return;
  }
  currentIndex = next;
  updateUI();
  updateSliderPosition(animate);
}

/* ---------------------------------------------------------
   SWIPE / DRAG
--------------------------------------------------------- */
function setupSwipe() {
  const viewport = document.getElementById('viewport');
  const slider = document.getElementById('slider');
  let suppressClickUntil = 0;

  function onPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointerId = e.pointerId;
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
    pointerDeltaX = 0;
    isDragging = false;
  }

  function onPointerMove(e) {
    if (pointerId === null || e.pointerId !== pointerId) return;
    const dx = e.clientX - pointerStartX;
    const dy = e.clientY - pointerStartY;

    if (!isDragging) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        pointerId = null;
        return;
      }
      isDragging = true;
      viewport.classList.add('dragging');
      viewport.setPointerCapture(e.pointerId);
      slider.classList.add('no-anim');
    }

    pointerDeltaX = dx;
    let offset = -(currentIndex * viewport.offsetWidth) + dx;
    const minOffset = -((WEEK.length - 1) * viewport.offsetWidth);
    const maxOffset = 0;
    if (offset > maxOffset) {
      offset = maxOffset + (offset - maxOffset) * 0.35;
    } else if (offset < minOffset) {
      offset = minOffset + (offset - minOffset) * 0.35;
    }
    slider.style.transform = `translateX(${offset}px)`;
  }

  function finishDrag() {
    viewport.classList.remove('dragging');
    slider.classList.remove('no-anim');
    const threshold = Math.min(viewport.offsetWidth * 0.2, 120);
    if (pointerDeltaX < -threshold && currentIndex < WEEK.length - 1) {
      goToDay(currentIndex + 1);
    } else if (pointerDeltaX > threshold && currentIndex > 0) {
      goToDay(currentIndex - 1);
    } else {
      updateSliderPosition(true);
    }
    suppressClickUntil = Date.now() + 250;
  }

  function onPointerUp(e) {
    if (pointerId === null || e.pointerId !== pointerId) return;
    if (isDragging) finishDrag();
    pointerId = null;
    isDragging = false;
    pointerDeltaX = 0;
  }

  function onPointerCancel(e) {
    if (pointerId === null || e.pointerId !== pointerId) return;
    viewport.classList.remove('dragging');
    slider.classList.remove('no-anim');
    updateSliderPosition(true);
    pointerId = null;
    isDragging = false;
    pointerDeltaX = 0;
  }

  viewport.addEventListener('click', (e) => {
    if (Date.now() < suppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  viewport.addEventListener('pointerdown', onPointerDown);
  viewport.addEventListener('pointermove', onPointerMove);
  viewport.addEventListener('pointerup', onPointerUp);
  viewport.addEventListener('pointercancel', onPointerCancel);
  viewport.addEventListener('dragstart', (e) => e.preventDefault());
}

/* ---------------------------------------------------------
   CONTROLS
--------------------------------------------------------- */
function setupControls() {
  document.getElementById('prevDay').addEventListener('click', () => goToDay(currentIndex - 1));
  document.getElementById('nextDay').addEventListener('click', () => goToDay(currentIndex + 1));

  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) {
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToDay(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToDay(currentIndex + 1);
    }
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      updateSliderPosition(false);
    }, 80);
  });
}

/* ---------------------------------------------------------
   ADD EVENT MODAL
--------------------------------------------------------- */
function openModal() {
  const modal = document.getElementById('eventModal');
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Default day = current day
  const daySelect = document.getElementById('eventDay');
  if (daySelect) daySelect.value = WEEK[currentIndex].id;

  // Default times
  const start = document.getElementById('eventStart');
  const end = document.getElementById('eventEnd');
  if (start && !start.value) start.value = '12:00';
  if (end && !end.value) end.value = '13:00';

  const err = document.getElementById('formError');
  if (err) err.textContent = '';

  setTimeout(() => document.getElementById('eventTitle')?.focus(), 50);
}

function closeModal() {
  const modal = document.getElementById('eventModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  const err = document.getElementById('formError');
  if (err) err.textContent = '';
}

function populateDaySelect() {
  const select = document.getElementById('eventDay');
  if (!select) return;
  select.innerHTML = WEEK.map((day) => (
    `<option value="${escapeHtml(day.id)}">${escapeHtml(day.name)} (${escapeHtml(day.date)})</option>`
  )).join('');
}

function normalizePeople(input) {
  const raw = String(input || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (raw.length === 0) return { people: ['Todos'], peopleLabel: 'Todos' };

  // Normalize known names capitalization
  const known = {
    'todos': 'Todos',
    'cristina': 'Cristina',
    'miguel': 'Miguel',
    'carmen': 'Carmen',
    'niños': 'Niños',
    'ninos': 'Niños',
    'gonzalo': 'Gonzalo',
    'jorge': 'Jorge',
    'cris': 'Cris'
  };
  const people = raw.map((p) => known[p.toLowerCase()] || p);
  return { people, peopleLabel: people.join(', ') };
}

function setupModal() {
  const fab = document.getElementById('fabAdd');
  const closeBtn = document.getElementById('modalClose');
  const cancelBtn = document.getElementById('modalCancel');
  const backdrop = document.getElementById('modalBackdrop');
  const form = document.getElementById('eventForm');

  populateDaySelect();

  fab?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  cancelBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('eventModal');
      if (modal && modal.classList.contains('is-open')) closeModal();
    }
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = document.getElementById('formError');

    const dayId = document.getElementById('eventDay').value;
    const type = document.getElementById('eventType').value;
    const title = document.getElementById('eventTitle').value.trim();
    const start = document.getElementById('eventStart').value;
    const end = document.getElementById('eventEnd').value;
    const peopleInput = document.getElementById('eventPeople').value;
    const location = document.getElementById('eventLocation').value.trim();
    const description = document.getElementById('eventDescription').value.trim();

    if (!title) { err.textContent = 'Escribe un nombre para el evento.'; return; }
    if (!start || !end) { err.textContent = 'Indica la hora de inicio y fin.'; return; }

    const startMin = timeToMinutes(start);
    const endMin = timeToMinutes(end);
    const minAllowed = DAY_START * 60;
    const maxAllowed = DAY_END * 60;

    if (startMin < minAllowed || startMin >= maxAllowed) {
      err.textContent = 'La hora de inicio debe estar entre 08:00 y 23:45.';
      return;
    }
    if (endMin <= startMin) {
      err.textContent = 'La hora de fin debe ser posterior a la hora de inicio.';
      return;
    }
    if (endMin > maxAllowed) {
      err.textContent = 'La hora de fin debe ser como máximo 24:00 (usa 23:59 si tu navegador no permite 24:00).';
      // allow 23:59 as end
    }
    // allow 00:00? not in our range; but 23:59 is fine
    const safeEnd = end === '00:00' ? '24:00' : end;
    const finalEndMin = timeToMinutes(safeEnd);
    if (finalEndMin > maxAllowed) {
      err.textContent = 'La hora de fin debe ser como máximo 24:00.';
      return;
    }

    const { people, peopleLabel } = normalizePeople(peopleInput);
    const typeLabels = {
      visita: 'Visita',
      comida: 'Comida',
      playa: 'Playa',
      naturaleza: 'Naturaleza',
      familia: 'Familia',
      traslado: 'Traslado'
    };

    const newEvent = {
      id: 'custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      dayId,
      time: start,
      end: safeEnd,
      category: typeLabels[type] || 'Plan',
      type,
      title,
      location: location || 'Por confirmar',
      people,
      peopleLabel,
      image: pickImageForType(type),
      description: description || 'Sin descripción.'
    };

    addCustomEvent(newEvent);
    mergeCustomEvents();

    // Jump to the day where it was added
    const dayIndex = WEEK.findIndex((d) => d.id === dayId);
    if (dayIndex >= 0) currentIndex = dayIndex;

    render();
    closeModal();
    form.reset();
  });
}

/* ---------------------------------------------------------
   PWA
--------------------------------------------------------- */
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Silencioso: puede fallar si se abre como file://
      });
    });
  }
}

/* ---------------------------------------------------------
   INIT
--------------------------------------------------------- */
function renderNotes() {
  const list = document.getElementById('notesList');
  if (!list) return;
  list.innerHTML = NOTES.map((note) => `
    <li class="note-item">
      <span class="note-bullet" aria-hidden="true"></span>
      <span>${escapeHtml(note)}</span>
    </li>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  mergeCustomEvents();
  render();
  renderNotes();
  setupSwipe();
  setupControls();
  setupModal();
  registerServiceWorker();
});




