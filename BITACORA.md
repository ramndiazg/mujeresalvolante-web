# Mujeres al Volante RD — Bitácora de desarrollo

> Registro paso a paso de todo lo que se construye.
> Cada sesión de trabajo añade una entrada aquí Y actualiza ARQUITECTURA.md si algo cambia.
> Última actualización: Sesión 2

---

## Cómo usar este documento

Al iniciar cada sesión nueva, compartir ambos archivos (`ARQUITECTURA.md` + `BITACORA.md`) en el chat para que Claude tenga contexto completo. Al terminar la sesión, pedir a Claude que genere las actualizaciones de ambos documentos con lo que se hizo.

---

## Sesión 1 — Planificación y diseño (sin código)

**Fecha:** 28 junio 2026
**Objetivo:** Definir toda la arquitectura antes de escribir código
**Estado:** ✅ Completada

### Lo que se definió

- Stack completo decidido
- 8 módulos del sistema definidos
- 12 entidades de base de datos diseñadas
- Reglas de negocio documentadas
- Wireframes y diagramas creados

---

## Sesión 2 — Inicialización, modelos y autenticación

**Fecha:** 28 junio 2026
**Objetivo:** Base del proyecto con conexión a MongoDB y autenticación funcional
**Estado:** ✅ Completada

### Lo que se hizo

**Proyecto inicializado:**

- Next.js 16 con TypeScript, Tailwind CSS, App Router, Turbopack
- Carpetas creadas: `lib/`, `lib/models/`, `lib/db/`, `components/`, `components/ui/`, `components/layout/`, `types/`, `scripts/`

**Dependencias instaladas:**

```bash
npm install mongoose next-auth@beta bcryptjs resend pdfkit
npm install --save-dev @types/bcryptjs @types/pdfkit
```

**Archivos creados:**

| Archivo                               | Propósito                                             |
| ------------------------------------- | ----------------------------------------------------- |
| `.env.local`                          | Variables de entorno (MONGODB_URI, AUTH_SECRET, etc.) |
| `lib/db/mongoose.ts`                  | Conexión singleton a MongoDB Atlas                    |
| `lib/models/Usuario.ts`               | Modelo de usuarios con roles                          |
| `lib/models/Inscripcion.ts`           | Modelo de inscripciones y estado de pago              |
| `lib/models/Sesion.ts`                | Catálogo de las 3 sesiones del programa               |
| `lib/models/Contenido.ts`             | Contenido de cada sesión (texto/video/pdf)            |
| `lib/models/ProgresoSesion.ts`        | Progreso de alumna por sesión                         |
| `lib/models/Pregunta.ts`              | Banco de preguntas para exámenes                      |
| `lib/models/IntentoExamen.ts`         | Registro de intentos de examen                        |
| `lib/models/Certificado.ts`           | Títulos digitales generados                           |
| `lib/models/Transaccion.ts`           | Transacciones contables                               |
| `lib/models/ConfiguracionSistema.ts`  | Flags del sistema (examen virtual, etc.)              |
| `lib/models/Noticia.ts`               | Noticias con imagen/video, likes y slug               |
| `lib/models/Comentario.ts`            | Comentarios de usuarios en noticias                   |
| `lib/models/index.ts`                 | Exportación central de todos los modelos              |
| `auth.config.ts`                      | Configuración de NextAuth con callbacks JWT/session   |
| `auth.ts`                             | NextAuth con provider Credentials y bcrypt            |
| `middleware.ts`                       | Protección de rutas por rol                           |
| `app/api/auth/[...nextauth]/route.ts` | Handler de NextAuth                                   |
| `app/api/registro/route.ts`           | API de registro de nuevas usuarias                    |
| `types/next-auth.d.ts`                | Extensión de tipos (id y rol en session/JWT)          |
| `scripts/seed-fundadora.ts`           | Script para crear usuario fundadora inicial           |

**Verificaciones exitosas:**

- ✅ Conexión a MongoDB Atlas confirmada vía `/api/test-db`
- ✅ Fundadora creada en base de datos vía `npm run seed:fundadora`
- ✅ Ruta de prueba eliminada (`app/api/test-db/`)

**Script en package.json:**

```json
"seed:fundadora": "node --env-file=.env.local --experimental-strip-types scripts/seed-fundadora.ts"
```

**Credenciales fundadora (cambiar en primer login):**

- Email: `maria@mujeresalvolanterd.com`
- Password: `MavRD2024!`

### Decisiones tomadas en esta sesión

- Se agregó módulo de Noticias al alcance (Noticia + Comentario)
- Noticias: publicadas por admin/fundadora, comentarios y likes para usuarios logueados
- Compartir en redes: via Open Graph meta tags — sin backend extra
- No se agrega `"type": "module"` al package.json — rompe Next.js

