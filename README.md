# Calendario semanal (Tenerife)

PWA estática con calendario dinámico de una semana.

## Estructura

- `web/` — app lista para desplegar en producción (sitio estático)

## Producción (rápido)

### Opción A: Vercel
1. Importa el repo/proyecto en Vercel.
2. Configura **Root Directory** como `web`.
3. Framework preset: **Other** (sin build command).
4. Deploy.

### Opción B: cualquier hosting estático
Sirve la carpeta `web/` como raíz pública.

## Desarrollo local

```bash
cd web
npx serve .
```

o

```bash
cd web
python -m http.server 8000
```

## Editar el plan

Los días y actividades están en `web/app.js` (arreglo `WEEK`).
