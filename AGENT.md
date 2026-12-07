# AGENT.md — Manual de Reglas Estrictas del Proyecto

Este documento define las normas arquitectónicas, de estilo, nomenclatura y mantenimiento para el sitio web estático de **Karate-Do Tradicional Shotokan Durango**. Cualquier agente o desarrollador que trabaje en este repositorio debe respetar estas directrices sin excepción.

---

## 1. Stack Tecnológico
- **Estructura:** HTML5 semántico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- **Estilos:** CSS3 modular con variables CSS (`:root`), Flexbox y CSS Grid.
- **Interactividad:** JavaScript moderno (Vanilla JS, ES6+) cargado con `defer` o al final del documento.
- **Restricciones:** Sin frameworks pesados (React, Vue, Angular, Tailwind, Bootstrap) ni compiladores o bundlers (Webpack, Vite, Sass). El proyecto debe ejecutarse directamente como sitio estático compatible con **GitHub Pages**.

---

## 2. Regla de Nombres y Estructura de Carpetas
- **Carpetas en inglés** (estándar de la industria):
  - `/html5` — Páginas secundarias y plantillas escalables.
  - `/css` — Hojas de estilo modulares.
  - `/js` — Módulos de lógica en JavaScript puro.
  - `/data` — Archivos JSON editables con configuración, horarios y calendario.
  - `/assets` — Recursos gráficos (`/img` e `/icons`).
- **Archivos internos en español claro** para facilitar el mantenimiento manual, **excepto `index.html`** en la raíz del proyecto (requerido por GitHub Pages).
  - Ejemplos: `pagina_examenes.html`, `estilos_generales.css`, `horarios.js`, `dias_inhabiles.json`.
- **Rutas relativas:** Usar rutas relativas limpias (`./css/...`, `./data/...`, `../css/...`) para que funcione tanto en dominio raíz como en subdirectorios de GitHub Pages (`usuario.github.io/repositorio/`).

---

## 3. Identidad del Proyecto
- Nombre oficial editable en todo el código, metadatos y textos: **"Karate-Do Tradicional Shotokan Durango"**.
- Toda la información institucional (nombre, subtítulo, dirección, WhatsApp, datos del Sensei y principios del Dojo Kun) debe mantenerse centralizada y editable desde `/data/config_dojo.json`.
- Mantener un tono sobrio, respetuoso, marcial y tradicional japonés.

---

## 4. Paleta de Colores Tradicional Japonesa
Definida centralizadamente en `/css/variables.css`:
- **Blanco puro (`#FFFFFF`):** Fondo principal y tarjetas limpias.
- **Gris muy claro (`#F8F9FA`):** Alternancia de secciones para jerarquía visual sutil.
- **Negro carbón (`#111318`):** Bloques oscuros (Hero, Footer) y tipografía principal.
- **Rojo tradicional japonés (`#C8102E`):** Acentos, detalles del Dojo Kun, badges destacados y botones primarios (CTA).

---

## 5. Reglas de Negocio Clave
- **Horarios y Días Inhábiles:** Todo cálculo de estatus del día debe leerse dinámicamente desde `/data/horarios.json` y `/data/dias_inhabiles.json`.
- **Regla dominical:** Las clases de **domingo de 10:00 AM a 11:00 AM (Cintos Avanzados)** **NO se suspenden** en días festivos ni periodos vacacionales. Cuando un día inhábil o periodo vacacional afecte de lunes a sábado, la interfaz debe aclarar explícitamente que la clase dominical sigue activa.

---

## 6. Regla de Mantenimiento y Documentación
- **Actualización obligatoria de `CONTEXT.md`:** Cada vez que se complete una tarea, se resuelva un error o se realice un cambio estructural, se debe actualizar `CONTEXT.md` registrando la fecha, los cambios efectuados, los archivos tocados y el estado actualizado de pendientes.
- **Cero código muerto o rutas rotas:** Verificar siempre enlaces entre `index.html` y `/html5/*.html`, así como llamadas `fetch()` a `/data/*.json`.
