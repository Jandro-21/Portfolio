# Portfolio de Alejandro Durillo Vargas

Portfolio personal desarrollado con React + Vite + Tailwind CSS, desplegado en Vercel.

## 🚀 Stack Tecnológico

- **Frontend**: React 18, Vite 6, Tailwind CSS 3
- **Animaciones**: Motion (Framer Motion)
- **Iconos**: React Icons
- **Linting**: ESLint + Prettier
- **CI/CD**: GitHub Actions
- **Despliegue**: Vercel

## 📦 Estructura del Proyecto

```
src/
├── components/
│   ├── Hero.jsx          # Sección principal con nombre y CTAs
│   ├── Projects.jsx      # Grid de proyectos
│   ├── Experience.jsx    # Skills técnicas (renombrado de Experience)
│   ├── Contact.jsx       # Formulario de contacto
│   ├── Footer.jsx        # Pie de página
│   ├── Navbar.jsx        # Navegación responsive
│   ├── DotField.jsx      # Canvas interactivo de fondo
│   ├── ClickSpark.jsx    # Efecto de click
│   ├── GradientText.jsx  # Texto con gradiente animado
│   ├── BorderGlow.jsx    # Tarjetas con borde brillante
│   └── GooeyNav.jsx      # Navegación gooey para contacto
├── data/
│   ├── projects.js       # Datos de proyectos
│   └── skills.js         # Habilidades técnicas
├── App.jsx               # Componente raíz
├── main.jsx              # Punto de entrada
└── index.css             # Estilos globales
```

## 🛠️ Cómo Ejecutar Localmente

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint

# Formateo
npm run format
```

## 🌐 Despliegue

El proyecto está configurado para desplegarse automáticamente en **Vercel** desde la rama `main`.

- **URL de producción**: https://jandro-portfolio.vercel.app/
- **Configuración**: `vercel.json` maneja rewrites para SPA y headers de seguridad

## ♿ Accesibilidad

- Semántica HTML correcta (h1, h2, h3)
- Navegación por teclado completa
- Foco visible en todos los elementos interactivos
- Áreas táctiles mínimas de 44px
- Respeta `prefers-reduced-motion`
- ARIA labels y roles apropiados
- Contraste de colores WCAG AA

## 🔍 SEO

- Meta tags completos (title, description, Open Graph, Twitter Card)
- Canonical URL
- Sitemap.xml y robots.txt
- Favicon personalizado
- Theme-color

## 📱 Proyectos Incluidos

1. **OwnlyClothing** - E-commerce React/Node.js (2024)
2. **SazeDB** - Librería TypeScript para BD (2024)
3. **Strackthat** - App móvil React Native/Expo - *En curso* (2024)
4. **NovaOrganizer** - App productividad React Native - *En curso* (2024)
5. **MovRecomendator** - Recomendador películas Angular (2023)

## ⚡ Rendimiento

- Bundle JS: ~320 kB (108 kB gzip)
- Lazy-loading de efectos pesados
- Respeta `prefers-reduced-motion` para reducir animaciones
- Headers de cache optimizados en Vercel

## 📝 Licencia

MIT License - Libre para uso personal y educativo.