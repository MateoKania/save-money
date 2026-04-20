# Save Money

Aplicación web para gestión de finanzas personales con autenticación de usuario y sincronización en Supabase.

## Qué hace

Save Money permite:

- Registrar gastos variables.
- Registrar ingresos.
- Registrar suscripciones mensuales (gastos fijos).
- Ver resumen mensual de ingresos, gastos y balance.
- Iniciar sesión con email/contraseña o Google.
- Sincronizar datos por usuario autenticado.

## Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Supabase** (Auth + REST API)

## Requisitos

- Node.js 20+
- npm 10+
- Proyecto Supabase con tablas y Auth configurados

## Instalación

1. Clonar repositorio.
2. Instalar dependencias:

```bash
npm install
```

3. Crear `.env.local` en la raíz con:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
```

4. Levantar en desarrollo:

```bash
npm run dev
```

5. Abrir en navegador:

`http://localhost:3000`

## Scripts

- `npm run dev` → servidor de desarrollo
- `npm run build` → build de producción
- `npm run start` → servidor de producción
- `npm run lint` → análisis estático con ESLint
- `npm run format` → formateo con Prettier
- `npm run format:check` → validación de formato

## Estructura del proyecto

```txt
src/
  app/
    page.tsx
    layout.tsx
    globals.css
    login/page.tsx
    registro/page.tsx
    auth/callback/page.tsx
    navbar/
    dashboard/
  lib/
    supabase-auth.ts
    supabase-data.ts
```

## Modelo funcional

### Autenticación

- Login por email/contraseña contra Supabase Auth.
- Login con Google OAuth y callback en `/auth/callback`.
- Persistencia de tokens en `localStorage`.

### Datos del dashboard

La app trabaja con 3 conjuntos de datos:

- `expenses`
- `incomes`
- `monthly_subscriptions`

En modo autenticado:

- Hidrata datos al cargar.
- Crea y elimina registros en Supabase.
- Mantiene UI reactiva con actualización inmediata.

## Variables de entorno

Variables obligatorias:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Si faltan, las capas de auth/datos lanzan error de configuración.

## Estado actual

- Flujo de autenticación implementado.
- Dashboard funcional para ingresos/gastos/suscripciones.
- Sincronización remota con Supabase activa.

## Mejoras futuras sugeridas

- Tests unitarios de lógica financiera y utilidades de fecha.
- Rollback de operaciones optimistas cuando falle la sync.
- Documentar SQL/RLS de Supabase en detalle.
- Exportación de reportes (CSV/PDF) desde UI.

## Documentación adicional

En `docs/` tienes documentación ampliada del proyecto.
