//Funcion que aplica el estilo a la opcion seleccionada en el menu responsivo
function seleccionar(link) {
  var opciones = document.querySelectorAll("#links a");
  opciones[0].className = "";
  opciones[1].className = "";
  opciones[2].className = "";
  opciones[3].className = "";
  opciones[4].className = "";
  opciones[5].className = "";
  link.className = "seleccionado";

  //Hacemos desaparecer el menu una vez se ha seleccionado
  var x = document.getElementById("nav");
  x.className = "";
}

//Funcion que muestra el menu responsive
function responsiveMenu() {
  var x = document.getElementById("nav");
  if (x.className == "") {
    x.className = "responsive";
  } else {
    x.className = "";
  }
}

//Evento para cambiar el color de la opcion en el nav
document.addEventListener("DOMContentLoaded", function () {
  // Obtén todas las secciones de tu página
  const sections = document.querySelectorAll("section");

  // Función para determinar la sección visible
  function detectVisibleSection() {
    const windowHeight = window.innerHeight;
    const scrollPosition = window.scrollY;
    const scrollBottom = scrollPosition + windowHeight;
  
    let maxVisibleArea = 0;
    let mostVisibleSection = null;
  
    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.clientHeight;
      
      // Calcular el área visible de la sección
      const visibleTop = Math.max(sectionTop, scrollPosition);
      const visibleBottom = Math.min(sectionBottom, scrollBottom);
      const visibleHeight = visibleBottom - visibleTop;
      
      if (visibleHeight > maxVisibleArea) {
        maxVisibleArea = visibleHeight;
        mostVisibleSection = section;
      }
    }
  
    if (mostVisibleSection) {
      // La sección con el área más grande visible es la más visible
      const sectionId = mostVisibleSection.id;
      
      // Encuentra el enlace correspondiente con el atributo href
      const link = document.querySelector(`#links a[href="#${sectionId}"]`);
      
      if (link) {
        // Llama a la función seleccionar(link)
        seleccionar(link);
      }
    }
  }

  // Agrega un evento scroll para llamar a la función
  window.addEventListener("scroll", detectVisibleSection);

  // Llama a la función una vez al cargar la página para determinar la sección inicial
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
    visorPie.textContent = capturas[indice].alt + " (" + (indice + 1) + " de " + capturas.length + ")";
  }

  document.querySelectorAll("[data-galeria]").forEach(function (galeria) {
    const principal = galeria.querySelector(".galeria-principal");
    const minis = galeria.querySelectorAll(".galeria-mini");

    minis.forEach(function (mini) {
      mini.addEventListener("click", function () {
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

// Función para timeline
function seleccionar(link) {
  var opciones = document.querySelectorAll("#links a");
  opciones.forEach(function(opcion) {
    opcion.className = "";
  });
  link.className = "seleccionado";

  // Oculta menú responsive al hacer clic
  var x = document.getElementById("nav");
  x.className = "";
}
