// Textos que arma el script, según el idioma de la página (<html lang>)
const idioma = document.documentElement.lang.startsWith("en") ? "en" : "es";
const TEXTOS = {
  es: { de: "de", abrirMenu: "Abrir menú de navegación", cerrarMenu: "Cerrar menú de navegación" },
  en: { de: "of", abrirMenu: "Open navigation menu", cerrarMenu: "Close navigation menu" }
};

// Marca como activo el enlace del menú recibido y desmarca los demás
function seleccionar(link) {
  document.querySelectorAll("#links a").forEach(function (opcion) {
    opcion.classList.toggle("seleccionado", opcion === link);
  });
}

// Menú desplegable en pantallas angostas
function abrirCerrarMenu() {
  const nav = document.getElementById("nav");
  const boton = document.getElementById("icono-nav");
  const abierto = nav.classList.toggle("responsive");
  boton.setAttribute("aria-expanded", String(abierto));
  boton.setAttribute("aria-label", abierto ? TEXTOS[idioma].cerrarMenu : TEXTOS[idioma].abrirMenu);
}

function cerrarMenu() {
  const nav = document.getElementById("nav");
  const boton = document.getElementById("icono-nav");
  nav.classList.remove("responsive");
  boton.setAttribute("aria-expanded", "false");
  boton.setAttribute("aria-label", TEXTOS[idioma].abrirMenu);
}

// El script se carga con defer; DOMContentLoaded sigue siendo el punto de arranque
document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("section");
  let seccionActiva = null;
  let pendiente = false;
  const enlaceIdioma = document.querySelector("[data-idioma]");
  const baseIdioma = enlaceIdioma ? enlaceIdioma.getAttribute("href").split("#")[0] : "";

  // Marca en el menú la sección con más área visible; solo actúa si cambió
  function detectVisibleSection() {
    pendiente = false;
    const scrollPosition = window.scrollY;
    const scrollBottom = scrollPosition + window.innerHeight;
    let maxVisibleArea = 0;
    let mostVisibleSection = null;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.clientHeight;
      const visibleHeight = Math.min(sectionBottom, scrollBottom) - Math.max(sectionTop, scrollPosition);
      if (visibleHeight > maxVisibleArea) {
        maxVisibleArea = visibleHeight;
        mostVisibleSection = section;
      }
    });

    if (!mostVisibleSection || mostVisibleSection === seccionActiva) return;
    seccionActiva = mostVisibleSection;
    const link = document.querySelector('#links a[href="#' + mostVisibleSection.id + '"]');
    if (link) seleccionar(link);

    // El selector de idioma lleva a la misma sección en la otra versión
    if (enlaceIdioma) enlaceIdioma.href = baseIdioma + "#" + mostVisibleSection.id;
  }

  // A lo sumo un cálculo por fotograma, en lugar de uno por cada evento de scroll
  window.addEventListener("scroll", function () {
    if (pendiente) return;
    pendiente = true;
    window.requestAnimationFrame(detectVisibleSection);
  }, { passive: true });

  document.getElementById("icono-nav").addEventListener("click", abrirCerrarMenu);

  document.querySelectorAll("#links a").forEach(function (link) {
    link.addEventListener("click", function () {
      seleccionar(link);
      cerrarMenu();
    });
  });

  detectVisibleSection();
  iniciarGalerias();
});

// Galerías de proyectos: miniaturas que cambian la imagen principal y visor ampliado compartido
function iniciarGalerias() {
  const visor = document.getElementById("visor");
  if (!visor) return;

  const visorImg = visor.querySelector(".visor-img");
  const visorPie = visor.querySelector(".visor-pie");
  let capturas = [];
  let indice = 0;

  function capturasDe(galeria) {
    return Array.from(galeria.querySelectorAll(".galeria-mini")).map(function (mini) {
      return { src: mini.dataset.src, alt: mini.dataset.alt };
    });
  }

  function mostrarEnVisor(i) {
    indice = (i + capturas.length) % capturas.length;
    visorImg.src = capturas[indice].src;
    visorImg.alt = capturas[indice].alt;
    visorPie.textContent = capturas[indice].alt + " (" + (indice + 1) + " " + TEXTOS[idioma].de + " " + capturas.length + ")";
  }

  document.querySelectorAll("[data-galeria]").forEach(function (galeria) {
    const principal = galeria.querySelector(".galeria-principal");
    const minis = galeria.querySelectorAll(".galeria-mini");

    minis.forEach(function (mini, i) {
      mini.addEventListener("click", function () {
        // Sin imagen principal (capturas de teléfono): la captura pulsada se abre en el visor
        if (!principal) {
          capturas = capturasDe(galeria);
          mostrarEnVisor(i);
          visor.showModal();
          return;
        }
        principal.src = mini.dataset.src;
        principal.alt = mini.dataset.alt;
        minis.forEach(function (m) {
          m.classList.remove("activa");
          m.setAttribute("aria-pressed", "false");
        });
        mini.classList.add("activa");
        mini.setAttribute("aria-pressed", "true");
      });
    });

    const tarjeta = galeria.closest(".proyecto-card");
    const boton = tarjeta && tarjeta.querySelector("[data-abrir-galeria]");
    if (boton) {
      boton.addEventListener("click", function () {
        capturas = capturasDe(galeria);
        mostrarEnVisor(0);
        visor.showModal();
      });
    }
  });

  visor.querySelector(".visor-anterior").addEventListener("click", function () {
    mostrarEnVisor(indice - 1);
  });
  visor.querySelector(".visor-siguiente").addEventListener("click", function () {
    mostrarEnVisor(indice + 1);
  });
  visor.querySelector(".visor-cerrar").addEventListener("click", function () {
    visor.close();
  });

  // Flechas del teclado para pasar de captura; Escape ya lo maneja <dialog>
  visor.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") mostrarEnVisor(indice - 1);
    if (e.key === "ArrowRight") mostrarEnVisor(indice + 1);
  });

  // Clic fuera de la imagen (sobre el fondo del diálogo) cierra el visor
  visor.addEventListener("click", function (e) {
    if (e.target === visor || e.target === visor.querySelector(".visor-contenido")) {
      visor.close();
    }
  });
}
