/**
 * horarios.js
 * Lee /data/horarios.json y /data/dias_inhabiles.json, dibuja la tabla semanal
 * y calcula automáticamente el estatus del entrenamiento según la fecha actual.
 */

(function () {
  "use strict";

  const baseRuta = document.body.dataset.baseRuta || ".";

  /**
   * Parsea una fecha "YYYY-MM-DD" en horario local (evita desfases UTC).
   */
  function parsearFechaLocal(fechaStr) {
    const partes = fechaStr.split("-").map(Number);
    if (partes.length !== 3 || partes.some(Number.isNaN)) {
      return null;
    }
    return new Date(partes[0], partes[1] - 1, partes[2]);
  }

  /**
   * Devuelve una copia normalizada a las 00:00:00 hora local.
   */
  function normalizarFecha(fecha) {
    return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
  }

  /**
   * Convierte una fecha local a cadena "YYYY-MM-DD".
   */
  function formatearISOLocal(fecha) {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");
    return `${anio}-${mes}-${dia}`;
  }

  /**
   * Formatea una fecha legible en español de México.
   */
  function formatearFechaLegible(fecha) {
    return new Intl.DateTimeFormat("es-MX", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(fecha);
  }

  /**
   * Determina si la fecha actual coincide con un puente/día inhábil o periodo vacacional.
   */
  function evaluarCalendario(hoy, datosInhabiles) {
    const hoyNorm = normalizarFecha(hoy);
    const hoyISO = formatearISOLocal(hoyNorm);

    const vacaciones = Array.isArray(datosInhabiles.periodos_vacacionales)
      ? datosInhabiles.periodos_vacacionales
      : [];

    for (const periodo of vacaciones) {
      const inicio = parsearFechaLocal(periodo.inicio);
      const fin = parsearFechaLocal(periodo.fin);
      if (inicio && fin && hoyNorm >= inicio && hoyNorm <= fin) {
        return { tipo: "vacaciones", motivo: periodo.motivo || "Periodo vacacional" };
      }
    }

    const puentes = Array.isArray(datosInhabiles.puentes_dias_inhabiles)
      ? datosInhabiles.puentes_dias_inhabiles
      : [];

    for (const puente of puentes) {
      if (puente.fecha && puente.fecha === hoyISO) {
        return { tipo: "inhabil", motivo: puente.motivo || "Día inhábil oficial" };
      }
      if (puente.inicio && puente.fin) {
        const inicio = parsearFechaLocal(puente.inicio);
        const fin = parsearFechaLocal(puente.fin);
        if (inicio && fin && hoyNorm >= inicio && hoyNorm <= fin) {
          return { tipo: "inhabil", motivo: puente.motivo || "Día inhábil oficial" };
        }
      }
    }

    return { tipo: "normal", motivo: null };
  }

  /**
   * Actualiza la tarjeta visual de estatus del día.
   */
  function renderizarEstatusDia(hoy, datosHorarios, datosInhabiles) {
    const contenedor = document.getElementById("estatus-dia");
    const elTitulo = document.getElementById("estatus-titulo");
    const elFecha = document.getElementById("estatus-fecha");
    const elDetalle = document.getElementById("estatus-detalle");
    const elNotaDomingo = document.getElementById("estatus-nota-domingo");

    if (!contenedor || !elTitulo || !elFecha || !elDetalle || !elNotaDomingo) {
      return;
    }

    const diaSemana = hoy.getDay(); // 0 = Domingo, 6 = Sábado
    const evaluacion = evaluarCalendario(hoy, datosInhabiles);
    const bloques = Array.isArray(datosHorarios.bloques) ? datosHorarios.bloques : [];
    const bloqueHoy = bloques.find(
      (b) => Array.isArray(b.diasSemana) && b.diasSemana.includes(diaSemana)
    );

    const fechaTexto = formatearFechaLegible(hoy);
    elFecha.textContent = fechaTexto.charAt(0).toUpperCase() + fechaTexto.slice(1);

    contenedor.classList.remove(
      "estatus-dia--normal",
      "estatus-dia--inhabil",
      "estatus-dia--vacaciones"
    );
    elNotaDomingo.hidden = true;
    elNotaDomingo.textContent = "";

    const reglaDominical =
      datosInhabiles.reglaDominical ||
      "Las clases dominicales de 10:00 AM a 11:00 AM (Cintos Avanzados) NO se suspenden en días festivos ni periodos vacacionales.";

    // Regla clave: el domingo (Cintos Avanzados) SIEMPRE está activo.
    if (diaSemana === 0) {
      contenedor.classList.add("estatus-dia--normal");
      elTitulo.textContent = "🟢 Entrenamiento dominical activo (Cintos Avanzados)";
      elDetalle.textContent =
        "Hoy domingo la sesión de Cintos Avanzados se imparte normalmente de 10:00 AM a 11:00 AM.";

      if (evaluacion.tipo !== "normal") {
        elNotaDomingo.hidden = false;
        elNotaDomingo.textContent = `Aviso de calendario (${evaluacion.motivo}): ${reglaDominical}`;
      }
      return;
    }

    // Lunes a Sábado en periodo vacacional
    if (evaluacion.tipo === "vacaciones") {
      contenedor.classList.add("estatus-dia--vacaciones");
      elTitulo.textContent = "🔴 Periodo vacacional — Clases regulares suspendidas";
      elDetalle.textContent = `Motivo: ${evaluacion.motivo}. Las sesiones de lunes a sábado se encuentran en receso.`;
      elNotaDomingo.hidden = false;
      elNotaDomingo.textContent = `Importante: ${reglaDominical}`;
      return;
    }

    // Lunes a Sábado en puente o día inhábil
    if (evaluacion.tipo === "inhabil") {
      contenedor.classList.add("estatus-dia--inhabil");
      elTitulo.textContent = "🟡 Día inhábil entre semana — Clases regulares suspendidas";
      elDetalle.textContent = `Motivo: ${evaluacion.motivo}. Hoy no hay entrenamiento regular.`;
      elNotaDomingo.hidden = false;
      elNotaDomingo.textContent = `Importante: ${reglaDominical}`;
      return;
    }

    // Día normal de lunes a sábado
    contenedor.classList.add("estatus-dia--normal");

    if (diaSemana === 6 || !bloqueHoy || !bloqueHoy.sesiones || bloqueHoy.sesiones.length === 0) {
      elTitulo.textContent = "🟢 Calendario activo — Sábado sin entrenamiento regular";
      elDetalle.textContent =
        "Los sábados no hay entrenamiento regular. El domingo continúa la sesión de Cintos Avanzados (10:00 AM - 11:00 AM) y el lunes retomamos clases regulares.";
      return;
    }

    const resumenClases = bloqueHoy.sesiones
      .map((s) => `${s.hora} (${s.categoria})`)
      .join(" • ");

    elTitulo.textContent = "🟢 Entrenamiento normal hoy";
    elDetalle.textContent = `Clases programadas para hoy: ${resumenClases}.`;
  }

  /**
   * Dibuja la tabla de horarios semanales usando DOM seguro.
   */
  function renderizarTablaHorarios(hoy, datosHorarios) {
    const tbody = document.getElementById("tabla-horarios-body");
    const notaGeneral = document.getElementById("horarios-nota-general");
    if (!tbody) return;

    const diaSemana = hoy.getDay();
    const bloques = Array.isArray(datosHorarios.bloques) ? datosHorarios.bloques : [];

    tbody.innerHTML = "";

    bloques.forEach((bloque) => {
      const tr = document.createElement("tr");
      const esHoy = Array.isArray(bloque.diasSemana) && bloque.diasSemana.includes(diaSemana);
      const esDomingo = bloque.id === "domingo" || (Array.isArray(bloque.diasSemana) && bloque.diasSemana.includes(0));

      if (esHoy) tr.classList.add("fila-hoy");
      if (esDomingo) tr.classList.add("fila-domingo");

      // Columna 1: Días
      const tdDias = document.createElement("td");
      const divDia = document.createElement("div");
      divDia.className = "dia-nombre";

      const spanNombre = document.createElement("span");
      spanNombre.textContent = bloque.dias;
      divDia.appendChild(spanNombre);

      if (esHoy) {
        const badgeHoy = document.createElement("span");
        badgeHoy.className = "badge-hoy";
        badgeHoy.textContent = "Hoy";
        divDia.appendChild(badgeHoy);
      }

      tdDias.appendChild(divDia);
      tr.appendChild(tdDias);

      // Columna 2: Sesiones y notas
      const tdSesiones = document.createElement("td");

      if (Array.isArray(bloque.sesiones) && bloque.sesiones.length > 0) {
        const lista = document.createElement("div");
        lista.className = "sesiones-lista";

        bloque.sesiones.forEach((sesion) => {
          const item = document.createElement("div");
          item.className = "sesion-item";

          const spanHora = document.createElement("span");
          spanHora.className = "sesion-hora";
          spanHora.textContent = sesion.hora;

          const spanCat = document.createElement("span");
          spanCat.className = "sesion-categoria";
          if (bloque.siempreActivo) {
            spanCat.classList.add("sesion-categoria--avanzados");
          }
          spanCat.textContent = sesion.categoria;

          item.appendChild(spanHora);
          item.appendChild(spanCat);

          if (sesion.descripcion) {
            const pDesc = document.createElement("p");
            pDesc.className = "sesion-desc";
            pDesc.textContent = sesion.descripcion;
            item.appendChild(pDesc);
          }

          lista.appendChild(item);
        });

        tdSesiones.appendChild(lista);

        if (bloque.nota) {
          const pNota = document.createElement("p");
          pNota.className = "nota-domingo";
          pNota.textContent = `* ${bloque.nota}`;
          tdSesiones.appendChild(pNota);
        }
      } else {
        const spanSin = document.createElement("span");
        spanSin.className = "sin-entrenamiento";
        spanSin.textContent = bloque.nota || "Sin entrenamiento.";
        tdSesiones.appendChild(spanSin);
      }

      tr.appendChild(tdSesiones);
      tbody.appendChild(tr);
    });

    if (notaGeneral && datosHorarios.notaGeneral) {
      notaGeneral.textContent = datosHorarios.notaGeneral;
    }
  }

  /**
   * Inicializa la carga de JSONs de horarios y días inhábiles.
   */
  async function inicializarHorarios() {
    const tbody = document.getElementById("tabla-horarios-body");
    const estatusEl = document.getElementById("estatus-dia");
    if (!tbody && !estatusEl) return;

    try {
      const [respHorarios, respInhabiles] = await Promise.all([
        fetch(`${baseRuta}/data/horarios.json`),
        fetch(`${baseRuta}/data/dias_inhabiles.json`)
      ]);

      if (!respHorarios.ok || !respInhabiles.ok) {
        throw new Error("No se pudieron cargar los archivos JSON de horarios.");
      }

      const [datosHorarios, datosInhabiles] = await Promise.all([
        respHorarios.json(),
        respInhabiles.json()
      ]);

      const hoy = new Date();
      renderizarEstatusDia(hoy, datosHorarios, datosInhabiles);
      renderizarTablaHorarios(hoy, datosHorarios);
    } catch (error) {
      console.error("Error en horarios.js:", error);
      const elTitulo = document.getElementById("estatus-titulo");
      const elDetalle = document.getElementById("estatus-detalle");
      if (elTitulo && elDetalle) {
        elTitulo.textContent = "Consulta los horarios semanales";
        elDetalle.textContent =
          "Para activar la lectura automática de archivos JSON en local, abre el proyecto mediante un servidor HTTP o en GitHub Pages.";
      }
    }
  }

  document.addEventListener("DOMContentLoaded", inicializarHorarios);
})();
