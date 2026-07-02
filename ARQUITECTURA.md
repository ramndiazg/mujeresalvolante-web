# Mujeres al Volante RD — Arquitectura del proyecto

> Documento vivo. Actualizar al inicio y al final de cada sesión de desarrollo.
> Última actualización: Sesión 2 — Inicialización, modelos y autenticación

---

## Contexto del proyecto

**Organización:** Mujeres al Volante RD
**Tipo:** Fundación sin fines de lucro
**Fundada:** 25 de noviembre de 2017
**Fundadora:** María Díaz (Contable, Administradora, Master en Tráfico, Transporte y Seguridad Vial)
**Misión:** Enseñar a conducir y ayudar a mujeres dominicanas a obtener su licencia de conducir
**Alcance nacional:** Santo Domingo, Santiago, Higüey, La Romana, Mao, Monte Plata, Puerto Plata, Navarrete, Yamasá, Sabana Perdida, Villa Faro y más (vía alianza con la CNTU)
**Web actual (referencia):** https://mujeresalvolanterd.weebly.com/

---

## Stack tecnológico

| Capa                   | Tecnología           | Versión             | Justificación                                                                 |
| ---------------------- | -------------------- | ------------------- | ----------------------------------------------------------------------------- |
| Frontend + Backend     | Next.js              | 16 (App Router)     | SSR para SEO en landing pública, API Routes para backend, un solo repositorio |
| Estilos                | Tailwind CSS         | Incluido en Next 16 | Utility-first, rápido de implementar                                          |
| Autenticación          | NextAuth.js          | beta (v5)           | Nativo en Next.js, JWT con roles, protección de rutas                         |
| Base de datos          | MongoDB Atlas        | M0 Free (512MB)     | Documentos flexibles para progreso y contenido variable                       |
| ODM                    | Mongoose             | Latest              | Schemas con validación sobre MongoDB                                          |
| Videos                 | YouTube (no listado) | —                   | Gratis, embebible                                                             |
| Archivos/PDFs          | Cloudflare R2        | —                   | 10GB gratis/mes                                                               |
| Deploy                 | Vercel Hobby         | —                   | Deploy automático desde GitHub, CDN global                                    |
| Emails                 | Resend               | —                   | 3,000 emails/mes gratis                                                       |
| Títulos y reportes PDF | PDFKit               | —                   | Control total del diseño                                                      |
| Control de versiones   | GitHub               | —                   | Repositorio del proyecto                                                      |

**Costo total en producción:** Solo el dominio (~$12/año)

### Decisiones descartadas

- **Vite:** Incompatible con Next.js
- **Stripe/PayPal:** Pagos en efectivo por política del negocio
- **Express separado:** API Routes de Next.js son suficientes para empezar

---

## Estructura de archivos actual

```
mujeresalvolante-web/
├── .env.local                          ✅ Configurado
├── auth.config.ts                      ✅ Callbacks JWT/session/authorized por rol
├── auth.ts                             ✅ Provider Credentials con bcrypt
├── middleware.ts                       ✅ Protección de rutas por rol
├── package.json                        ✅ Script seed:fundadora agregado
├── lib/
│   ├── db/
│   │   └── mongoose.ts                 ✅ Singleton de conexión
│   └── models/
│       ├── index.ts                    ✅ Exportaciones centralizadas
│       ├── Usuario.ts                  ✅
│       ├── Inscripcion.ts              ✅
│       ├── Sesion.ts                   ✅
│       ├── Contenido.ts                ✅
│       ├── ProgresoSesion.ts           ✅ Índice compuesto alumna+sesión
│       ├── Pregunta.ts                 ✅
│       ├── IntentoExamen.ts            ✅
│       ├── Certificado.ts              ✅
│       ├── Transaccion.ts              ✅
│       ├── ConfiguracionSistema.ts     ✅
│       ├── Noticia.ts                  ✅ likes[], slug, tipo_media
│       └── Comentario.ts              ✅ moderación con campo activo
├── types/
│   └── next-auth.d.ts                  ✅ Extensión de tipos (id, rol)
├── scripts/
│   └── seed-fundadora.ts               ✅ Ejecutado — fundadora en DB
└── app/
    └── api/
        ├── auth/[...nextauth]/
        │   └── route.ts                ✅
        └── registro/
            └── route.ts                ✅
```

---

## Módulos del sistema

### 1. Landing pública ⬜ Pendiente

- Hero con misión y cifra 50,000+ mujeres capacitadas
- Sobre nosotros (ver sección detallada abajo)
- Programa / cómo funciona
- Inscríbete ya
- Contacto

### 2. Sobre nosotros ⬜ Pendiente

**Secciones en orden:**

