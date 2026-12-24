# Carpintería Los Artesanos

Web corporativa para **Carpintería Los Artesanos**, un taller de carpintería artesanal ficticio. Es fácil de navegar y muy rápida, porque casi todas sus páginas se generan de antemano en el servidor. Es el proyecto de la Fase 6 del bootcamp de The Corner Studios, hecho con Next.js.

**Web desplegada:** https://los-artesanos-chi.vercel.app

## Qué puede hacer el visitante

- **Inicio:** una primera visión del negocio: el Hero con la foto del taller, los tres servicios (muebles a medida, restauración y carpintería estructural) y algunos proyectos recientes con imágenes.
- **Sobre nosotros:** la historia del taller y el proceso artesanal con el que trabajan, paso a paso.
- **Proyectos:** una galería con los trabajos realizados, cada uno con su foto y los materiales usados.
- **Detalle de proyecto:** al pulsar un proyecto, su página con la foto en alta resolución, la descripción completa y los materiales.
- **Contacto:** un formulario con nombre, email y mensaje, para preguntar dudas o pedir un presupuesto. Valida los datos y avisa si algo está mal o si el mensaje se ha enviado.

## Requisitos del enunciado

| Requisito | Dónde está |
| --- | --- |
| App Router y TypeScript | Todo el proyecto (`app/`) |
| Shadcn UI | `components/ui/`: Button, Card, Input, Textarea, Label y Skeleton |
| Paleta y tipografías propias | `app/globals.css` (tonos madera y gris acero) y `next/font` en `app/layout.tsx` (Geist y Playfair Display) |
| Layout raíz con navegación y pie | `app/layout.tsx`, `components/navbar.tsx` y `components/footer.tsx` |
| Rutas dinámicas | `app/proyectos/[slug]/page.tsx`, con `generateStaticParams` |
| Metadatos dinámicos para SEO | `generateMetadata` en el detalle y plantilla de título en el layout |
| ISR en la galería | `export const revalidate = 60` en `app/proyectos/page.tsx` |
| Componente Image con `priority` y `placeholder="blur"` | Todas las fotos; `priority` en el Hero |
| Datos locales con función asíncrona | `data/projects.ts` (`getProjects` y `getProjectBySlug`) |
| Server Action con validación | `app/contacto/actions.ts` y `components/contact-form.tsx` |
| Suspense y esqueletos de carga | Proyectos recientes de la portada (`components/recent-projects-skeleton.tsx`) |
| Página de error personalizada | `app/error.tsx` |
| Middleware | `proxy.ts`, con cabeceras de seguridad |
| Lighthouse por encima de 90 | Ver la sección Auditoría Lighthouse |

## Tecnologías

| Tecnología | Para qué |
| --- | --- |
| **Next.js 16** (App Router) | El framework: rutas por carpetas, Server Components, ISR y Server Actions |
| **React 19** | La librería de componentes sobre la que funciona Next.js |
| **TypeScript** | Tipos para detectar errores antes de ejecutar el código |
| **Tailwind CSS 4** | Los estilos, con clases directamente en los componentes |
| **Shadcn UI** (con Base UI) | Componentes accesibles ya diseñados: botones, tarjetas, formulario y esqueletos |
| **Lucide** | Los iconos de los servicios |
| **`next/image`, `next/link` y `next/font`** | Imágenes optimizadas, navegación sin recargar y fuentes sin saltos de diseño |
| **Metadata API** | Títulos y descripciones para Google, también dinámicos en cada proyecto |
| **Vercel** | El despliegue |

## Estructura

```
app/
├── layout.tsx              → layout raíz: fuentes, Navbar y Footer
├── globals.css             → paleta de colores y Tailwind
├── error.tsx               → página de error
├── page.tsx                → Inicio
├── sobre-nosotros/         → Sobre nosotros
├── contacto/               → Contacto y su Server Action (actions.ts)
└── proyectos/              → galería (ISR) y detalle ([slug])
components/                 → Navbar, Footer, proyectos recientes, esqueleto, formulario
components/ui/              → componentes de Shadcn
data/projects.ts            → datos de los proyectos
public/images/              → fotos del taller y de los proyectos
proxy.ts                    → Proxy (Middleware) con cabeceras de seguridad
```

## Cómo arrancarlo en local

Necesita Node.js 18.18 o superior.

```bash
git clone https://github.com/isma-PROG8/los-artesanos.git
cd los-artesanos
npm install
npm run dev
```

Y abrir `http://localhost:3000`.

Para probar la versión de producción (la misma que se despliega):

```bash
npm run build
npm start
```

El proyecto no necesita base de datos ni variables de entorno: los datos de los proyectos están en `data/projects.ts`.

## Decisiones técnicas

- **Cache Components desactivado:** Next.js 16 lo activa por defecto, pero impide usar el ISR clásico (`export const revalidate`) que pide el enunciado. Se quitó de `next.config.ts`.
- **`proxy.ts` en lugar de `middleware.ts`:** en Next.js 16 el Middleware pasó a llamarse Proxy. Hace lo mismo, sin el aviso de obsoleto del nombre antiguo.
- **URLs en español, código en inglés:** las rutas las ve el cliente y salen en Google; los nombres de componentes, funciones y variables siguen en inglés.
- **Imágenes locales importadas:** las fotos (de Unsplash, gratuitas) están en `public/images` y se importan, así Next.js conoce su tamaño y genera el `placeholder="blur"` automáticamente.
- **Datos con funciones asíncronas:** `getProjects()` y `getProjectBySlug()` son `async`, para poder cambiar el archivo local por una base de datos sin tocar las páginas.

## Auditoría Lighthouse

Auditoría hecha el 24 de diciembre de 2026 sobre la versión de producción (`npm run build` + `npm start`), en modo **móvil** y en una ventana de incógnito. Todas las páginas superan el 90 en las cuatro áreas, como pide el enunciado.

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
| --- | --- | --- | --- | --- |
| Inicio (`/`) | 92 | 96 | 100 | 100 |
| Sobre nosotros (`/sobre-nosotros`) | 95 | 96 | 100 | 100 |
| Proyectos (`/proyectos`) | 94 | 96 | 100 | 100 |
| Detalle (`/proyectos/mesa-roble-macizo`) | 96 | 96 | 100 | 100 |
| Contacto (`/contacto`) | 96 | 96 | 100 | 100 |

![Lighthouse Inicio](docs/lighthouse/lighthouse-home.png)
![Lighthouse Sobre nosotros](docs/lighthouse/lighthouse-about.png)
![Lighthouse Proyectos](docs/lighthouse/lighthouse-projects.png)
![Lighthouse Detalle de proyecto](docs/lighthouse/lighthouse-project-detail.png)
![Lighthouse Contacto](docs/lighthouse/lighthouse-contact.png)

## Flujo de trabajo con Git

`main` (estable) ← `dev` ← una rama por cada parte del enunciado: `part-1-architecture`, `part-2-routing`, `part-3-server-actions`, `content-home-about`, `part-4-ux` y `part-5-optimization`. Cada rama se fusiona en `dev` al terminar su parte, y ninguna se borra, para que quede el historial de cada una.

## Autor

Ismael García · [isma-PROG8](https://github.com/isma-PROG8)