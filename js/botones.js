/**
 * botones.js
 * Carga configuración editable desde /data/config_dojo.json, controla el menú móvil,
 * acciones de botones CTA, validación del formulario y redirección prellenada a WhatsApp.
 */

(function () {
  "use strict";

  const baseRuta = document.body.dataset.baseRuta || ".";
  let numeroWhatsApp = "5216180000000";
  let nombreDojoActual = "Karate-Do Tradicional Shotokan Durango";

  /**
   * Normaliza un número telefónico dejando únicamente dígitos.
   */
  function limpiarTelefono(valor) {
    return String(valor || "").replace(/\D/g, "");
  }

  /**
   * Construye enlace oficial de WhatsApp con mensaje prellenado.
   */
  function construirUrlWhatsApp(mensaje) {
    const telefonoLimpio = limpiarTelefono(numeroWhatsApp) || "5216180000000";
    return `https://wa.me/${telefonoLimpio}?text=${encodeURIComponent(mensaje)}`;
  }

  /**
   * Hidrata los textos, Sensei, Dojo Kun y enlaces desde config_dojo.json.
   */
  async function cargarConfiguracionDojo() {
    try {
      const resp = await fetch(`${baseRuta}/data/config_dojo.json`);
      if (!resp.ok) return;

      const config = await resp.json();

      if (config.nombreDojo) {
        nombreDojoActual = config.nombreDojo;
        document.querySelectorAll('[data-config="nombreDojo"]').forEach((el) => {
          el.textContent = config.nombreDojo;
        });
      }

      if (config.etiquetaHero) {
        const el = document.querySelector('[data-config="etiquetaHero"]');
        if (el) el.textContent = config.etiquetaHero;
      }

      if (config.tituloHero) {
        const el = document.querySelector('[data-config="tituloHero"]');
        if (el) el.textContent = config.tituloHero;
      }

      if (config.subtituloHero) {
        const el = document.querySelector('[data-config="subtituloHero"]');
        if (el) el.textContent = config.subtituloHero;
      }

      // Datos del Sensei
      if (config.sensei) {
        const elTitulo = document.getElementById("sensei-titulo");
        const elNombre = document.getElementById("sensei-nombre");
        const elGrado = document.getElementById("sensei-grado");
        const elSemblanza = document.getElementById("sensei-semblanza");
        const elImagen = document.getElementById("sensei-imagen");

        if (elTitulo && config.sensei.titulo) elTitulo.textContent = config.sensei.titulo;
        if (elNombre && config.sensei.nombre) elNombre.textContent = config.sensei.nombre;
        if (elGrado && config.sensei.grado) elGrado.textContent = config.sensei.grado;
        if (elSemblanza && config.sensei.semblanza) elSemblanza.textContent = config.sensei.semblanza;
        if (elImagen && config.sensei.imagen && baseRuta === ".") {
          elImagen.src = config.sensei.imagen;
        }
      }

      // Los 5 principios del Dojo Kun
      const listaDojoKun = document.getElementById("dojo-kun-lista");
      if (listaDojoKun && Array.isArray(config.dojoKun) && config.dojoKun.length > 0) {
        listaDojoKun.innerHTML = "";
        config.dojoKun.forEach((item, idx) => {
          const li = document.createElement("li");
          li.className = "dojo-kun__item";

          const spanNum = document.createElement("span");
          spanNum.className = "dojo-kun__numero";
          spanNum.textContent = item.numero || String(idx + 1).padStart(2, "0");

          const divTexto = document.createElement("div");

          const pPrincipio = document.createElement("p");
          pPrincipio.className = "dojo-kun__principio";
          pPrincipio.textContent = item.principio;

          const pDetalle = document.createElement("p");
          pDetalle.className = "dojo-kun__detalle";
          pDetalle.textContent = item.detalle;

          divTexto.appendChild(pPrincipio);
          divTexto.appendChild(pDetalle);
          li.appendChild(spanNum);
          li.appendChild(divTexto);
          listaDojoKun.appendChild(li);
        });
      }

      // Ubicación y contacto
      if (config.ubicacion) {
        const elDir = document.getElementById("contacto-direccion");
        const elBtnMaps = document.getElementById("btn-google-maps");
        const elMapaIframe = document.getElementById("mapa-iframe");

        if (elDir && config.ubicacion.direccion) elDir.textContent = config.ubicacion.direccion;
        if (elBtnMaps && config.ubicacion.mapaUrl) elBtnMaps.href = config.ubicacion.mapaUrl;
        if (elMapaIframe && config.ubicacion.mapaEmbed) elMapaIframe.src = config.ubicacion.mapaEmbed;
      }

      if (config.contacto) {
        if (config.contacto.whatsapp) {
          numeroWhatsApp = config.contacto.whatsapp;
        }

        const elTel = document.getElementById("contacto-telefono");
        const elCorreo = document.getElementById("contacto-correo");
        const elHorario = document.getElementById("contacto-horario");

        if (elTel && config.contacto.telefonoVisible) elTel.textContent = config.contacto.telefonoVisible;
        if (elCorreo && config.contacto.correo) elCorreo.textContent = config.contacto.correo;
        if (elHorario && config.contacto.horarioAtencion) elHorario.textContent = config.contacto.horarioAtencion;
      }

      // Actualizar enlace flotante de WhatsApp
      const btnFlotante = document.getElementById("btn-whatsapp-flotante");
      if (btnFlotante) {
        btnFlotante.href = construirUrlWhatsApp(
          `Hola, me gustaría solicitar información sobre las clases en ${nombreDojoActual}.`
        );
      }
    } catch (error) {
      console.error("Error cargando config_dojo.json:", error);
    }
  }

  /**
   * Inicializa el menú hamburguesa para dispositivos móviles.
   */
  function inicializarMenuMovil() {
    const btnMenu = document.getElementById("btn-menu-movil");
    const menu = document.getElementById("navbar-menu");
    if (!btnMenu || !menu) return;

    function cerrarMenu() {
      menu.classList.remove("abierto");
      btnMenu.setAttribute("aria-expanded", "false");
    }

    btnMenu.addEventListener("click", () => {
      const estaAbierto = menu.classList.toggle("abierto");
      btnMenu.setAttribute("aria-expanded", String(estaAbierto));
    });

    menu.querySelectorAll("a").forEach((enlace) => {
      enlace.addEventListener("click", cerrarMenu);
    });

    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape") {
        cerrarMenu();
      }
    });
  }

  /**
   * Conecta los botones CTA ("Clase Muestra", "Solicitar información") con el formulario.
   */
  function inicializarBotonesCTA() {
    const botonesCTA = document.querySelectorAll("[data-cta]");
    const inputNombre = document.getElementById("nombre-completo");
    const inputMensaje = document.getElementById("mensaje-contacto");

    botonesCTA.forEach((boton) => {
      boton.addEventListener("click", () => {
        const tipo = boton.dataset.cta;
        if (inputMensaje && !inputMensaje.value.trim()) {
          inputMensaje.value =
            tipo === "clase-muestra"
              ? "Hola, me gustaría agendar una clase muestra en el dojo."
              : "Hola, solicito información sobre horarios, costos e inscripciones.";
        }
        if (inputNombre) {
          setTimeout(() => inputNombre.focus({ preventScroll: true }), 450);
        }
      });
    });
  }

  /**
   * Valida el formulario de contacto y abre WhatsApp con el mensaje prellenado.
   */
  function inicializarFormulario() {
    const formulario = document.getElementById("formulario-contacto");
    const feedback = document.getElementById("formulario-feedback");
    if (!formulario || !feedback) return;

    function mostrarFeedback(texto, tipo, urlOpcional) {
      feedback.className = `formulario__feedback visible formulario__feedback--${tipo}`;
      feedback.textContent = texto;

      if (urlOpcional) {
        const salto = document.createTextNode(" ");
        const enlace = document.createElement("a");
        enlace.href = urlOpcional;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
        enlace.style.textDecoration = "underline";
        enlace.style.fontWeight = "700";
        enlace.textContent = "Abrir WhatsApp aquí";
        feedback.appendChild(salto);
        feedback.appendChild(enlace);
      }
    }

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const nombre = document.getElementById("nombre-completo").value.trim();
      const categoria = document.getElementById("edad-categoria").value.trim();
      const telefono = document.getElementById("telefono-whatsapp").value.trim();
      const mensaje = document.getElementById("mensaje-contacto").value.trim();

      if (nombre.length < 2) {
        mostrarFeedback("Por favor ingresa tu nombre completo.", "error");
        return;
      }

      if (!categoria) {
        mostrarFeedback("Por favor selecciona una edad o categoría.", "error");
        return;
      }

      if (limpiarTelefono(telefono).length < 7) {
        mostrarFeedback("Por favor ingresa un teléfono o WhatsApp válido.", "error");
        return;
      }

      if (mensaje.length < 5) {
        mostrarFeedback("Por favor escribe un breve mensaje con tu consulta.", "error");
        return;
      }

      const textoWhatsApp = [
        `Hola, me comunico desde el sitio web de *${nombreDojoActual}*.`,
        `• *Nombre:* ${nombre}`,
        `• *Edad o categoría:* ${categoria}`,
        `• *Teléfono / WhatsApp:* ${telefono}`,
        `• *Mensaje:* ${mensaje}`
      ].join("\n");

      const urlWhatsApp = construirUrlWhatsApp(textoWhatsApp);

      mostrarFeedback(
        "Consulta preparada correctamente. Se abrirá WhatsApp para enviar tu mensaje.",
        "ok",
        urlWhatsApp
      );

      window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
    });
  }

  /**
   * Actualiza el año del footer automáticamente.
   */
  function inicializarAnioFooter() {
    const elAnio = document.getElementById("anio-actual");
    if (elAnio) {
      elAnio.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    inicializarAnioFooter();
    inicializarMenuMovil();
    inicializarBotonesCTA();
    inicializarFormulario();
    cargarConfiguracionDojo();
  });
})();