1. Hero — "Aprendiendo a conducir, porque queremos avanzar" + métricas (50,000+, desde 2017, nacional)
2. Nuestra historia — línea de tiempo (oct 2017 → expansión CNTU → hoy)
3. Misión, visión y valores — 3 tarjetas
4. **María Díaz — sección destacada** — cita: "Conducir es una experiencia que trae cambios en tu vida..."
5. Presencia nacional — 12+ provincias
6. Nuestro impacto — métricas animadas
7. Testimonios de alumnas
8. CTA final

**Tono:** Mixto — historia humana con peso institucional

### 3. Autenticación ✅ Backend listo

- Registro con email + contraseña → rol `alumna` por defecto
- Login con redirección por rol:
  - `alumna` → `/dashboard`
  - `admin` → `/admin`
  - `fundadora` → `/contabilidad`
- Rutas protegidas por middleware

### 4. Portal de la alumna ⬜ Pendiente

- Dashboard con progreso general
- Estado de pago
- Acceso al aula virtual (si pagó)
- Historial de sesiones
- Descarga del título

### 5. Aula virtual ⭐ MÓDULO CRÍTICO ⬜ Pendiente

**Niveles de acceso:**
| Nivel | Condición | Acceso |
|---|---|---|
| Cuenta gratuita | Solo registro | Videos institucionales, historia, perfil |
| Inscrita sin pago | Inscrita, `pagado: false` | Todo lo anterior + vista previa del aula |
| Alumna activa | Inscrita + `pagado: true` | Aula completa |

**Reglas críticas:**

- Sesiones desbloqueadas en orden estricto (1→2→3)
- Exámenes PRESENCIALES en la institución (`puede_tomar_examen_virtual: false`)
- Admin registra resultado — alumna no puede auto-aprobarse
- Progreso guardado automáticamente
- Al aprobar 3 exámenes → título PDF generado

### 6. Panel de administración ⬜ Pendiente

- Gestión de alumnas
- Confirmar pago en efectivo → `pagado: true`
- Registrar resultado de examen presencial

### 7. Contabilidad ⭐ MÓDULO VITAL ⬜ Pendiente

**Acceso:** Solo rol `fundadora` — verificado en middleware

**4 categorías de transacción:**

- `inscripcion` — Ingreso por alumna
- `entrenamiento_institucional` — Ingreso por grupos CNTU
- `operativo` — Egreso gastos de local/materiales
- `nomina` — Egreso pago empleadas/instructoras

**Reportes PDF:** mensual, anual, por categoría

### 8. Noticias ⬜ Pendiente

- Admin y fundadora publican (texto + imagen o video)
- Usuarios logueados comentan y dan like
- Compartir en redes vía Open Graph meta tags (sin backend extra)

---

## Entidades de la base de datos

### `Usuario`

```js
{ nombre, cedula, telefono, email (único), password (bcrypt),
  rol: 'alumna'|'admin'|'fundadora', foto, estado: 'activo'|'suspendido'|'inactivo', creado_en }
```

### `Inscripcion`

```js
{ alumna_id, fecha_inscripcion, pagado: Boolean, monto, fecha_pago,
  registrado_por, comprobante, estado: 'pendiente_pago'|'activa'|'completada'|'suspendida' }
```

### `Sesion`

```js
{
  numero: (1 | 2 | 3(único), titulo, descripcion, activa);
}
```

### `Contenido`

```js
{ sesion_id, tipo: 'texto'|'video'|'pdf', titulo, url, orden, duracion_minutos }
```

### `ProgresoSesion`

```js
{ alumna_id, sesion_id, desbloqueada, porcentaje_completado (0-100),
  contenidos_vistos[], fecha_inicio, fecha_completada, examen_aprobado, fecha_examen }
// Índice único compuesto: alumna_id + sesion_id
```

### `Pregunta`

```js
{ sesion_id, enunciado, opciones: [String] (4 exactas), respuesta_correcta (0-3), activa }
```

### `IntentoExamen`

```js
{ alumna_id, sesion_id, respuestas[], puntaje (0-100), aprobado,
  fecha, registrado_por, modalidad: 'presencial'|'virtual' }
```

### `Certificado`

```js
{
  (alumna_id(único), codigo_unico(único), fecha_emision, url_pdf);
}
```

### `Transaccion`

```js
{ tipo: 'ingreso'|'egreso',
  categoria: 'inscripcion'|'entrenamiento_institucional'|'operativo'|'nomina',
  monto, fecha, descripcion, referencia, registrado_por }
```

### `ConfiguracionSistema`

### `Noticia`

```js
{
  _id: ObjectId,
  titulo: String,
  contenido: String,
  imagen_url: String,
  video_url: String,
  tipo_media: "imagen" | "video" | "ninguno",
  publicado: Boolean,
  publicado_por: ObjectId,
  creado_en: Date,
  likes: [ObjectId],
  total_likes: Number,
  slug: String
}
```

### `Comentario`

```js
{
  _id: ObjectId,
  noticia_id: ObjectId,
  autor_id: ObjectId,
  texto: String,          // max 500 caracteres
  creado_en: Date,
  activo: Boolean         // moderación sin borrar
}
```

