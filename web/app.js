import './styles.css';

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

const DAY_MIN = 8;
const DAY_MAX = 24;
const DAY_START = 8;
const DAY_END = 24;
const TOTAL_HOURS = DAY_END - DAY_START;

function getDayRange(activities) {
  const minStart = DAY_MIN;
  const maxEnd = DAY_MAX;
  if (!activities || !activities.length) {
    return { start: 10, end: 20, totalHours: 10 };
  }
  let earliest = Infinity;
  let latest = -Infinity;
  activities.forEach((a) => {
    const s = timeToMinutes(a.time);
    const e = timeToMinutes(a.end === '00:00' ? '24:00' : a.end);
    if (!Number.isFinite(s) || !Number.isFinite(e)) return;
    earliest = Math.min(earliest, s);
    latest = Math.max(latest, e);
  });
  if (!Number.isFinite(earliest) || !Number.isFinite(latest)) {
    return { start: 10, end: 20, totalHours: 10 };
  }
  // Max 2 empty hours above/below
  let startHour = Math.floor(earliest / 60) - 2;
  let endHour = Math.ceil(latest / 60) + 2;
  startHour = clamp(startHour, minStart, maxEnd - 1);
  endHour = clamp(endHour, startHour + 1, maxEnd);
  if (startHour * 60 > earliest) startHour = Math.max(minStart, Math.floor(earliest / 60));
  if (endHour * 60 < latest) endHour = Math.min(maxEnd, Math.ceil(latest / 60));
  startHour = clamp(startHour, minStart, maxEnd - 1);
  endHour = clamp(endHour, startHour + 1, maxEnd);
  return { start: startHour, end: endHour, totalHours: Math.max(1, endHour - startHour) };
}
  window.__openEditModal = openEditModal;

const WEEK = [
  {
    id: 'dia-28',
    short: 'Lun',
    name: 'Lunes 28',
    date: '28 dic',
        accommodation: 'Alojamiento: Casas de Juan Carlos y de Cristóbal.\nCONFIRMAR Y RESERVAR FECHA PLATANERAS.',
    weather: { icon: 'partly-cloudy', label: 'Nubes y claros', temp: '17–21°C', wind: '18 km/h NE', note: 'Tarde suave en Santa Cruz/La Laguna' },
    activities: [
      {
        time: '10:00',
        end: '13:00',
        category: 'Traslado',
        type: 'traslado',
        title: 'Traslado Burgos a Madrid',
        location: 'Burgos → Madrid',
        people: ['Miguel', 'Carmen', 'Niños'],
        peopleLabel: 'Miguel, Carmen y los niños',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=70',
        description: 'Traslado en coche de Burgos a Madrid para coger el vuelo de ida.'
      },
      {
        time: '16:40',
        end: '18:30',
        category: 'Vuelo',
        type: 'vuelo',
        title: 'Vuelo de ida · NT6075',
        location: 'Madrid Barajas (MAD) → Tenerife Norte (TFN)',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/EC-NFA%20Embraer%20E195-E2%20Binter%20VGO.jpg?width=1280',
        description: 'Vuelo de ida confirmado. Salida de Madrid y llegada a Tenerife Norte. Reserva en Gotogate · Binter Canarias · Turista.',
        flight: {
          sentido: 'Salida',
          numero: 'NT6075',
          aerolinea: 'Binter Canarias',
          cabina: 'Turista',
          duracion: '2h 50min',
          origen: { ciudad: 'Madrid', aeropuerto: 'Madrid Barajas Aeropuerto', iata: 'MAD', hora: '16:40', tz: 'CET', tzName: 'Europe/Madrid' },
          destino: { ciudad: 'Tenerife', aeropuerto: 'Tenerife Norte Aeropuerto', iata: 'TFN', hora: '18:30', tz: 'WET', tzName: 'Atlantic/Canary' }
        }
      },
            {
        time: '18:30',
        end: '19:30',
        category: 'Coche',
        type: 'coche',
        title: 'Recogida coche · Toyota Aygo X-Cross',
        location: 'Tenerife Norte - Aeropuerto Los Rodeos (TFN), La Laguna 38297',
        people: ['Gonzalo'],
        peopleLabel: 'Titular: Gonzalo Miguel Blanco López (DNI 07448869C)',
        image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=70',
        description: 'Recogida coche de alquiler en TFN. Toyota Aygo X-Cross o similar (Grupo A, Manual). Reserva confirmada. Hora reserva: 28/12/2026 15:00; recogida real tras llegada del vuelo (18:30 WET). Devolución: 04/01/2027 15:00 (TFN). Duración: 7 días. Precio total: 360,16 € (IGIC incluido). Titular: Gonzalo Miguel Blanco López (29/09/1960).'
      },
      {
        time: '18:30',
        end: '19:30',
        category: 'Coche',
        type: 'coche',
        title: 'Recogida coche · TopCar (KIA Rio)',
        location: 'Tenerife Norte - Aeropuerto Los Rodeos (TFN)',
        people: ['Todos'],
        peopleLabel: 'Titular: Miguel Blanco López',
        image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=70',
        description: 'Recogida de coche en TopCar (reserva 3747306). KIA RIO o similar · Manual · Grupo B. Extras: 2 asientos infantiles (9-18 kg). Horario oficina: 07:00-23:00. Hora en reserva: 15:00 WET; recogida real tras llegada del vuelo (18:30 WET). Precio total: 389,66 € (IGIC incluido).'
      }
    ]
  },
  {
    id: 'dia-29',
    short: 'Mar',
    name: 'Martes 29',
    date: '29 dic',
    accommodation: 'Alojamiento: casas de Juan Carlos y de Cristóbal (antes) / casa de Juan Carlos (después).',
    weather: { icon: 'sun', label: 'Soleado', temp: '18–22°C', wind: '14 km/h E', note: 'Buen día en el norte' },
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
        image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1200&q=70',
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
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fuerte%20de%20Almeyda%2C%20Museo%20Militar%2C%20Santa%20Cruz%20de%20Tenerife%2C%20Canarias%2C%20Espa%C3%B1a.JPG?width=1280',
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
        image: 'https://guachinchestenerife.com/wp-content/uploads/2023/03/Restaurante-Bodegon-Casa-Tomas-09.jpg',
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
    short: 'Mié',
    name: 'Miércoles 30',
    date: '30 dic',
    accommodation: 'Alojamiento: casas de Juan Carlos.',
    weather: { icon: 'partly-cloudy', label: 'Sol y nubes', temp: '16–21°C', wind: '20 km/h NE', note: 'Anaga con nubes en zonas altas' },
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
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Playa%20de%20Las%20Teresitas%20en%20Santa%20Cruz.jpg?width=1280',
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
        image: 'https://img.descubrecanarias.com/HcqR5cKCb6DwNighovGCwhGBs1suonG8otrfeHTkv1M/rs:fit:1280:0:0/g:ce/czM6Ly9kZXNjdWJyZS1jYW5hcmlhcy91cGxvYWRzLzY0YjM0MzE0LTM1MGYtNGZiMS05YTczLTcxNDgwM2E3ZTI2Yi53ZWJw.webp',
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
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/La%20Laguna%20BW%201.JPG?width=1280',
        description: 'Paseo por el casco histórico de San Cristóbal de La Laguna. Tarde tranquila para ver calles, plazas y ambiente local.'
      }
    ]
  },
  {
    id: 'dia-31',
    short: 'Jue',
    name: 'Jueves 31',
    date: '31 dic',
    accommodation: 'Alojamiento: por confirmar (misma zona).',
    weather: { icon: 'sun', label: 'Soleado', temp: '18–23°C', wind: '12 km/h SE', note: 'Ideal para Santa Cruz' },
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
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/At%20Plaza%20de%20Espa%C3%B1a%2C%20Santa%20Cruz%20de%20Tenerife%202019%20009.jpg?width=1280',
        description: 'Visita a Santa Cruz de Tenerife, con paseo por la zona de Paso Alto. También puede cuadrar este día para ver el cuartel y la casa donde vivieron (alternativa al Día 29).'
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
    short: 'Vie',
    name: 'Viernes 1',
    date: '1 ene',
    accommodation: 'Alojamiento: casa de Juan Carlos (tras el Día 1).',
    weather: { icon: 'sun', label: 'Soleado', temp: '19–23°C', wind: '10 km/h E', note: 'Playa agradable' },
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
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Puerto%20de%20la%20Cruz%20-%20Playa%20Jard%C3%ADn%20y%20Castillo%20San%20Felipe%20Dec%202017.jpg?width=1280',
        description: 'Mañana relajada de Año Nuevo: baño en la playa, churros y tiempo tranquilo en grupo.'
      },
      {
        time: '14:00',
        end: '16:30',
        category: 'Familia',
        type: 'familia',
        title: 'Comida en familia (Cristóbal / Zarzo)',
        location: 'Por confirmar',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=70',
        description: 'Según comentó Zarzo, comida preparada con la familia de Cristóbal. Alternativa: excursión y llevar bocatas si se complica comer por ahí. Confirmar plan final.'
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
    short: 'Sáb',
    name: 'Sábado 2',
    date: '2 ene',
    accommodation: 'Alojamiento: casa de Juan Carlos.',
    weather: { icon: 'cloudy', label: 'Nuboso', temp: '17–21°C', wind: '22 km/h NE', note: 'Nubes en el norte, posibles claros' },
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
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bas%C3%ADlica%20de%20Nuestra%20Se%C3%B1ora%20de%20la%20Candelaria%2C%20Candelaria%2C%20Tenerife%2C%20Espa%C3%B1a%2C%202012-12-12%2C%20DD%2002.jpg?width=1280',
        description: 'Salida del grupo general para visitar Santa Cruz y Candelaria. Cris y Jorge (Zarzo) nos ense\u00f1an el pueblo y la Bas\u00edlica. Ubicaci\u00f3n de referencia: https://maps.app.goo.gl/G4BKGQgudwF2eNPu7?g_st=iw'
      },
      {
        time: '10:00',
        end: '14:00',
        category: 'Plan paralelo',
        type: 'visita',
        title: 'Maquineros',
        location: 'Ubicación por confirmar',
        people: ['Gonzalo', 'Cristina'],
        peopleLabel: 'Gonzalo y Cristina',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=70',
        description: 'Plan paralelo etiquetado como "Maquineros". Sin franja fija indicada en el borrador; se muestra en paralelo al plan general. Pendiente confirmar ubicación y horario.'
      },
      {
        time: '16:00',
        end: '20:00',
        category: 'Plan libre',
        type: 'visita',
        title: 'Tarde a vuestro aire (sugerencias)',
        location: 'Garachico / Puerto de la Cruz',
        people: ['Todos'],
        peopleLabel: 'Quien esté libre',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Garachico%20%2822%29.jpg?width=1280',
        description: 'Sugerencias: Garachico (piscinas naturales y pueblo), Puerto de la Cruz y Lago Martiánez. También opción de playa. Plan flexible.'
      }
    ]
  },
  {
    id: 'dia-3',
    short: 'Dom',
    name: 'Domingo 3',
    date: '3 ene',
    accommodation: 'Alojamiento: por confirmar.',
    weather: { icon: 'sun', label: 'Soleado', temp: '12–18°C', wind: '25 km/h NE', note: 'Teide más frío: llevar abrigo' },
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
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Teide%202011.jpg?width=1280',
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
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Acantilados%20de%20Los%20Gigantes.jpg?width=1280',
        description: 'Ruta por la costa suroeste: Acantilado de Los Gigantes, Los Cristianos y Las Américas. Tarde completa con varios puntos.'
      }
    ]
  },
  {
    id: 'dia-4',
    short: 'Lun',
    name: 'Lunes 4',
    date: '4 ene',
    accommodation: 'Salida / regreso.',
    weather: { icon: 'partly-cloudy', label: 'Nubes y claros', temp: '18–22°C', wind: '16 km/h E', note: 'Buen tiempo para el regreso' },
    carAlert: { type: 'warning', text: '⚠ Margen ajustado: la devolución del coche está fijada a las 15:00 WET y el vuelo NT6064 sale a las 15:45 WET (solo 45 min). Recomendado devolver antes (13:30–14:00 WET).' },
    activities: [
      {
        time: '10:00',
        end: '11:30',
        category: 'Traslado',
        type: 'traslado',
        title: 'Vuelta al aeropuerto',
        location: 'Alojamiento → TFN (Los Rodeos)',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=70',
        description: 'Salida con margen hacia Tenerife Norte para devolver el coche y tomar el vuelo de vuelta.'
      },
            {
        time: '15:00',
        end: '15:30',
        category: 'Coche',
        type: 'coche',
        title: 'Devolución coche · Toyota Aygo X-Cross',
        location: 'Tenerife Norte - Aeropuerto Los Rodeos (TFN), La Laguna 38297',
        people: ['Gonzalo'],
        peopleLabel: 'Titular: Gonzalo Miguel Blanco López (DNI 07448869C)',
        image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=70',
        description: 'Devolución coche de alquiler en TFN. Toyota Aygo X-Cross o similar (Grupo A, Manual). Hora de devolución reserva: 04/01/2027 15:00. Vuelo sale 15:45: margen justo, llegar con antelación.'
      },
      {
        time: '15:00',
        end: '15:30',
        category: 'Coche',
        type: 'coche',
        title: 'Devolución coche · TopCar (KIA Rio)',
        location: 'Tenerife Norte - Aeropuerto Los Rodeos (TFN)',
        people: ['Todos'],
        peopleLabel: 'Titular: Miguel Blanco López',
        image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=70',
        description: 'Devolución de coche en TopCar (reserva 3747306). KIA RIO o similar · Manual · Grupo B. Hora reservada: 15:00 WET. Vuelo sale 15:45: margen justo, llegar con antelación.'
      },
      {
        time: '15:45',
        end: '19:45',
        category: 'Vuelo',
        type: 'vuelo',
        title: 'Vuelo de vuelta · NT6064',
        location: 'Tenerife Norte (TFN) → Madrid Barajas (MAD)',
        people: ['Todos'],
        peopleLabel: 'Todos',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/EC-NFA%20Embraer%20E195-E2%20Binter%20VGO.jpg?width=1280',
        description: 'Vuelo de vuelta confirmado. Salida de Tenerife Norte y llegada a Madrid Barajas. Reserva en Gotogate · Binter Canarias · Turista.',
        flight: {
          sentido: 'Vuelta',
          numero: 'NT6064',
          aerolinea: 'Binter Canarias',
          cabina: 'Turista',
          duracion: '3h',
          origen: { ciudad: 'Tenerife', aeropuerto: 'Tenerife Norte Aeropuerto', iata: 'TFN', hora: '15:45', tz: 'WET', tzName: 'Atlantic/Canary' },
          destino: { ciudad: 'Madrid', aeropuerto: 'Madrid Barajas Aeropuerto', iata: 'MAD', hora: '19:45', tz: 'CET', tzName: 'Europe/Madrid' }
        }
      },
      {
        time: '19:45',
        end: '22:45',
        category: 'Traslado',
        type: 'traslado',
        title: 'Vuelta a Burgos en coche',
        location: 'Madrid (Barajas) → Burgos',
        people: ['Migue', 'Carmen', 'Niños'],
        peopleLabel: 'Migue, Carmen y niños',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=70',
        description: 'Regreso a Burgos en coche tras aterrizar en Madrid.'
      }
    ]
  }
];

