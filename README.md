# Portfolio · Ezequiel Juarez

[![Astro](https://img.shields.io/badge/Astro-5-FF5D01?logo=astro&logoColor=white)](https://astro.build)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-animations-000000)](https://motion.dev)

Portfolio personal de **Ezequiel Juarez**, programador freelance de Chascomús, Buenos Aires. Diseño minimalista de una sola página, con animaciones suaves, ventana de trabajos y controles de ventana funcionales.

🌐 **Demo:** [tu-sitio.vercel.app](https://tu-sitio.vercel.app)

---

## ✨ Características

- **Diseño mobile first**, adaptado a tablet y escritorio.
- **Animaciones con Motion**: entrada en cascada, subrayados que se dibujan, hover y transiciones.
- **Ventana de trabajos** con fondo a pantalla completa, cierre con `Esc` o clic afuera, y bloqueo del scroll de la página.
- **Controles de ventana funcionales**: cerrar, minimizar y pantalla completa.
- **Enlaces de contacto protegidos**: WhatsApp y correo se codifican en Base64 para reducir el scraping de bots.
- **Accesible**: respeta `prefers-reduced-motion`, usa botones con `aria-label` y es navegable con teclado.
- **Tipado completo** con TypeScript.

## 🛠️ Tecnologías

| Herramienta | Uso |
| --- | --- |
| [Astro](https://astro.build) | Framework base y generación estática |
| [React](https://react.dev) | Componentes interactivos |
| [TypeScript](https://www.typescriptlang.org) | Tipado |
| [Tailwind CSS v4](https://tailwindcss.com) | Estilos |
| [Motion](https://motion.dev) | Animaciones |
| [Fontsource](https://fontsource.org) | Tipografías self-hosted (Arimo, Poppins) |

## 📁 Estructura

```
.
├── public/
│   └── img/              # Foto de perfil e imágenes de proyectos
├── src/
│   ├── components/
│   │   └── Portfolio.tsx # Componente principal
│   ├── config/
│   │   └── site.ts       # Todos los textos, enlaces y proyectos
│   ├── layouts/
│   │   └── Layout.astro  # HTML base
│   ├── pages/
│   │   └── index.astro   # Página única
│   └── styles/
│       └── global.css    # Tailwind, fuentes y colores
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## 🚀 Instalación

Requisitos: **Node.js 18.17+** (recomendado 20 o superior).

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Abrí [http://localhost:4321](http://localhost:4321) en el navegador.

## 📜 Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Previsualiza el build de producción |

## ✏️ Personalización

Casi todo el contenido se edita desde **`src/config/site.ts`**, sin tocar componentes:

```ts
export const site = {
  name: "Tu Nombre",
  intro: "Soy",
  highlight: "Programador,",
  // ...
  projects: [
    {
      title: "Proyecto 1",
      description: "Descripción breve del trabajo.",
      url: "https://tu-proyecto.com",
      image: "./img/proyecto-1.webp",
      color: "#a6d8f7", // color de respaldo si la imagen no carga
    },
  ],
} as const;
```

### Foto de perfil y proyectos

1. Copiá tu foto en `public/img/photo.webp`.
2. Copiá las imágenes de cada proyecto en `public/img/` y referencialas en `projects`.

### Enlaces de contacto codificados

WhatsApp y correo se guardan en Base64 en `site.ts` y se decodifican solo al hacer clic. Para generar el valor de tu enlace, podés usar la consola del navegador:

```js
btoa("https://wa.me/549XXXXXXXXXX")   // WhatsApp
btoa("mailto:tu@correo.com")          // Correo
```

Pegá el resultado en `whatsappCode` o `emailCode`.

### Colores y tipografías

Los colores del tema están en `src/styles/global.css`, dentro del bloque `@theme`:

```css
@theme {
  --color-paper: #ffffff;
  --color-ink: #000000;
  /* ... */
}
```

Las fuentes se importan desde `@fontsource` al principio del mismo archivo.

## 🌍 Deploy

El proyecto es estático, así que se puede publicar en cualquier hosting:

- **Vercel:** importá el repo en [vercel.com](https://vercel.com). Detecta Astro automáticamente.
- **Netlify:** build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** usá el [workflow oficial de Astro](https://docs.astro.build/en/guides/deploy/github/).

## 📄 Licencia

Este proyecto es de uso personal. Si querés usar la estructura como base, podés hacerlo citando la fuente. Las imágenes y los textos son propiedad de su autor.

## 📬 Contacto

- 📸 Instagram: [@ezejuarez_g](https://www.instagram.com/ezejuarez_g/)
- 💻 GitHub: [@tu-usuario](https://github.com/ezejuarez_g)
- ✉️ Correo: ezequielgomez.juarez@gmail.com

---

⭐ Si te gustó el diseño, dejá una estrella en el repo.