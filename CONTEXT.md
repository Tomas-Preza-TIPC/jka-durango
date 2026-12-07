# CONTEXT.md — Bitácora Viva del Proyecto

## Estado Actual
- **Fase:** Fase 1 completada — Estructura, MVP funcional y verificación inicial
- **Proyecto:** Karate-Do Tradicional Shotokan Durango (Sitio estático para GitHub Pages)
- **Última actualización:** 2026-12-05

---

## Arquitectura Aprobada
```text
/
├── index.html                  # Página principal (raíz para GitHub Pages)
├── AGENT.md                    # Reglas estrictas de arquitectura, diseño y mantenimiento
├── CONTEXT.md                  # Bitácora viva del proyecto (este archivo)
├── README.md                   # Manual de usuario para edición de datos y reemplazo de assets
├── .gitignore                  # Exclusiones estándar de SO, editores y entorno
├── html5/
│   ├── pagina_examenes.html    # Plantilla base para requisitos de grados Kyu / Dan
│   └── pagina_katas.html       # Plantilla base para catálogo de katas Shotokan
├── css/
│   ├── variables.css           # Design tokens (colores, tipografía, espaciado, sombras)
│   ├── estilos_generales.css   # Layout principal, navbar, hero, secciones, tarjetas, tabla, footer
│   ├── botones.css             # Botones CTA rojos, secundarios, hover y botón flotante WhatsApp
│   └── responsivo.css          # Media queries para tablets y dispositivos móviles
├── js/
│   ├── horarios.js             # Carga de JSON, renderizado de tabla y cálculo de estatus diario
│   ├── botones.js              # Menú móvil, validación de formulario y enlaces a WhatsApp
│   └── navegacion.js           # Scroll suave y resaltado de sección activa en navbar
├── data/
│   ├── config_dojo.json        # Datos generales del dojo, contacto, Sensei y Dojo Kun
│   ├── horarios.json           # Horarios semanales oficiales
│   └── dias_inhabiles.json     # Puentes oficiales, Semana Mayor y periodo vacacional de diciembre
└── assets/
    ├── img/                    # Imágenes SVG/placeholders del Hero y del Sensei
    └── icons/                  # Logotipo SVG minimalista y favicon
```

---

## Registro de Avances
- **[2026-12-05] Paso 1 — Memoria y Configuración Base:** Creados `AGENT.md`, `CONTEXT.md`, `README.md` y `.gitignore`.
- **[2026-12-05] Paso 2 — Datos JSON y Recursos SVG:**
  - Creados `/data/config_dojo.json` (identidad del dojo, Durango, Sensei, 5 principios del Dojo Kun, contacto y mapa), `/data/horarios.json` (LMV, MJ, Sábado sin entrenamiento y Domingo Cintos Avanzados) y `/data/dias_inhabiles.json` (puentes oficiales 2026, Semana Mayor y vacaciones del 18 al 31 de diciembre).
  - Generados gráficos SVG provisionales en `/assets/img/hero_dojo.svg`, `/assets/img/sensei_dojo.svg`, `/assets/icons/logo_dojo.svg` y `/assets/icons/favicon.svg`.
- **[2026-12-05] Paso 3 — Estilos CSS Modulares y Páginas HTML5:**
  - Creados `/css/variables.css`, `/css/estilos_generales.css`, `/css/botones.css` y `/css/responsivo.css` siguiendo la paleta tradicional japonesa (`#FFFFFF`, `#F8F9FA`, `#111318`, `#C8102E`).
  - Construidos `/index.html` y las plantillas escalables `/html5/pagina_examenes.html` y `/html5/pagina_katas.html`.
- **[2026-12-05] Paso 4 — JavaScript Modular (Vanilla JS) y Verificación:**
  - Implementados `/js/horarios.js` (cálculo automático de estatus diario 🟢/🟡/🔴 y regla dominical siempre activa), `/js/botones.js` (hidratación desde `config_dojo.json`, menú móvil, validación de formulario y WhatsApp) y `/js/navegacion.js` (scroll suave y enlace activo).
  - Verificados 0 usos de nombres prohibidos, sintaxis válida en todos los JSON, resolución de 100% de rutas relativas, respuesta `200 OK` de los 17 archivos estáticos vía servidor HTTP local y renderizado/hidratación en Chrome headless en `index.html`, `pagina_examenes.html` y `pagina_katas.html`.

---

## Lista de Pendientes Futuros (Backlog)
- [x] Completar Paso 1, Paso 2 y Paso 3: documentación, carpetas modulares, JSONs de datos, SVG placeholders, CSS, HTML y Vanilla JS.
- [ ] Reemplazar imágenes SVG provisionales en `/assets/img/` por fotografías reales del dojo y del Sensei.
- [ ] Reemplazar logotipo provisional en `/assets/icons/` por el emblema oficial del dojo.
- [ ] Actualizar teléfono de WhatsApp, correo electrónico, dirección exacta y enlace real de Google Maps en `/data/config_dojo.json`.
- [ ] Poblar `/html5/pagina_examenes.html` con el temario oficial de exámenes Kyu y Dan (Kihon, Kata, Kumite).
- [ ] Poblar `/html5/pagina_katas.html` con el catálogo de Katas Shotokan (Heian Shodan a Nidan/Sandan/Yondan/Godan y katas superiores).
- [ ] Configurar despliegue automático en GitHub Pages desde la rama `main`.