```js
{ puede_tomar_examen_virtual: false,  // cambiar sin tocar código
  puntaje_minimo_aprobacion: 70,
  intentos_maximos_examen: 3,
  monto_inscripcion: 0 }
```

### `Noticia`

```js
{ titulo, contenido, imagen_url, video_url, tipo_media: 'imagen'|'video'|'ninguno',
  publicado, publicado_por, creado_en, likes[], total_likes, slug (único) }
```

### `Comentario`

```js
{ noticia_id, autor_id, texto (max 500), creado_en, activo }
// Índice: noticia_id + creado_en desc
```

---

## Estructura de rutas (Next.js App Router)

```
app/
├── (public)/
│   ├── page.tsx                        ⬜ Landing principal
│   ├── sobre-nosotros/page.tsx         ⬜ Historia + María Díaz
│   ├── programa/page.tsx               ⬜ Cómo funciona
│   ├── noticias/
│   │   ├── page.tsx                    ⬜ Listado de noticias
│   │   └── [slug]/page.tsx             ⬜ Detalle + Open Graph
│   └── inscribete/page.tsx             ⬜ Formulario de registro
├── (auth)/
│   ├── login/page.tsx                  ⬜ Pendiente
│   └── registro/page.tsx              ⬜ Pendiente
├── (alumna)/
│   ├── dashboard/page.tsx              ⬜ Pendiente
│   ├── aula/
│   │   ├── page.tsx                    ⬜ Vista general del aula
│   │   └── sesion/[numero]/page.tsx    ⬜ Contenido de sesión
│   └── titulo/page.tsx                 ⬜ Descarga del título
├── (admin)/
│   ├── admin/dashboard/page.tsx        ⬜ Pendiente
│   ├── admin/alumnas/page.tsx          ⬜ Pendiente
│   └── admin/pagos/page.tsx            ⬜ Pendiente
├── (fundadora)/
│   └── contabilidad/
│       ├── page.tsx                    ⬜ Dashboard contabilidad
│       └── reportes/page.tsx           ⬜ Generación PDFs
└── api/
    ├── auth/[...nextauth]/route.ts     ✅
    ├── registro/route.ts               ✅
    ├── inscripcion/route.ts            ⬜
    ├── pago/confirmar/route.ts         ⬜
    ├── aula/progreso/route.ts          ⬜
    ├── examen/resultado/route.ts       ⬜
    ├── certificado/generar/route.ts    ⬜
    ├── noticias/route.ts               ⬜
    ├── noticias/[id]/likes/route.ts    ⬜
    ├── noticias/[id]/comentarios/route.ts ⬜
    └── contabilidad/
        ├── transacciones/route.ts      ⬜
        └── reporte/route.ts            ⬜
```

---

## Reglas de negocio críticas

1. **Pago único en efectivo** — admin confirma manualmente (`Inscripcion.pagado = true`)
2. **Pago desbloquea el aula** — sin pago no hay acceso al contenido
3. **Sesiones en orden estricto** — `ProgresoSesion.examen_aprobado` de N habilita N+1
4. **Examen presencial obligatorio** — `ConfiguracionSistema.puede_tomar_examen_virtual = false`
5. **Admin registra resultado de examen** — alumna no puede auto-aprobarse
6. **Contabilidad solo fundadora** — verificado en middleware, no solo en UI
7. **Prácticas de manejo con chofer** — externas, no pasan por la app

---

## Estado actual del proyecto

| Módulo                           | Estado        |
| -------------------------------- | ------------- |
| Diseño y arquitectura            | ✅ Completo   |
| Inicialización del proyecto      | ✅ Completo   |
| Conexión MongoDB Atlas           | ✅ Verificada |
| Modelos Mongoose (12 entidades)  | ✅ Completo   |
| Autenticación NextAuth (backend) | ✅ Completo   |
| Seed fundadora en DB             | ✅ Ejecutado  |
| Páginas login y registro (UI)    | ⬜ Sesión 3   |
| Landing pública                  | ⬜ Sesión 4   |
| Sobre nosotros                   | ⬜ Sesión 4   |
| Portal alumna                    | ⬜ Sesión 5   |
| Aula virtual                     | ⬜ Sesión 5   |
| Panel admin                      | ⬜ Sesión 6   |
| Contabilidad                     | ⬜ Sesión 7   |
| Noticias                         | ⬜ Sesión 8   |
| Deploy en Vercel                 | ⬜ Sesión 9   |

---

## Credenciales de desarrollo (NUNCA subir al repo)

| Servicio        | Dato                                      | Notas                                           |
| --------------- | ----------------------------------------- | ----------------------------------------------- |
| MongoDB Atlas   | URI en .env.local                         | Cluster: mujeresalvolante, DB: mujeresalvolante |
| Fundadora (dev) | maria@mujeresalvolanterd.com / MavRD2024! | Cambiar en producción                           |