const FILTERS = ['Todos', 'Cristina', 'Miguel', 'Carmen', 'Niños', 'Gonzalo', 'Jorge', 'Cris'];
let activeFilter = 'Todos';

const CAR_RENTAL = {
  id: 'coche-tenerife-norte',
  compania: 'Alquiler coche (reserva confirmada)',
  estado: 'Reserva confirmada',
  numero_reserva: '',
  titular: 'Gonzalo Miguel Blanco López',
  dni: '07448869C',
  fecha_nacimiento: '29/09/1960',
  vehiculo: 'Toyota Aygo X-Cross o similar',
  transmision: 'Manual',
  grupo: 'Grupo A',
  precio_total: 360.16,
  moneda: 'EUR',
  impuestos: 'IGIC incluido',
  extras: [],
  recogida: {
    fecha: '2026-12-28',
    hora_local: '15:00',
    tz: 'WET',
    oficina: 'Tenerife Norte - Aeropuerto Los Rodeos (TFN)',
    direccion: 'Aeropuerto de Tenerife Norte – Los Rodeos, La Laguna, 38297 - Santa Cruz de Tenerife',
    horario_oficina: ''
  },
  devolucion: {
    fecha: '2027-01-04',
    hora_local: '15:00',
    tz: 'WET',
    oficina: 'Tenerife Norte - Aeropuerto Los Rodeos (TFN)',
    direccion: 'Aeropuerto de Tenerife Norte – Los Rodeos, La Laguna, 38297 - Santa Cruz de Tenerife',
    horario_oficina: ''
  },
  checkin_online: {
    url: '',
    campos_formulario: {
      numero_reserva: '',
      apellidos: '',
      oficina: 'Tenerife Norte - Aeropuerto Los Rodeos'
    }
  }
};

const DEFAULT_NOTES = [
  { id: 'n1', text: 'Hora de llegada de Jorge el Día 1 (Los Rodeos / Tenerife Norte, TFN) pendiente de confirmar.' },
  { id: 'n2', text: 'Confirmar qué casa corresponde a cada persona mientras dura el reparto entre Juan Carlos y Cristóbal.' },
  { id: 'n3', text: 'Ubicación exacta y horario del plan «Maquineros» (Día 2, Gonzalo y Cristina).' },
  { id: 'n4', text: 'Día 3: confirmar si el Teide ocupa todo el día o solo la mañana (según borrador).' },
  { id: 'n5', text: 'Hora aproximada de recogida de Cris (Día 29, ~21:00, TFN Los Rodeos) y reserva en Casa Tomás.' },
  { id: 'n6', text: 'Llevar lomo para Juan Carlos y para Cristóbal; también jamón (y jamón para nosotros).' },
  { id: 'n7', text: 'Día 1: confirmar comida en familia con la familia de Cristóbal (Zarzo) o alternativa de excursión con bocatas.' },
  { id: 'n8', text: 'Casa/cuartel: puede hacerse el día que vayamos a Santa Cruz (Día 31) como alternativa.' }
];

const NOTES_KEY = 'tenerife-notes-v1';
function loadNotes() {
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    if (!raw) return DEFAULT_NOTES.slice();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_NOTES.slice();
  } catch { return DEFAULT_NOTES.slice(); }
}
function saveNotes(notes) { localStorage.setItem(NOTES_KEY, JSON.stringify(notes)); }
let NOTES = loadNotes();
let pendingNoteId = null;
let editingEventId = null;
let editingEventDayId = null;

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
const DELETED_KEY = 'tenerife-deleted-events-v1';
const EDITS_KEY = 'tenerife-event-edits-v1';

function getDeletedIds() {
  try { const raw = localStorage.getItem(DELETED_KEY); const arr = raw ? JSON.parse(raw) : []; return Array.isArray(arr) ? arr : []; }
  catch { return []; }
}
function saveDeletedIds(ids) { localStorage.setItem(DELETED_KEY, JSON.stringify(ids)); }
function markEventDeleted(id) {
  const ids = getDeletedIds();
  if (!ids.includes(id)) { ids.push(id); saveDeletedIds(ids); }
}
function isEventDeleted(id) { return getDeletedIds().includes(id); }
function getEdits() {
  try { const raw = localStorage.getItem(EDITS_KEY); const obj = raw ? JSON.parse(raw) : {}; return obj && typeof obj === 'object' ? obj : {}; }
  catch { return {}; }
}
function saveEdits(edits) { localStorage.setItem(EDITS_KEY, JSON.stringify(edits || {})); }
function eventStableId(dayId, act) {
  if (act._customId) return act._customId;
  if (act._id) return act._id;
  const base = `${dayId}|${act.time||''}|${act.end||''}|${act.title||''}`;
  return 'evt-' + base.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,80);
}
function applyEditsToActivity(dayId, act) {
  const id = eventStableId(dayId, act);
  const edits = getEdits();
  const patch = edits[id];
  if (!patch || typeof patch !== 'object') return act;
  const merged = { ...act, ...patch };
  // keep internal ids
  merged._customId = act._customId;
  merged._id = act._id;
  merged._stableId = id;
  return merged;
}

async function apiGetState() {
  try {
    const r = await fetch('/api/state', { cache: 'no-store' });
    if (!r.ok) throw new Error('state');
    return await r.json();
  } catch {
    return null;
  }
}
async function apiAddEvent(event) {
  try {
    const r = await fetch('/api/events', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ event }) });
    if (!r.ok) throw new Error('add');
    return await r.json();
  } catch {
    return null;
  }
}
async function apiDeleteEvent(id) {
  try {
    const r = await fetch('/api/delete', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ id }) });
    if (!r.ok) throw new Error('delete');
    return await r.json();
  } catch {
    return null;
  }
}
async function apiEditEvent(id, patch) {
  try {
    const r = await fetch('/api/edit', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ id, patch }) });
    if (!r.ok) throw new Error('edit');
    return await r.json();
  } catch {
    return null;
  }
}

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