---

## Sesión 3 — Páginas de login y registro ⬜ PENDIENTE

**Objetivo:** UI de autenticación funcional con redirección por rol

### Pasos a ejecutar

- [ ] Crear layout para rutas de auth (`app/(auth)/layout.tsx`)
- [ ] Página de login (`app/(auth)/login/page.tsx`)
  - Formulario: email + password
  - Acción server con `signIn` de NextAuth
  - Manejo de errores (credenciales incorrectas)
  - Link a registro
- [ ] Página de registro (`app/(auth)/registro/page.tsx`)
  - Formulario: nombre, email, password, teléfono (opcional), cédula (opcional)
  - Llamada a `/api/registro`
  - Redirect a login tras éxito
  - Link a login
- [ ] Redirección por rol tras login:
  - `alumna` → `/dashboard`
  - `admin` → `/admin`
  - `fundadora` → `/contabilidad`
- [ ] Probar flujo completo: registro → login → redirección

---

## Sesión 4 — Landing pública y Sobre nosotros ⬜ PENDIENTE

**Objetivo:** Páginas públicas con SEO y contenido real de la fundación

### Pasos a ejecutar

- [ ] Layout público con navbar y footer (`app/(public)/layout.tsx`)
- [ ] Landing principal (`app/(public)/page.tsx`)
- [ ] Sobre nosotros (`app/(public)/sobre-nosotros/page.tsx`)
- [ ] Metadata y Open Graph para SEO
- [ ] Verificar responsive en móvil

---

## Sesión 5 — Portal alumna y aula virtual ⬜ PENDIENTE

**Objetivo:** El corazón del sistema

### Pasos a ejecutar

- [ ] Dashboard de alumna
- [ ] Lógica de desbloqueo de sesiones
- [ ] Vista de sesión con contenido
- [ ] Guardado de progreso automático
- [ ] Vista de examen (agenda presencial)
- [ ] API de progreso

---

## Sesión 6 — Panel de administración ⬜ PENDIENTE

- [ ] Lista de alumnas con estados
- [ ] Confirmar pago en efectivo
- [ ] Registrar resultado de examen presencial
- [ ] Buscador de alumnas

---

## Sesión 7 — Módulo de contabilidad ⬜ PENDIENTE

- [ ] Middleware de rol fundadora
- [ ] Dashboard con métricas del mes
- [ ] CRUD de transacciones
- [ ] Generación de reportes PDF

---

## Sesión 8 — Módulo de noticias ⬜ PENDIENTE

- [ ] Página pública de noticias con lista y detalle
- [ ] Open Graph por noticia (compartir en redes)
- [ ] Likes y comentarios para usuarios logueados
- [ ] Panel admin para crear/editar noticias
- [ ] Upload de imágenes a Cloudflare R2

---

## Sesión 9 — Deploy y producción ⬜ PENDIENTE

- [ ] Configurar proyecto en Vercel
- [ ] Variables de entorno en Vercel
- [ ] Conectar dominio propio
- [ ] MongoDB Atlas: agregar IP 0.0.0.0/0 para Vercel
- [ ] Prueba de flujo completo en producción
- [ ] Emails transaccionales con Resend

---

## Registro de decisiones técnicas

| Decisión                                  | Razón                                          | Sesión |
| ----------------------------------------- | ---------------------------------------------- | ------ |
| Pagos en efectivo, sin pasarela           | Política de negocio                            | 1      |
| Exámenes presenciales                     | Regla actual de la institución                 | 1      |
| `puede_tomar_examen_virtual` en Config    | Permite cambiar sin tocar código               | 1      |
| Next.js sobre React+Vite                  | SSR para SEO en landing pública                | 1      |
| MongoDB sobre SQL                         | Progreso y contenido variable como documentos  | 1      |
| Contabilidad en pesos dominicanos (RD$)   | Operación local en RD                          | 1      |
| Un solo repo (monolito Next.js)           | Nivel junior-mid, más fácil de mantener        | 1      |
| Módulo de Noticias agregado               | Valor institucional y engagement de comunidad  | 2      |
| Compartir noticias via Open Graph         | Sin backend extra, funciona en todas las redes | 2      |
| No agregar "type":"module" a package.json | Rompe la compatibilidad con Next.js            | 2      |

========================================
mongo atlas credenciales:
Username: testdevelopment9999_db_user
password: s4vBdQ0rcmeJPlsq
mongodb+srv://testdevelopment9999_db_user:s4vBdQ0rcmeJPlsq@mujeresalvolante.rd4sofa.mongodb.net/?appName=mujeresalvolante
========================================
google credenciales:
username: testdevelopment9999@gmail.com
password: S@msung01 o S@msung57
========================================
