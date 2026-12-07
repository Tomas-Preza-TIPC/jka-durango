# Karate-Do Tradicional Shotokan Durango

Sitio web estático, modular y ligero para un dojo de **Karate-Do Tradicional Shotokan** ubicado en Durango, México. Diseñado con HTML5 semántico, CSS3 modular y JavaScript puro (Vanilla JS), listo para publicarse sin compilación previa en **GitHub Pages**.

---

## Cómo funciona el proyecto

El sitio separa el **diseño** (`/css`), la **lógica** (`/js`), la **estructura** (`index.html` y `/html5`), los **recursos gráficos** (`/assets`) y los **datos editables** (`/data`).

Esto permite que puedas actualizar horarios, días festivos, teléfono de WhatsApp, datos del Sensei o principios del Dojo Kun editando únicamente archivos de texto `.json`, sin tocar el código HTML ni JavaScript.

### Vista previa local
Debido a que el navegador restringe las peticiones `fetch()` a archivos `.json` cuando se abre `index.html` con doble clic (`file://`), para probar el sitio en tu computadora levanta un servidor estático local en la raíz del proyecto:

```bash
# Con Python 3
python -m http.server 8080

# O con Node.js
npx serve .
```
Luego abre `http://localhost:8080` en tu navegador. En **GitHub Pages** funcionará automáticamente sin configuración adicional.

---

## Cómo editar datos, horarios y días inhábiles (`/data`)

Todos los textos variables y calendarios viven en la carpeta `/data/`:

1. **`/data/config_dojo.json`** — Datos generales del dojo:
   - `nombreDojo`, `subtitulo`, `ubicacion`: Nombre del dojo y ciudad.
   - `contacto.whatsapp`: Número a 10 dígitos o con lada (`5216180000000`) usado por el botón flotante y el formulario de contacto.
   - `contacto.correo`, `contacto.direccion`, `contacto.mapaUrl`: Correo electrónico, dirección física en Durango y enlace/embed de Google Maps.
   - `sensei`: Nombre, título (`"Sensei del dojo"`), grado editable (ej. `"3er Dan JKA / Cinta Negra"`) y semblanza.
   - `dojoKun`: Los 5 principios del Dojo Kun con su título y detalle.

2. **`/data/horarios.json`** — Horarios semanales:
   - Contiene los bloques por días de la semana (`Lunes, Miércoles y Viernes`, `Martes y Jueves`, `Sábados`, `Domingos`), horarios, categoría y notas especiales.
   - El bloque de **Domingos** incluye la bandera `"siempreActivo": true` y su nota aclaratoria sobre Cintos Avanzados.

3. **`/data/dias_inhabiles.json`** — Calendario anual de suspensiones:
   - `puentes_dias_inhabiles`: Lista de fechas exactas (`"YYYY-MM-DD"`) o rangos (`"inicio"` y `"fin"`) con su motivo (ej. Puentes oficiales de México).
   - `periodos_vacacionales`: Rangos como Semana Mayor de Semana Santa y vacaciones de diciembre (`18 al 31 de diciembre`).
   - **Regla automática:** El script `/js/horarios.js` compara la fecha actual del navegador contra este archivo. Si hoy es día inhábil o periodo vacacional (de lunes a sábado), muestra el aviso correspondiente **y recuerda automáticamente que la clase dominical de 10:00 AM a 11:00 AM para Cintos Avanzados no se suspende**.

---

## Dónde reemplazar las imágenes y el logotipo (`/assets`)

Actualmente el proyecto incluye ilustraciones SVG provisionales de alta nitidez. Para usar tus fotografías y logotipo oficiales, coloca o reemplaza los archivos en las siguientes rutas exactas:

| Recurso | Ruta actual (provisional) | Recomendación al reemplazar |
| :--- | :--- | :--- |
| **Imagen principal del Hero** | `/assets/img/hero_dojo.svg` | Foto horizontal o cuadrada del dojo/entrenamiento (ej. `hero_dojo.jpg` o `.webp`, min. `1200x900px`) y actualizar la ruta en `index.html` si cambia la extensión. |
| **Foto del Sensei** | `/assets/img/sensei_dojo.svg` | Retrato vertical o cuadrado del Sensei en karategi (ej. `sensei_dojo.jpg` o `.webp`, min. `600x700px`) y actualizar la ruta en `index.html` si cambia la extensión. |
| **Logotipo del Dojo** | `/assets/icons/logo_dojo.svg` | Logotipo oficial en SVG o PNG con fondo transparente (`logo_dojo.svg` o `.png`). |
| **Favicon (ícono de pestaña)** | `/assets/icons/favicon.svg` | Ícono cuadrado en SVG o PNG (`32x32` o `64x64`). |

---

## Despliegue en GitHub Pages

1. Sube el repositorio a GitHub.
2. Ve a **Settings → Pages** en tu repositorio.
3. En **Source**, selecciona `Deploy from a branch`, elige la rama `main` y la carpeta `/ (root)`.
4. Guarda los cambios; en unos minutos tu sitio estará en línea.