async function addCustomEvent(event) {
  // shared first
  const res = await apiAddEvent(event);
  if (res && res.state) {
    saveCustomEvents(res.state.events || []);
    saveDeletedIds(res.state.deleted || []);
    saveEdits(res.state.edits && typeof res.state.edits === 'object' ? res.state.edits : {});
    _lastStateSig = JSON.stringify({
      events: Array.isArray(res.state.events) ? res.state.events : [],
      deleted: Array.isArray(res.state.deleted) ? res.state.deleted : [],
      edits: res.state.edits && typeof res.state.edits === 'object' ? res.state.edits : {}
    });
    return true;
  }
  // fallback local (keep locally; will migrate on next sync)
  const events = loadCustomEvents();
  events.push(event);
  saveCustomEvents(events);
  return false;
}

let _lastStateSig = '';
async function syncSharedState({renderAfter=true, migrateLocal=false}={}) {
  const state = await apiGetState();
  if (!state) return false;
  const serverEvents = Array.isArray(state.events) ? state.events : [];
  const serverDeleted = Array.isArray(state.deleted) ? state.deleted : [];
  const serverEdits = state.edits && typeof state.edits === 'object' ? state.edits : {};

  if (migrateLocal) {
    const local = loadCustomEvents();
    const serverIds = new Set(serverEvents.map(e => e && e.id));
    const deletedSet = new Set(serverDeleted);
    for (const evt of local) {
      if (!evt || !evt.id) continue;
      if (serverIds.has(evt.id) || deletedSet.has(evt.id)) continue;
      // push local-only event to server
      const res = await apiAddEvent(evt);
      if (res && res.state) {
        state.events = res.state.events || serverEvents;
        state.deleted = res.state.deleted || serverDeleted;
        state.edits = res.state.edits || serverEdits;
      }
    }
  }

  // Preserve local-only events that server doesn't know yet (avoids disappearing just-created events)
  const mergedEvents = Array.isArray(state.events) ? [...state.events] : [...serverEvents];
  const mergedDeleted = new Set(Array.isArray(state.deleted) ? state.deleted : serverDeleted);
  const mergedIds = new Set(mergedEvents.map(e => e && e.id));
  for (const evt of loadCustomEvents()) {
    if (!evt || !evt.id) continue;
    if (mergedDeleted.has(evt.id) || mergedIds.has(evt.id)) continue;
    mergedEvents.push(evt);
    apiAddEvent(evt).catch(()=>{});
  }

  const finalState = {
    events: mergedEvents,
    deleted: Array.isArray(state.deleted) ? state.deleted : serverDeleted,
    edits: state.edits && typeof state.edits === 'object' ? state.edits : serverEdits
  };
  const sig = JSON.stringify(finalState);
  if (sig === _lastStateSig) return false;
  _lastStateSig = sig;
  saveCustomEvents(finalState.events);
  saveDeletedIds(finalState.deleted);
  saveEdits(finalState.edits);
  mergeCustomEvents();
  if (renderAfter && !isDragging) { render(); renderFlights(); renderCar(); }
  return true;
}

function startSharedSync() {
  // initial sync + migrate local-only events to server
  syncSharedState({renderAfter:true, migrateLocal:true});
  // polling for shared updates (lightweight)
  setInterval(() => {
    if (document.hidden) return;
    if (document.querySelector('.modal.is-open')) return;
    syncSharedState({renderAfter:true});
  }, 30000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !document.querySelector('.modal.is-open')) syncSharedState({renderAfter:true});
  });
}

