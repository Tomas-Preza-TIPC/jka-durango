/**
 * navegacion.js
 * Controla el scroll suave entre secciones, la sombra del navbar al hacer scroll
 * y el resaltado dinámico del enlace activo según la sección visible.
 */

(function () {
  "use strict";

  function inicializarSombraNavbar() {
    const navbar = document.getElementById("navbar");
    if (!navbar) return;

    function actualizarSombra() {
      if (window.scrollY > 12) {
        navbar.classList.add("navbar--con-sombra");
      } else {
        navbar.classList.remove("navbar--con-sombra");
      }
    }

    actualizarSombra();
    window.addEventListener("scroll", actualizarSombra, { passive: true });
  }

  function inicializarScrollSuave() {
    const enlacesInternos = document.querySelectorAll('a[href^="#"]');
    const navbar = document.getElementById("navbar");

    enlacesInternos.forEach((enlace) => {
      enlace.addEventListener("click", (evento) => {
        const destinoId = enlace.getAttribute("href");
        if (!destinoId || destinoId === "#") return;

        const seccionDestino = document.querySelector(destinoId);
        if (!seccionDestino) return;

        evento.preventDefault();
        const alturaNavbar = navbar ? navbar.offsetHeight : 76;
        const posicionTop =
          seccionDestino.getBoundingClientRect().top + window.scrollY - alturaNavbar + 2;

        window.scrollTo({
          top: Math.max(0, posicionTop),
          behavior: "smooth"
        });
      });
    });
  }

  function inicializarResaltadoActivo() {
    const enlaces = Array.from(document.querySelectorAll(".navbar__enlace"));
    const secciones = enlaces
      .map((enlace) => {
        const href = enlace.getAttribute("href");
        if (!href || !href.startsWith("#")) return null;
        return document.querySelector(href);
      })
      .filter(Boolean);

    if (secciones.length === 0) return;

    function activarEnlacePorId(id) {
      enlaces.forEach((enlace) => {
        const coincide = enlace.getAttribute("href") === `#${id}`;
        enlace.classList.toggle("activo", coincide);
      });
    }

    if ("IntersectionObserver" in window) {
      const observador = new IntersectionObserver(
        (entradas) => {
          entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
              activarEnlacePorId(entrada.target.id);
            }
          });
        },
        {
          rootMargin: "-35% 0px -55% 0px",
          threshold: 0.01
        }
      );

      secciones.forEach((seccion) => observador.observe(seccion));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    inicializarSombraNavbar();
    inicializarScrollSuave();
    inicializarResaltadoActivo();
  });
})();
