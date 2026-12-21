# AGENTS.md

## Reglas del proyecto

- **Calendario (web/app.js):** El rango horario visible por día se ajusta dinámicamente a las actividades del día. Si hay más de 2 horas vacías por arriba de la primera actividad, se recortan (dejando máximo 2 horas de margen). Si hay más de 2 horas vacías por debajo de la última actividad, se recortan (dejando máximo 2 horas de margen). Límite absoluto: 08:00–24:00. Al añadir/mover eventos, el rango se recalcula automáticamente con esta misma regla.