function mergeCustomEvents() {
  // Remove previously merged custom events (never touch built-in events)
  const deletedIds = new Set(getDeletedIds());
  WEEK.forEach((day) => {
    day.activities = day.activities.filter((a) => !a._customId);
  });

  const custom = loadCustomEvents().filter((evt) => evt && typeof evt === 'object');
  custom.forEach((evt) => {
    try {
      const day = WEEK.find((d) => d.id === evt.dayId);
      if (!day) return;
      const time = typeof evt.time === 'string' ? evt.time : '';
      const end = typeof evt.end === 'string' ? evt.end : '';
      if (!/^\d{1,2}:\d{2}$/.test(time) || !/^\d{1,2}:\d{2}$/.test(end)) return;
      day.activities.push({
        _customId: evt.id || ('custom-' + Date.now()),
        time,
        end,
        category: evt.category || 'Plan',
        type: evt.type || 'visita',
        title: evt.title || 'Evento',
        location: evt.location || 'Por confirmar',
        people: Array.isArray(evt.people) && evt.people.length ? evt.people : ['Todos'],
        peopleLabel: evt.peopleLabel || 'Todos',
        image: evt.image || pickImageForEvent({type: evt.type || 'visita', title: evt.title || '', location: evt.location || '', description: evt.description || ''}),
        description: evt.description || 'Sin descripción.'
      });
    } catch (e) {
      // ignore bad custom event
    }
  });

  // apply edits (for both built-in and custom)
  const edits = getEdits();
  WEEK.forEach((day) => {
    day.activities = day.activities.map((act) => {
      const id = eventStableId(day.id, act);
      const patch = edits[id];
      if (!patch || typeof patch !== 'object') return act;
      const merged = { ...act, ...patch };
      if (act._customId) merged._customId = act._customId;
      if (act._id) merged._id = act._id;
      merged._stableId = id;
      return merged;
    });

    // dedupe by stable id (prevents duplicates from sync glitches)
    const seen = new Set();
    day.activities = day.activities.filter((act) => {
      const id = eventStableId(day.id, act);
      if (deletedIds.has(id) || (act._customId && deletedIds.has(act._customId))) return false;
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  });
}

function pickImageForType(type) {
  const images = {
    visita: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=70',
    comida: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=70',
    playa: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=70',
    naturaleza: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=70',
    familia: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=70',
    traslado: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=70'
  };
  return images[type] || images.visita;
}

function pickImageForEvent({type='visita', title='', location='', description=''} = {}) {
  const text = `${title} ${location} ${description}`.toLowerCase();
  const has = (...words) => words.some(w => text.includes(w));
  if (has('teide', 'cañadas', 'canadas')) return 'https://commons.wikimedia.org/wiki/Special:FilePath/Teide%20-%20Teide%20National%20Park%20%28Tenerife%29%2001.jpg?width=1280';
  if (has('loro parque')) return 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=70';
  if (has('siam park','siam')) return 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=70';
  if (has('masca')) return 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=70';
  if (has('anaga','teresitas','taganana')) return 'https://commons.wikimedia.org/wiki/Special:FilePath/Playa%20de%20Las%20Teresitas%20en%20Santa%20Cruz.jpg?width=1280';
  if (has('garachico')) return 'https://commons.wikimedia.org/wiki/Special:FilePath/Garachico%20%2822%29.jpg?width=1280';
  if (has('la laguna','laguna')) return 'https://commons.wikimedia.org/wiki/Special:FilePath/La%20Laguna%20BW%201.JPG?width=1280';
  if (has('candelaria')) return 'https://commons.wikimedia.org/wiki/Special:FilePath/Bas%C3%ADlica%20de%20Nuestra%20Se%C3%B1ora%20de%20la%20Candelaria%2C%20Candelaria%2C%20Tenerife%2C%20Espa%C3%B1a%2C%202012-12-12%2C%20DD%2002.jpg?width=1280';
  if (has('puerto de la cruz')) return 'https://commons.wikimedia.org/wiki/Special:FilePath/Puerto%20de%20la%20Cruz%20-%20Playa%20Jard%C3%ADn%20y%20Castillo%20San%20Felipe%20Dec%202017.jpg?width=1280';
  if (has('santa cruz')) return 'https://commons.wikimedia.org/wiki/Special:FilePath/At%20Plaza%20de%20Espa%C3%B1a%2C%20Santa%20Cruz%20de%20Tenerife%202019%20009.jpg?width=1280';
  if (has('los gigantes','acantilado')) return 'https://commons.wikimedia.org/wiki/Special:FilePath/Acantilados%20de%20Los%20Gigantes.jpg?width=1280';
  if (has('playa','baño','piscina','costa','mar ','océano','oceano','snorkel')) return 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=70';
  if (has('vuelo','avion','avión','aeropuerto','binter','despegue','aterriz')) return 'https://commons.wikimedia.org/wiki/Special:FilePath/EC-NFA%20Embraer%20E195-E2%20Binter%20VGO.jpg?width=1280';
  if (has('coche','alquiler','topcar','conduc','carretera','parking','recogida coche','devolución coche','devolucion coche')) return 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=70';
  if (has('comida','cena','almuerzo','restaurante','guachinche','tapas','desayuno','brunch')) return 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=70';
  if (has('cumple','familia','casa','reunión','reunion','visita familiar')) return 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=70';
  if (has('sender','camino','ruta','excurs','mirador','montaña','naturaleza')) return 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=70';
  return pickImageForType(type);
}

function timeToMinutes(timeStr) {
  if (timeStr === '24:00') return 24 * 60;
  if (!timeStr || typeof timeStr !== 'string' || !timeStr.includes(':')) return 0;
  const [h, m] = timeStr.split(':').map(Number);
  const hh = Number.isFinite(h) ? h : 0;
  const mm = Number.isFinite(m) ? m : 0;
  return hh * 60 + mm;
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
  return day.activities
    .filter((a) => !isEventDeleted(eventStableId(day.id, a)))
    .filter((a) => activityMatchesFilter(a, activeFilter));
}

function typeIcon(type) {
  const icons = {
    comida: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3v8a2 2 0 0 0 4 0V3M8 11v10M16 3v10m0 0v8m0-8a3 3 0 0 0 3-3V3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    traslado: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 17h14l-1.2-5.2A2 2 0 0 0 15.8 10H8.2a2 2 0 0 0-2 1.6L5 17Z" stroke="currentColor" stroke-width="1.6"/><circle cx="8.5" cy="17.5" r="1.5" fill="currentColor"/><circle cx="15.5" cy="17.5" r="1.5" fill="currentColor"/></svg>',
    familia: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1" stroke="currentColor" stroke-width="1.6"/><circle cx="9.5" cy="7.5" r="3" stroke="currentColor" stroke-width="1.6"/><path d="M21 20v-1a4 4 0 0 0-3-3.87M16 4.13a3 3 0 0 1 0 5.75" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    playa: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 5a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7Z" stroke="currentColor" stroke-width="1.6"/><path d="M12 2v3m0 7v10M5 21h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    naturaleza: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 4 19h16L12 3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 19l3-5 3 5" stroke="currentColor" stroke-width="1.4"/></svg>',
    vuelo: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 1 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z" fill="currentColor"/></svg>',
    coche: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 17h14l-1.2-5.2A2 2 0 0 0 15.8 10H8.2a2 2 0 0 0-2 1.6L5 17Z" stroke="currentColor" stroke-width="1.6"/><circle cx="8.5" cy="17.5" r="1.5" fill="currentColor"/><circle cx="15.5" cy="17.5" r="1.5" fill="currentColor"/></svg>'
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
  if (!container) return;
  container.innerHTML = `
    <select class="filter-select" id="filterSelect" aria-label="Filtrar por persona o grupo">
      ${FILTERS.map((f) => `<option value="${escapeHtml(f)}" ${f === activeFilter ? 'selected' : ''}>${escapeHtml(f)}</option>`).join('')}
    </select>
  `;

  const sel = container.querySelector('#filterSelect');
  if (sel) {
    sel.addEventListener('change', () => {
      activeFilter = sel.value;
      render();
      goToDay(currentIndex, false);
    });
  }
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

function buildHourLabels(range) {
  const { start, end, totalHours } = range;
  let html = '';
  for (let hour = start; hour <= end; hour += 1) {
    const topPct = ((hour - start) / totalHours) * 100;
    const label = `${String(hour).padStart(2, '0')}:00`;
    html += `<div class="hour-label" style="top:${topPct}%">${label}</div>`;
  }
  return html;
}

function buildHourDots(range) {
  const { start, end, totalHours } = range;
  let html = '';
  for (let hour = start; hour <= end; hour += 1) {
    const topPct = ((hour - start) / totalHours) * 100;
    html += `<div class="hour-dot" style="top:${topPct}%" aria-hidden="true"></div>`;
  }
  return html;
}

function buildCard(activity, layoutInfo, range) {
  const duration = formatDuration(activity.time, activity.end);
  const isCompact = false;
  const cardEventId = activity._stableId || activity._customId || ('evt-' + String(activity.title||'').toLowerCase().replace(/[^a-z0-9]+/g,'-'));

  const totalCols = layoutInfo ? layoutInfo.totalCols : 1;
  const col = layoutInfo ? layoutInfo.col : 0;
  const gap = 8;
  const leftBase = 18;
  const rightMargin = 10;

  const leftStyle = `calc(${leftBase}px + ((100% - ${leftBase + rightMargin}px) * ${col} / ${totalCols}) + ${col > 0 ? gap / 2 : 0}px)`;
  const widthStyle = `calc(((100% - ${leftBase + rightMargin}px) / ${totalCols}) - ${totalCols > 1 ? gap / 2 : 0}px)`;

  const peopleLabel = activity.peopleLabel || (activity.people || []).join(', ');
  const type = activity.type || 'visita';
  const isFlight = type === 'vuelo' && activity.flight;
  const f = activity.flight || null;

  const timeBadge = isFlight
    ? `${escapeHtml(f.origen.hora)} ${escapeHtml(f.origen.tz)} → ${escapeHtml(f.destino.hora)} ${escapeHtml(f.destino.tz)}`
    : `${escapeHtml(activity.time)} - ${escapeHtml(activity.end)}`;

  const frontTitle = escapeHtml(activity.title);
  const frontLocation = escapeHtml(activity.location);

  const frontMedia = isFlight ? `
            <div class="card-media card-media-flight">
              <div class="flight-card-visual">
                <div class="flight-visual-top">
                  <span class="flight-airline">${escapeHtml(f.aerolinea)}</span>
                  <span class="flight-cabin">${escapeHtml(f.cabina)}</span>
                </div>
                <div class="flight-route">
                  <div class="flight-point">
                    <span class="flight-code">${escapeHtml(f.origen.iata)}</span>
                    <span class="flight-city">${escapeHtml(f.origen.ciudad)}</span>
                    <span class="flight-time">${escapeHtml(f.origen.hora)} <small>${escapeHtml(f.origen.tz)}</small></span>
                  </div>
                  <div class="flight-path" aria-hidden="true">
                    <span class="flight-path-line"></span>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 1 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z" fill="currentColor"/></svg>
                    <span class="flight-path-line"></span>
                  </div>
                  <div class="flight-point flight-point-end">
                    <span class="flight-code">${escapeHtml(f.destino.iata)}</span>
                    <span class="flight-city">${escapeHtml(f.destino.ciudad)}</span>
                    <span class="flight-time">${escapeHtml(f.destino.hora)} <small>${escapeHtml(f.destino.tz)}</small></span>
                  </div>
                </div>
                <div class="flight-meta-row">
                  <span>${escapeHtml(f.numero)}</span>
                  <span>${escapeHtml(f.duracion)}</span>
                  <span>${escapeHtml(f.sentido)}</span>
                </div>
              </div>
            </div>` : `
            <div class="card-media">
              <img src="${escapeHtml(activity.image)}" alt="${escapeHtml(activity.title)}" loading="lazy" />
              <div class="card-media-overlay"></div>
              <div class="card-time-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.6"/><path d="M12 8v4l2.5 2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
                <span>${timeBadge}</span>
              </div>
              <div class="card-flip-hint" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M7 7h10v10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M17 7L7 17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
              </div>
            </div>`;

  const deleteBtn = (id) => `<span class="card-x-delete" role="button" tabindex="0" data-delete-event="${escapeHtml(id)}" aria-label="Eliminar evento" title="Eliminar evento">×</span>`;
  const editBtn = (id) => `<span class="card-edit-btn" role="button" tabindex="0" data-edit-event="${escapeHtml(id)}" aria-label="Editar evento" title="Editar evento"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20h4l10.2-10.2a1 1 0 0 0 0-1.4l-2.6-2.6a1 1 0 0 0-1.4 0L4 16v4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12.5 6.5l5 5" stroke="currentColor" stroke-width="1.6"/></svg></span>`;

  const frontBody = isFlight ? `
            <div class="card-body">
              <div class="card-body-main">
                <p class="card-category"><span class="card-type-icon">${typeIcon(type)}</span>${escapeHtml(activity.category)}</p>
                <h3 class="card-title">${frontTitle}</h3>
                <p class="card-location">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="11" r="2.5" stroke="currentColor" stroke-width="1.5"/></svg>
                  <span>${frontLocation}</span>
                </p>
                <p class="card-people">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1" stroke="currentColor" stroke-width="1.5"/><circle cx="9.5" cy="7.5" r="3" stroke="currentColor" stroke-width="1.5"/></svg>
                  <span>${escapeHtml(peopleLabel)}</span>
                </p>
              </div>
              <div class="card-body-right">
                <span class="card-duration">${escapeHtml(f.duracion)}</span>
                <div class="card-actions">
                  ${editBtn(cardEventId)}
                  ${deleteBtn(cardEventId)}
                </div>
              </div>
            </div>` : `
            <div class="card-body">
              <div class="card-body-main">
                <p class="card-category"><span class="card-type-icon">${typeIcon(type)}</span>${escapeHtml(activity.category)}</p>
                <h3 class="card-title">${frontTitle}</h3>
                <p class="card-location">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="11" r="2.5" stroke="currentColor" stroke-width="1.5"/></svg>
                  <span>${frontLocation}</span>
                </p>
                <p class="card-people">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1" stroke="currentColor" stroke-width="1.5"/><circle cx="9.5" cy="7.5" r="3" stroke="currentColor" stroke-width="1.5"/></svg>
                  <span>${escapeHtml(peopleLabel)}</span>
                </p>
              </div>
              <div class="card-body-right">
                <span class="card-duration">${escapeHtml(duration)}</span>
                <div class="card-actions">
                  ${editBtn(cardEventId)}
                  ${deleteBtn(cardEventId)}
                </div>
              </div>
            </div>`;

  const backContent = isFlight ? `
            <div class="card-back-top">
              <div>
                <p class="card-back-label">Vuelo confirmado · ${escapeHtml(f.numero)}</p>
                <h3 class="card-back-title">${escapeHtml(f.origen.iata)} → ${escapeHtml(f.destino.iata)}</h3>
                <p class="card-back-time">${escapeHtml(f.origen.hora)} ${escapeHtml(f.origen.tz)} · ${escapeHtml(f.destino.hora)} ${escapeHtml(f.destino.tz)} · ${escapeHtml(f.duracion)}</p>
              </div>
              <span class="card-back-close" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M7 7l10 10M17 7 7 17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
              </span>
            </div>
            <p class="card-back-desc">${escapeHtml(activity.description)}</p>
            <div class="flight-back-grid">
              <div><span class="flight-back-k">Aerolínea</span><span class="flight-back-v">${escapeHtml(f.aerolinea)}</span></div>
              <div><span class="flight-back-k">Cabina</span><span class="flight-back-v">${escapeHtml(f.cabina)}</span></div>
              <div><span class="flight-back-k">Origen</span><span class="flight-back-v">${escapeHtml(f.origen.aeropuerto)} (${escapeHtml(f.origen.tz)})</span></div>
              <div><span class="flight-back-k">Destino</span><span class="flight-back-v">${escapeHtml(f.destino.aeropuerto)} (${escapeHtml(f.destino.tz)})</span></div>
            </div>
            <div class="card-back-footer">
              <div class="card-back-meta">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 12h18M3 12l4-4M3 12l4 4M21 12l-4-4M21 12l-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                <span>Reserva: Gotogate · ${escapeHtml(f.aerolinea)}</span>
              </div>
              ${activity._customId ? `<button type="button" class="card-delete" data-delete-id="${escapeHtml(activity._customId)}">Eliminar evento</button>` : ''}
            </div>` : `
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
            </div>`;

  return `
    <div class="card-slot ${isCompact ? 'is-compact' : ''} ${totalCols > 1 ? 'is-parallel' : ''} ${isFlight ? 'is-flight' : ''}">
      <button
        class="card type-${escapeHtml(type)} ${isFlight ? 'card-flight' : ''}"
        type="button"
        aria-pressed="false"
        aria-label="Ver detalles de ${escapeHtml(activity.title)}"
      >
        <div class="card-inner">
          <div class="card-face card-front">
            ${frontMedia}
            ${frontBody}
          </div>
          <div class="card-face card-back ${isFlight ? 'card-back-flight' : ''}">
            ${backContent}
          </div>
        </div>
      </button>
    </div>
  `;
}

function buildDayPanel(day, index) {
  const visible = getVisibleActivities(day);
  const layout = layoutActivities(visible);

  // Group into rows by overlap/layout columns so parallels sit side-by-side
  const rows = [];
  const placed = new Set();
  const safeMin = (v) => { const n = timeToMinutes(v); return Number.isFinite(n) ? n : 0; };
  const sorted = visible.slice().sort((a,b) => (safeMin(a.time) - safeMin(b.time)) || (safeMin(a.end)-safeMin(b.end)) || String(a.title||'').localeCompare(String(b.title||'')));
  sorted.forEach((act) => {
    if (placed.has(act)) return;
    const group = [act];
    placed.add(act);
    let changed = true;
    while (changed) {
      changed = false;
      sorted.forEach((other) => {
        if (placed.has(other)) return;
        const overlaps = group.some(g => safeMin(other.time) < safeMin(g.end) && safeMin(other.end) > safeMin(g.time));
        if (overlaps) { group.push(other); placed.add(other); changed = true; }
      });
    }
    group.sort((a,b) => (safeMin(a.time)-safeMin(b.time)) || (safeMin(a.end)-safeMin(b.end)));
    rows.push(group);
  });
  // safety: never lose events
  const rowCount = rows.reduce((n,g)=>n+g.length,0);
  const renderedIds = new Set();
  rows.forEach(g => g.forEach(a => renderedIds.add(eventStableId(day.id,a))));
  const missing = sorted.filter(a => !renderedIds.has(eventStableId(day.id,a)));
  if (rowCount !== visible.length || missing.length) {
    // fallback: render all as single rows in time order (never hide events)
    const seen = new Set();
    const flat = [];
    sorted.forEach(a => { const k = eventStableId(day.id,a); if (seen.has(k)) return; seen.add(k); flat.push([a]); });
    rows.length = 0; flat.forEach(r => rows.push(r));
  }

  let cardsHtml = '';
  if (!visible.length) {
    cardsHtml = `
      <div class="empty-state empty-state-list">
        <div class="empty-icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M3 9h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        </div>
        <h3>Sin actividades</h3>
        <p>${activeFilter === 'Todos'
          ? 'No hay actividades programadas para este día.'
          : `No hay actividades para <strong>${escapeHtml(activeFilter)}</strong> en este día con el filtro actual.`}</p>
      </div>`;
  } else {
    cardsHtml = rows.map((group) => {
      try {
        if (group.length === 1) {
          group[0]._stableId = eventStableId(day.id, group[0]);
          return `<div class="cards-row">${buildCard(group[0], { col: 0, totalCols: 1 }, null)}</div>`;
        }
        return `<div class="cards-row cards-row-parallel">${group.map(act => { try { act._stableId = eventStableId(day.id, act); return buildCard(act, { col: 0, totalCols: group.length }, null); } catch(e){ console.error('card build error', e, act); return ''; } }).join('')}</div>`;
      } catch(e) {
        console.error('row build error', e, group);
        return '';
      }
    }).join('');
  }

  return `
    <section
      class="day-panel"
      id="day-panel-${day.id}"
      role="tabpanel"
      aria-labelledby="tab-${day.id}"
      aria-hidden="${index === currentIndex ? 'false' : 'true'}"
      data-day-index="${index}"
    >
      <div class="cards-list">
        ${cardsHtml}
      </div>
    </section>
  `;
}


function renderFlights() {
  const grid = document.getElementById('flightsGrid');
  if (!grid) return;
  const flights = [];
  WEEK.forEach(day => (day.activities||[]).forEach(a => { if (a.type === 'vuelo' && a.flight) flights.push({day, a}); }));
  const seen = new Set();
  const uniq = [];
  flights.forEach(({day,a}) => { const k=(a.flight.numero||a.title)+'|'+(a.flight.fecha||day.id); if(seen.has(k)) return; seen.add(k); uniq.push({day,a}); });
  grid.innerHTML = uniq.map(({day,a}) => {
    const f=a.flight;
    const origen = f.origen && typeof f.origen === 'object' ? f.origen : { ciudad: f.origen || '', iata: '', hora: f.salida_local || '', tz: f.salida_tz || '' };
    const destino = f.destino && typeof f.destino === 'object' ? f.destino : { ciudad: f.destino || '', iata: '', hora: f.llegada_local || '', tz: f.llegada_tz || '' };
    const origenCode = origen.iata || origen.ciudad || '';
    const destinoCode = destino.iata || destino.ciudad || '';
    const salida = [origen.hora, origen.tz].filter(Boolean).join(' ');
    const llegada = [destino.hora, destino.tz].filter(Boolean).join(' ');
    const pax = Array.isArray(f.pasajeros) ? f.pasajeros.join(', ') : (f.pasajeros || '');
    return `<article class="flight-card">
      <div class="flight-top">
        <span class="flight-badge">${escapeHtml(String(f.numero||'Vuelo'))}</span>
        <span class="flight-date">${escapeHtml(day.name)} · ${escapeHtml(day.date)}</span>
        <button type="button" class="card-edit-btn panel-edit-btn" data-panel-edit="${escapeHtml(eventStableId(day.id,a))}" data-day-id="${escapeHtml(day.id)}" aria-label="Editar vuelo" title="Editar">✎</button>
      </div>
      <div class="flight-route">
        <div class="flight-point"><span class="flight-code">${escapeHtml(String(origenCode))}</span><span class="flight-time">${escapeHtml(salida)}</span></div>
        <div class="flight-arrow" aria-hidden="true">→</div>
        <div class="flight-point flight-point-right"><span class="flight-code">${escapeHtml(String(destinoCode))}</span><span class="flight-time">${escapeHtml(llegada)}</span></div>
      </div>
      <div class="flight-meta">
        <span class="flight-meta-item">${escapeHtml(String(f.duracion||''))}</span>
        <span class="flight-meta-item">${escapeHtml(String(f.aerolinea||'Binter Canarias'))}</span>
        <span class="flight-meta-item">${escapeHtml(String(pax))}</span>
      </div>
    </article>`;
  }).join('') || '<p class="flights-sub">Sin vuelos.</p>';
}

function renderCar() {
  const grid = document.getElementById('carGrid');
  if (!grid) return;
  const c = CAR_RENTAL || {};
  const safe = (v) => (v && typeof v === 'object') ? '' : (v ?? '');
  const recogida = c.recogida || {};
  const devolucion = c.devolucion || {};
  const recogidaTxt = [safe(recogida.fecha), safe(recogida.hora_local), safe(recogida.tz)].filter(Boolean).join(' ');
  const devolucionTxt = [safe(devolucion.fecha), safe(devolucion.hora_local), safe(devolucion.tz)].filter(Boolean).join(' ');
  grid.innerHTML = `<article class="flight-card car-card">
    <div class="flight-top">
      <span class="flight-badge">${escapeHtml(String(safe(c.compania) || 'Coche'))}</span>
      <span class="flight-date">${escapeHtml(String(safe(c.numero_reserva) ? 'Reserva ' + safe(c.numero_reserva) : (safe(c.estado) || 'Reserva')))}</span>
    </div>
    <div class="flight-route car-route">
      <div class="flight-point"><span class="flight-code">${escapeHtml(String(safe(c.vehiculo) || ''))}</span><span class="flight-time">${escapeHtml([safe(c.transmision), safe(c.grupo)].filter(Boolean).join(' · '))}</span></div>
    </div>
    <div class="flight-meta car-meta">
      <span class="flight-meta-item"><strong>Titular</strong> ${escapeHtml(String(safe(c.titular) || ''))}</span>
      <span class="flight-meta-item"><strong>Recogida</strong> ${escapeHtml(recogidaTxt)}</span>
      <span class="flight-meta-item"><strong>Devolución</strong> ${escapeHtml(devolucionTxt)}</span>
      <span class="flight-meta-item">${escapeHtml(String(safe(recogida.oficina) || ''))}</span>
    </div>
  </article>`;
}

function renderNotes() {
  const list = document.getElementById('notesList');
  if (!list) return;
  const notes = Array.isArray(NOTES) ? NOTES : [];
  if (!notes.length) {
    list.innerHTML = '<li class="note-empty">No hay pendientes.</li>';
    return;
  }
  list.innerHTML = notes.map((n) => `
    <li class="note-item">
      <button type="button" class="note-btn" data-note-id="${escapeHtml(n.id)}">
        <span class="note-text">${escapeHtml(n.text || '')}</span>
        <span class="note-cta">Añadir</span>
      </button>
    </li>`).join('');
}
function render() {
  buildFilters();
  buildDayStrip();

  const slider = document.getElementById('slider');
  slider.innerHTML = WEEK.map((day, index) => buildDayPanel(day, index)).join('');

  // Card flip handlers
  slider.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', async (e) => {
      const editBtnEl = e.target.closest('[data-edit-event]');
      if (editBtnEl) {
        e.preventDefault();
        e.stopPropagation();
        const id = editBtnEl.getAttribute('data-edit-event');
        // find activity by id across days
        let foundDay = null; let foundAct = null;
        for (const day of WEEK) {
          const act = day.activities.find(a => eventStableId(day.id, a) === id);
          if (act) { foundDay = day; foundAct = act; break; }
        }
        if (foundDay && foundAct) openEditModal(foundDay.id, foundAct);
        return;
      }
      const deleteX = e.target.closest('[data-delete-event]');
      if (deleteX) {
        e.preventDefault();
        e.stopPropagation();
        const id = deleteX.getAttribute('data-delete-event');
        const title = card.querySelector('.card-title')?.textContent?.trim() || 'este evento';
        if (!confirm(`¿Eliminar "${title}"?`)) return;
        markEventDeleted(id);
        const remaining = loadCustomEvents().filter((evt) => evt.id !== id);
        saveCustomEvents(remaining);
        mergeCustomEvents();
        render();
        renderFlights();
        renderCar();
        const res = await apiDeleteEvent(id);
        if (res && res.state) {
          saveCustomEvents(Array.isArray(res.state.events) ? res.state.events : []);
          saveDeletedIds(Array.isArray(res.state.deleted) ? res.state.deleted : []);
          _lastStateSig = JSON.stringify(res.state);
          mergeCustomEvents();
          render();
          renderFlights();
          renderCar();
        }
        return;
      }
      const deleteBtn = e.target.closest('[data-delete-id]');
      if (deleteBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = deleteBtn.getAttribute('data-delete-id');
        const title = card.querySelector('.card-title')?.textContent?.trim() || 'este evento';
        if (!confirm(`¿Eliminar "${title}"?`)) return;
        markEventDeleted(id);
        const remaining = loadCustomEvents().filter((evt) => evt.id !== id);
        saveCustomEvents(remaining);
        mergeCustomEvents();
        render();
        renderFlights();
        renderCar();
        const res = await apiDeleteEvent(id);
        if (res && res.state) {
          saveCustomEvents(Array.isArray(res.state.events) ? res.state.events : []);
          saveDeletedIds(Array.isArray(res.state.deleted) ? res.state.deleted : []);
          _lastStateSig = JSON.stringify(res.state);
          mergeCustomEvents();
          render();
          renderFlights();
          renderCar();
        }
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
function weatherIcon(kind) {
  const icons = {
    sun: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7"/><path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    'partly-cloudy': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 17h8a3.5 3.5 0 0 0 0-7h-.5A4.5 4.5 0 0 0 7 8.5 3 3 0 0 0 7 14.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M9 6.5A3 3 0 0 1 14.5 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    cloudy: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 0-8h-.7A5 5 0 0 0 6.5 8 3.5 3.5 0 0 0 7 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    rain: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 15h10a4 4 0 0 0 0-8h-.7A5 5 0 0 0 6.5 5 3.5 3.5 0 0 0 7 12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M9 17l-1 2.5M13 17l-1 2.5M17 17l-1 2.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    fog: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9h16M4 13h16M6 17h12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
  };
  return icons[kind] || icons.sun;
}

function weatherCodeToIcon(code) {
  if (code === 0) return { icon:'sun', label:'Despejado' };
  if (code <= 2) return { icon:'partly-cloudy', label:'Nubes y claros' };
  if (code === 3) return { icon:'cloudy', label:'Nublado' };
  if (code >= 45 && code <= 48) return { icon:'cloudy', label:'Niebla' };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return { icon:'rain', label:'Lluvia' };
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return { icon:'cloudy', label:'Nieve' };
  if (code >= 95) return { icon:'storm', label:'Tormenta' };
  return { icon:'partly-cloudy', label:'Variable' };
}
function windDirText(deg) {
  const dirs = ['N','NE','E','SE','S','SO','O','NO'];
  return dirs[Math.round(((deg % 360) / 45)) % 8];
}
async function fetchLiveWeather() {
  try {
    const start = '2026-12-28';
    const end = '2027-01-04';
    const url = `https://api.open-meteo.com/v1/forecast?latitude=28.4682&longitude=-16.2546&daily=weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max,wind_direction_10m_dominant&timezone=Atlantic%2FCanary&start_date=${start}&end_date=${end}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('weather ' + res.status);
    const data = await res.json();
    const days = data && data.daily;
    if (!days || !Array.isArray(days.time)) return false;
    const byDate = {};
    days.time.forEach((date, i) => {
      byDate[date] = {
        code: days.weather_code?.[i],
        tmax: days.temperature_2m_max?.[i],
        tmin: days.temperature_2m_min?.[i],
        wind: days.wind_speed_10m_max?.[i],
        windDir: days.wind_direction_10m_dominant?.[i]
      };
    });
    const dateByDayId = { 'dia-28':'2026-12-28','dia-29':'2026-12-29','dia-30':'2026-12-30','dia-31':'2026-12-31','dia-1':'2027-01-01','dia-2':'2027-01-02','dia-3':'2027-01-03','dia-4':'2027-01-04' };
    let changed = false;
    WEEK.forEach(day => {
      const d = byDate[dateByDayId[day.id]];
      if (!d || d.tmax == null || d.tmin == null) return;
      const mapped = weatherCodeToIcon(Number(d.code));
      const tmin = Math.round(d.tmin);
      const tmax = Math.round(d.tmax);
      const wind = Math.round(Number(d.wind) || 0);
      const dir = windDirText(Number(d.windDir) || 0);
      day.weather = { ...day.weather, icon: mapped.icon, label: mapped.label, temp: `${tmin}–${tmax}°C`, wind: `${wind} km/h ${dir}` };
      changed = true;
    });
    if (changed) renderWeather(WEEK[currentIndex] || WEEK[0]);
    return changed;
  } catch (e) {
    console.warn('No se pudo actualizar el tiempo', e);
    return false;
  }
}

function renderWeather(day) {
  const el = document.getElementById('weatherStrip');
  if (!el) return;
  const w = day.weather;
  el.className = `weather-strip weather-${w.icon || 'sun'}`;
  el.innerHTML = `
      <div class="weather-row">
        <div class="weather-main">
          <span class="weather-icon">${weatherIcon(w.icon)}</span>
          <div class="weather-copy">
            <p class="weather-label">${escapeHtml(w.label)}</p>
            <p class="weather-note">${escapeHtml(w.note || '')}</p>
          </div>
        </div>
        <div class="weather-metrics">
          <span class="weather-pill"><strong>${escapeHtml(w.temp)}</strong> temp.</span>
          <span class="weather-pill"><strong>${escapeHtml(w.wind)}</strong> viento</span>
        </div>
      </div>`;
}

function updateUI() {
  const day = WEEK[currentIndex];
  const visible = getVisibleActivities(day);

  const dayTitleEl = document.getElementById('dayTitle');
  const dayDateEl = document.getElementById('dayDate');
  const dayCountEl = document.getElementById('dayCount');
  if (dayTitleEl) dayTitleEl.textContent = day.name;
  if (dayDateEl) dayDateEl.textContent = day.date;
  const count = visible.length;
  const total = day.activities.length;
  const countLabel = count === 1 ? '1 actividad' : `${count} actividades`;
  if (dayCountEl) dayCountEl.textContent = activeFilter === 'Todos' ? countLabel : `${countLabel} (de ${total})`;
  const agendaDayEl = document.getElementById('agendaDay');
  if (agendaDayEl) {
    const dayNum = (day.date || '').split(' ')[0] || (day.name || '').split(' ').pop() || '';
    agendaDayEl.textContent = `Día ${dayNum}`;
  }

  const acc = document.getElementById('dayAccommodation');
  const accText = day.accommodation || '';
  const parts = accText.split('\n').map(s => s.trim()).filter(Boolean);
  if (parts.length > 1) {
    const main = parts[0];
    const alerts = parts.slice(1).map(p => `<span class="acc-alert"><span class="acc-alert-dot" aria-hidden="true"></span>${escapeHtml(p)}</span>`).join('');
    acc.innerHTML = `<span class="acc-main">${escapeHtml(main)}</span>${alerts}`;
    acc.classList.add('has-alert');
  } else {
    acc.textContent = accText;
    acc.classList.remove('has-alert');
  }
  const dayMetaRow = document.getElementById('dayMetaRow');
  if (dayMetaRow) dayMetaRow.style.display = accText.trim() ? '' : 'none';

  renderWeather(day);

  const showTravelPanels = (day.id === 'dia-28' || day.id === 'dia-4');
  document.querySelectorAll('.flights-panel').forEach((panel) => {
    panel.style.display = showTravelPanels ? '' : 'none';
  });

  const weekRange = document.getElementById('weekRange');
  if (weekRange) weekRange.textContent = '';

  document.querySelectorAll('.day-chip').forEach((chip, index) => {
    const isActive = index === currentIndex;
    chip.classList.toggle('active', isActive);
    chip.setAttribute('aria-selected', String(isActive));
    chip.setAttribute('tabindex', isActive ? '0' : '-1');
  });

  // Show reservation blocks only on day 28 and day 4
  const showReservations = !!day && (day.id === 'dia-28' || day.id === 'dia-4');
  document.body.dataset.day = day ? day.id : '';
  document.querySelectorAll('.flights-panel:not(.car-panel), .car-panel').forEach(p => {
    p.style.display = showReservations ? '' : 'none';
    p.hidden = !showReservations;
  });

  document.querySelectorAll('.day-panel').forEach((panel, index) => {
    panel.setAttribute('aria-hidden', String(index !== currentIndex));
  });

  const prevDay = document.getElementById('prevDay');
  const nextDay = document.getElementById('nextDay');
  if (prevDay) prevDay.disabled = currentIndex === 0;
  if (nextDay) nextDay.disabled = currentIndex === WEEK.length - 1;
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
  document.getElementById('prevDay')?.addEventListener('click', () => goToDay(currentIndex - 1));
  document.getElementById('nextDay')?.addEventListener('click', () => goToDay(currentIndex + 1));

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
  pendingNoteId = null;
  editingEventId = null;
  editingEventDayId = null;
  const modal = document.getElementById('eventModal');
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const titleEl = modal.querySelector('#modalTitle');
  if (titleEl) titleEl.textContent = 'Añadir evento';
  const submitBtn = modal.querySelector('#eventSubmitBtn, button[type="submit"], .event-submit');
  if (submitBtn) { const lbl = submitBtn.querySelector('.btn-label'); if (lbl) lbl.textContent = 'Guardar evento'; else submitBtn.textContent = 'Guardar evento'; }

  const daySelect = document.getElementById('eventDay');
  if (daySelect) daySelect.value = WEEK[currentIndex].id;

  const start = document.getElementById('eventStart');
  const end = document.getElementById('eventEnd');
  if (start && !start.value) start.value = '12:00';
  if (end && !end.value) end.value = '13:00';

  const err = document.getElementById('formError');
  if (err) err.textContent = '';
  setTimeout(() => document.getElementById('eventTitle')?.focus(), 50);
}

function openModalForNote(note) {
  closeNotesModal();
  openModal();
  pendingNoteId = note.id;
  const titleEl = document.getElementById('modalTitle');
  if (titleEl) titleEl.textContent = 'Confirmar pendiente';

  // Prefill best-effort
  const text = note.text || '';
  document.getElementById('eventTitle').value = text.split('.')[0].slice(0, 80);
  document.getElementById('eventDescription').value = text;
  document.getElementById('eventLocation').value = '';
  document.getElementById('eventPeople').value = '';

  // Guess day from text
  const dayMatch = text.match(/D[ií]a\s*(\d+)/i);
  if (dayMatch) {
    const found = WEEK.find(d => d.name.includes(dayMatch[1]) || d.date.startsWith(dayMatch[1] + ' '));
    if (found) document.getElementById('eventDay').value = found.id;
  }
  // Guess time
  const timeMatch = text.match(/(\d{1,2}):(\d{2})/);
  if (timeMatch) {
    const h = String(timeMatch[1]).padStart(2,'0');
    const m = timeMatch[2];
    document.getElementById('eventStart').value = `${h}:${m}`;
    const endH = String(Math.min(23, parseInt(h,10)+1)).padStart(2,'0');
    document.getElementById('eventEnd').value = `${endH}:${m}`;
  }
  const err = document.getElementById('formError');
  if (err) err.textContent = 'Revisa los datos, guarda como evento y se quitará de pendientes.';
}


function openEditModal(dayId, activity) {
  pendingNoteId = null;
  editingEventId = eventStableId(dayId, activity);
  editingEventDayId = dayId;
  const modal = document.getElementById('eventModal');
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const titleEl = modal.querySelector('#modalTitle');
  if (titleEl) titleEl.textContent = 'Editar actividad';
  const submitBtn = modal.querySelector('#eventSubmitBtn, button[type="submit"], .event-submit');
  if (submitBtn) { const lbl = submitBtn.querySelector('.btn-label'); if (lbl) lbl.textContent = 'Guardar cambios'; else submitBtn.textContent = 'Guardar cambios'; }

  const daySelect = document.getElementById('eventDay');
  if (daySelect) daySelect.value = dayId;
  const typeEl = document.getElementById('eventType'); if (typeEl) typeEl.value = activity.type || 'visita';
  const title = document.getElementById('eventTitle'); if (title) title.value = activity.title || '';
  const start = document.getElementById('eventStart'); if (start) start.value = activity.time || '';
  const end = document.getElementById('eventEnd'); if (end) end.value = (activity.end === '24:00' ? '23:59' : (activity.end || ''));
  const people = document.getElementById('eventPeople'); if (people) people.value = activity.peopleLabel || (Array.isArray(activity.people) ? activity.people.join(', ') : '');
  const location = document.getElementById('eventLocation'); if (location) location.value = activity.location || '';
  const desc = document.getElementById('eventDescription'); if (desc) desc.value = activity.description || '';
  const img = document.getElementById('eventImage'); if (img) img.value = activity.image || '';
  const err = document.getElementById('formError'); if (err) err.textContent = '';
}
function closeModal() {
  const modal = document.getElementById('eventModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  const form = document.getElementById('eventForm');
  form?.reset();
  const err = document.getElementById('formError');
  if (err) err.textContent = '';
  const titleEl = modal.querySelector('#modalTitle');
  if (titleEl) titleEl.textContent = 'Añadir evento';
  const submitBtn = modal.querySelector('#eventSubmitBtn, button[type="submit"], .event-submit');
  if (submitBtn) { const lbl = submitBtn.querySelector('.btn-label'); if (lbl) lbl.textContent = 'Guardar evento'; else submitBtn.textContent = 'Guardar evento'; }
  editingEventId = null;
  editingEventDayId = null;
  const sb = document.getElementById('eventSubmitBtn'); if (sb) sb.disabled = false;
  savingEvent = false;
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

  const submitBtnEl = document.getElementById('eventSubmitBtn');
  submitBtnEl?.addEventListener('click', (e) => {
    // fallback for mobile browsers where submit event can be flaky
    if (form && typeof form.requestSubmit === 'function') {
      // let native submit happen; but if it doesn't, this is harmless
    }
  });
  let savingEvent = false;
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (savingEvent) return;
    const err = document.getElementById('formError');
    const submitBtnEl2 = document.getElementById('eventSubmitBtn');

    const dayId = document.getElementById('eventDay').value;
    const type = document.getElementById('eventType').value;
    const title = document.getElementById('eventTitle').value.trim();
    const startVal = document.getElementById('eventStart').value;
    const endVal = document.getElementById('eventEnd').value;
    const peopleInput = document.getElementById('eventPeople').value;
    const location = document.getElementById('eventLocation').value.trim();
    const description = document.getElementById('eventDescription').value.trim();

    if (!title) { err.textContent = 'Escribe un nombre para el evento.'; return; }
    if (!startVal || !endVal) { err.textContent = 'Indica la hora de inicio y fin.'; return; }

    const startMin = timeToMinutes(startVal);
    const endMin = timeToMinutes(endVal);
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
    const safeEnd = endVal === '00:00' ? '24:00' : endVal;
    const finalEndMin = timeToMinutes(safeEnd);
    if (finalEndMin > maxAllowed) {
      err.textContent = 'La hora de fin debe ser como máximo 24:00.';
      return;
    }

    const { people, peopleLabel } = normalizePeople(peopleInput);
    const typeLabels = { visita: 'Visita', comida: 'Comida', playa: 'Playa', naturaleza: 'Naturaleza', familia: 'Familia', traslado: 'Traslado' };
    const imageUrl = (document.getElementById('eventImage')?.value || '').trim();

    savingEvent = true;
    if (submitBtnEl2) submitBtnEl2.disabled = true;

    try {
      if (editingEventId) {
        const patch = {
          dayId,
          time: startVal,
          end: safeEnd,
          category: typeLabels[type] || 'Plan',
          type,
          title,
          location: location || 'Por confirmar',
          people,
          peopleLabel,
          image: imageUrl || pickImageForEvent({type, title, location, description}),
          description: description || 'Sin descripción.'
        };
        const custom = loadCustomEvents();
        const idx = custom.findIndex(ev => ev.id === editingEventId);
        if (idx >= 0) {
          custom[idx] = { ...custom[idx], ...patch, id: editingEventId };
          saveCustomEvents(custom);
        } else {
          const edits = getEdits();
          edits[editingEventId] = { ...(edits[editingEventId] || {}), ...patch };
          saveEdits(edits);
        }
        mergeCustomEvents();
        activeFilter = 'Todos';
        const dayIndex = WEEK.findIndex((d) => d.id === dayId);
        if (dayIndex >= 0) currentIndex = dayIndex;
        try{render();}catch(e){console.error(e)} try{renderFlights();}catch(e){} try{renderCar();}catch(e){} try{renderNotes();}catch(e){}
        closeModal();
        const res = await apiEditEvent(editingEventId, patch);
        if (res && res.state) {
          saveCustomEvents(Array.isArray(res.state.events) ? res.state.events : []);
          saveDeletedIds(Array.isArray(res.state.deleted) ? res.state.deleted : []);
          saveEdits(res.state.edits && typeof res.state.edits === 'object' ? res.state.edits : {});
          _lastStateSig = JSON.stringify(res.state);
          mergeCustomEvents();
          try{render();}catch(e){console.error(e)} try{renderFlights();}catch(e){} try{renderCar();}catch(e){}
        } else if (idx >= 0) {
          await apiAddEvent({ ...custom[idx] }).catch(()=>{});
        }
        return;
      }

      const newEvent = {
        id: 'custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
        dayId,
        time: startVal,
        end: safeEnd,
        category: typeLabels[type] || 'Plan',
        type,
        title,
        location: location || 'Por confirmar',
        people,
        peopleLabel,
        image: imageUrl || pickImageForEvent({type, title, location, description}),
        description: description || 'Sin descripción.'
      };

      // Save locally first so it never disappears
      const localBefore = loadCustomEvents();
      localBefore.push(newEvent);
      saveCustomEvents(localBefore);
      mergeCustomEvents();

      if (pendingNoteId) {
        NOTES = NOTES.filter((n) => n.id !== pendingNoteId);
        saveNotes(NOTES);
        pendingNoteId = null;
      }

      activeFilter = 'Todos';
      const dayIndex = WEEK.findIndex((d) => d.id === dayId);
      if (dayIndex >= 0) currentIndex = dayIndex;

      try{render();}catch(e){console.error('render after add failed',e)}
      try{renderFlights();}catch(e){}
      try{renderCar();}catch(e){}
      try{renderNotes();}catch(e){}
      closeModal();

      // Then sync to server (do not block UI)
      try {
        const res = await apiAddEvent(newEvent);
        if (res && res.state) {
          // merge server state but keep any local-only events
          const serverEvents = Array.isArray(res.state.events) ? res.state.events : [];
          const serverDeleted = Array.isArray(res.state.deleted) ? res.state.deleted : [];
          const serverEdits = res.state.edits && typeof res.state.edits === 'object' ? res.state.edits : {};
          const deletedSet = new Set(serverDeleted);
          const byId = new Map();
          serverEvents.forEach(ev => { if (ev && ev.id) byId.set(ev.id, ev); });
          // keep local-only not-yet-known
          loadCustomEvents().forEach(ev => { if (ev && ev.id && !byId.has(ev.id) && !deletedSet.has(ev.id)) byId.set(ev.id, ev); });
          const merged = Array.from(byId.values());
          saveCustomEvents(merged);
          saveDeletedIds(serverDeleted);
          saveEdits(serverEdits);
          _lastStateSig = JSON.stringify({events: merged, deleted: serverDeleted, edits: serverEdits});
          mergeCustomEvents();
          if (!isDragging) { try{render();}catch(e){} try{renderFlights();}catch(e){} try{renderCar();}catch(e){} }
        }
      } catch(syncErr) {
        console.warn('No se pudo sincronizar el evento ahora, se quedó guardado localmente', syncErr);
      }
    } catch (err2) {
      console.error('Error guardando evento', err2);
      const errEl = document.getElementById('formError');
      if (errEl) errEl.textContent = 'No se pudo guardar. Revisa los datos e inténtalo de nuevo.';
    } finally {
      savingEvent = false;
      const sb = document.getElementById('eventSubmitBtn');
      if (sb) sb.disabled = false;
    }
  });
}

/* -------------------- PACK / MALETA -------------------- */
const PACK_KEY = 'tenerife-pack-v1';
const PACK_PEOPLE = ['Miguel', 'Carmen', 'Jorge', 'Gonzalo', 'Cristina', 'Cris', 'Yago', 'Miguel P'];
const DEFAULT_PACK_ITEMS = [
  { id:'p-doc', label:'DNI / documentación', qty:1, checked:false },
  { id:'p-tarjetas', label:'Tarjetas / dinero', qty:1, checked:false },
  { id:'p-movil', label:'Móvil + cargador', qty:1, checked:false },
  { id:'p-neceser', label:'Neceser', qty:1, checked:false },
  { id:'p-gafas', label:'Gafas de sol', qty:1, checked:false },
  { id:'p-bano', label:'Bañador / toalla playa', qty:1, checked:false },
  { id:'p-zapas', label:'Zapatillas cómodas', qty:1, checked:false },
  { id:'p-abrigo', label:'Abrigo ligero / cortavientos', qty:1, checked:false },
  { id:'p-protector', label:'Protector solar', qty:1, checked:false }
];
const DEFAULT_ROPA_GROUP = {
  id:'g-ropa', label:'Ropa cómoda para 8 días', type:'group', collapsed:false,
  items:[
    { id:'r-calz', label:'calzoncillos / bragas', qty:8, checked:false },
    { id:'r-calc', label:'calcetines', qty:8, checked:false },
    { id:'r-camis', label:'camisetas', qty:6, checked:false },
    { id:'r-camisas', label:'camisas / polos', qty:3, checked:false },
    { id:'r-pantal', label:'pantalones largos / cortos', qty:4, checked:false },
    { id:'r-deporte', label:'ropa deporte', qty:2, checked:false },
    { id:'r-pijama', label:'pijama', qty:2, checked:false },
    { id:'r-sudadera', label:'sudadera / jersey', qty:2, checked:false }
  ]
};

function defaultPackForPerson() {
  return { items: DEFAULT_PACK_ITEMS.map(x=>({...x})), groups: [JSON.parse(JSON.stringify(DEFAULT_ROPA_GROUP))] };
}
function isPackDataValid(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  if (!Array.isArray(data.items) || !Array.isArray(data.groups)) return false;
  const ropa = data.groups.find(g => g && (g.id === 'g-ropa' || String(g.label||'').toLowerCase().includes('ropa c')));
  if (!ropa || !Array.isArray(ropa.items) || ropa.items.length < 8) return false;
  // default expects 9 base items + 8 ropa group items = 17
  const total = data.items.length + data.groups.reduce((n,g)=>n + ((g.items||[]).length), 0);
  if (total < 10) return false;
  return true;
}
function loadPackAll() {
  try { const raw = localStorage.getItem(PACK_KEY); const obj = raw ? JSON.parse(raw) : {}; return obj && typeof obj === 'object' ? obj : {}; } catch { return {}; }
}
function savePackAll(all) { localStorage.setItem(PACK_KEY, JSON.stringify(all || {})); }
function getPackForPerson(name) {
  const all = loadPackAll();
  let data = all[name];

  // old/missing/broken shape -> reset to default
  if (!isPackDataValid(data)) {
    data = defaultPackForPerson();
    all[name] = data;
    savePackAll(all);
    return data;
  }
  return data;
}
function setPackForPerson(name, data) {
  const all = loadPackAll();
  all[name] = data;
  savePackAll(all);
}
let currentPackPerson = PACK_PEOPLE[0];

function packProgress(data) {
  let total=0, done=0;
  (data.items||[]).forEach(i=>{ total++; if(i.checked) done++; });
  (data.groups||[]).forEach(g=> (g.items||[]).forEach(i=>{ total++; if(i.checked) done++; }));
  return {done,total};
}

function renderPack() {
  const personSel = document.getElementById('packPerson');
  const list = document.getElementById('packList');
  const prog = document.getElementById('packProgress');
  if (!list) return;
  let data = getPackForPerson(currentPackPerson);
  // guarantee valid pack data
  if (!isPackDataValid(data)) {
    data = defaultPackForPerson();
    const all = loadPackAll(); all[currentPackPerson] = data; savePackAll(all);
  }
  let ropa = data.groups.find(g => g && (g.id === 'g-ropa' || String(g.label||'').toLowerCase().includes('ropa c')));
  if (!ropa) {
    data = defaultPackForPerson();
    const all = loadPackAll(); all[currentPackPerson] = data; savePackAll(all);
    ropa = data.groups[0];
  }
  data.groups = [ropa, ...data.groups.filter(g => g !== ropa)];
  if (personSel && personSel.options.length === 0) {
    personSel.innerHTML = PACK_PEOPLE.map(p=>`<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join('');
  }
  if (personSel) personSel.value = currentPackPerson;
  const pr = packProgress(data);
  if (prog) prog.textContent = `${pr.done}/${pr.total}`;

  const renderItem = (item, groupId=null) => `
    <li class="pack-item">
      <label class="pack-check">
        <input type="checkbox" data-pack-check="${escapeHtml(item.id)}" data-group-id="${escapeHtml(groupId||'')}" ${item.checked ? 'checked' : ''} />
      </label>
      <span class="pack-label">${escapeHtml(item.label)}</span>
      <div class="pack-qty-wrap">
        <button type="button" class="pack-qty-btn" data-pack-qty-minus="${escapeHtml(item.id)}" data-group-id="${escapeHtml(groupId||'')}" aria-label="Menos">−</button>
        <span class="pack-qty" data-pack-qty="${escapeHtml(item.id)}" data-group-id="${escapeHtml(groupId||'')}">${Number(item.qty)||1}</span>
        <button type="button" class="pack-qty-btn" data-pack-qty-plus="${escapeHtml(item.id)}" data-group-id="${escapeHtml(groupId||'')}" aria-label="Más">+</button>
      </div>
      <button type="button" class="pack-delete" data-pack-delete="${escapeHtml(item.id)}" data-group-id="${escapeHtml(groupId||'')}" aria-label="Eliminar" title="Eliminar">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M7 7l1 12h8l1-12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M10 11v5M14 11v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </button>
    </li>`;

  const groupsHtml = (data.groups||[]).map(g => `
    <li class="pack-group ${g.collapsed ? 'is-collapsed' : ''}">
      <button type="button" class="pack-group-toggle" data-pack-toggle-group="${escapeHtml(g.id)}">
        <span class="pack-group-title">${escapeHtml(g.label)}</span>
        <span class="pack-group-meta">${(g.items||[]).filter(i=>i.checked).length}/${(g.items||[]).length}</span>
        <span class="pack-group-caret">${g.collapsed ? '▸' : '▾'}</span>
      </button>
      <ul class="pack-sublist" ${g.collapsed ? 'hidden' : ''}>
        ${(g.items||[]).map(i => renderItem(i, g.id)).join('')}
      </ul>
    </li>`).join('');

  const itemsHtml = (data.items||[]).map(i => renderItem(i, null)).join('');
  list.innerHTML = groupsHtml + itemsHtml;
}

function setupPackModal() {
  const fab = document.getElementById('fabPack');
  const modal = document.getElementById('packModal');
  const close = document.getElementById('packClose');
  const backdrop = document.getElementById('packBackdrop');
  const personSel = document.getElementById('packPerson');
  const addBtn = document.getElementById('packAddBtn');
  const input = document.getElementById('packNewItem');
  const list = document.getElementById('packList');

  const open = () => { renderPack(); modal?.classList.add('is-open'); modal?.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; };
  const closeModalFn = () => { modal?.classList.remove('is-open'); modal?.setAttribute('aria-hidden','true'); document.body.style.overflow=''; };

  fab?.addEventListener('click', (e)=>{ e.preventDefault(); open(); });
  close?.addEventListener('click', closeModalFn);
  backdrop?.addEventListener('click', closeModalFn);
  personSel?.addEventListener('change', () => { currentPackPerson = personSel.value; renderPack(); });

  document.getElementById('packResetBtn')?.addEventListener('click', () => {
    const all = loadPackAll();
    all[currentPackPerson] = defaultPackForPerson();
    savePackAll(all);
    renderPack();
  });

  function mutate(mutator) {
    const data = getPackForPerson(currentPackPerson);
    mutator(data);
    setPackForPerson(currentPackPerson, data);
    renderPack();
  }

  addBtn?.addEventListener('click', () => {
    const val = (input?.value || '').trim();
    if (!val) return;
    mutate((data) => { data.items.push({ id: 'p-' + Date.now() + '-' + Math.random().toString(36).slice(2,6), label: val, qty:1, checked:false }); });
    if (input) input.value = '';
  });
  input?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addBtn?.click(); } });

  list?.addEventListener('click', (e) => {
    const toggle = e.target.closest('[data-pack-toggle-group]');
    if (toggle) {
      const gid = toggle.getAttribute('data-pack-toggle-group');
      mutate((data)=>{ const g=(data.groups||[]).find(x=>x.id===gid); if(g) g.collapsed=!g.collapsed; });
      return;
    }
    const del = e.target.closest('[data-pack-delete]');
    if (del) {
      const id = del.getAttribute('data-pack-delete');
      const gid = del.getAttribute('data-group-id') || '';
      const name = del.closest('.pack-item')?.querySelector('.pack-label')?.textContent?.trim() || 'este elemento';
      if (!confirm(`¿Eliminar "${name}" de la maleta?`)) return;
      mutate((data) => {
        if (gid) { const g=(data.groups||[]).find(x=>x.id===gid); if(g) g.items=(g.items||[]).filter(i=>i.id!==id); }
        else { data.items = (data.items||[]).filter(i=>i.id!==id); }
      });
      return;
    }
    const plus = e.target.closest('[data-pack-qty-plus]');
    const minus = e.target.closest('[data-pack-qty-minus]');
    if (plus || minus) {
      const el = plus || minus;
      const id = el.getAttribute(plus ? 'data-pack-qty-plus' : 'data-pack-qty-minus');
      const gid = el.getAttribute('data-group-id') || '';
      const delta = plus ? 1 : -1;
      mutate((data) => {
        const arr = gid ? ((data.groups||[]).find(x=>x.id===gid)?.items || []) : (data.items||[]);
        const it = arr.find(i=>i.id===id);
        if (it) it.qty = Math.max(1, (Number(it.qty)||1) + delta);
      });
      return;
    }
  });

  list?.addEventListener('change', (e) => {
    const cb = e.target.closest('[data-pack-check]');
    if (!cb) return;
    const id = cb.getAttribute('data-pack-check');
    const gid = cb.getAttribute('data-group-id') || '';
    const checked = cb.checked;
    mutate((data) => {
      const arr = gid ? ((data.groups||[]).find(x=>x.id===gid)?.items || []) : (data.items||[]);
      const it = arr.find(i=>i.id===id);
      if (it) it.checked = checked;
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) closeModalFn();
  });
}

function openNotesModal() {
  const modal = document.getElementById('notesModal');
  if (!modal) return;
  renderNotes();
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeNotesModal() {
  const modal = document.getElementById('notesModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
function setupNotesModal() {
  const fab = document.getElementById('fabNotes');
  const modal = document.getElementById('notesModal');
  const close = document.getElementById('notesClose');
  const backdrop = document.getElementById('notesBackdrop');
  const list = document.getElementById('notesList');
  fab?.addEventListener('click', (e) => { e.preventDefault(); openNotesModal(); });
  close?.addEventListener('click', closeNotesModal);
  backdrop?.addEventListener('click', closeNotesModal);
  list?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-note-id]');
    if (!btn) return;
    const id = btn.getAttribute('data-note-id');
    const note = (NOTES || []).find(n => n.id === id);
    if (note) openModalForNote(note);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) closeNotesModal();
  });
}

function setupNotesToggle() {
  const btn = document.getElementById('notesToggle');
  const body = document.getElementById('notesBody');
  const txt = document.getElementById('notesToggleText');
  if (!btn || !body) return;
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    body.hidden = expanded;
    if (txt) txt.textContent = expanded ? 'Mostrar' : 'Ocultar';
    btn.classList.toggle('is-collapsed', expanded);
  });
}

function assignStableIds() {
  WEEK.forEach((day) => {
    day.activities.forEach((act, i) => {
      if (!act._id && !act._customId) {
        act._id = 'b-' + day.id + '-' + i + '-' + String(act.title||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,40);
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  try { assignStableIds(); } catch(e) { console.error(e); }
  try { mergeCustomEvents(); } catch(e) { console.error(e); }
  try { render(); } catch(e) { console.error(e); }
  try { renderFlights(); } catch(e) { console.error(e); }
  try { renderCar(); } catch(e) { console.error(e); }
  try { renderNotes(); } catch(e) { console.error(e); }
  try { setupControls(); } catch(e) { console.error(e); }
  try { setupModal(); } catch(e) { console.error(e); }
  try { setupNotesToggle(); } catch(e) { console.error(e); }
  try { setupNotesModal(); } catch(e) { console.error(e); }
  try { setupPackModal(); } catch(e) { console.error(e); }
  try { setupSwipe(); } catch(e) { console.error(e); }
  try { startSharedSync(); } catch(e) { console.error(e); }
  try { console.log('Tenerife app v110 (vite)');
try {
  const packMig = 'tenerife-pack-migrated-v101';
  if (!localStorage.getItem(packMig)) {
    localStorage.setItem(PACK_KEY, JSON.stringify({}));
    localStorage.setItem(packMig, '1');
  }
} catch {}
registerServiceWorker(); } catch(e) { console.error(e); }
});






function registerServiceWorker() {
  // Cima-like behavior: no service worker caching (avoids stale PWA issues).
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', async () => {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.unregister()));
      // Also clear old caches
      if (window.caches && caches.keys) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
    } catch (error) {
      console.warn('No se pudo limpiar el service worker.', error);
    }
  });
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-panel-edit]');
  if (!btn) return;
  e.preventDefault(); e.stopPropagation();
  const id = btn.getAttribute('data-panel-edit');
  for (const day of WEEK) {
    const act = (day.activities||[]).find(a => eventStableId(day.id,a)===id);
    if (act && window.__openEditModal) { window.__openEditModal(day.id, act); return; }
  }
});


// Auto-update weather
fetchLiveWeather();
setInterval(fetchLiveWeather, 30 * 60 * 1000);
