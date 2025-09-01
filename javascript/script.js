// Cantidad de estrellas
const NUM_STARS = 100;

function main() {

  function createStarsBackground() {
    const container = document.getElementById("star-sky");

    if (!container) return

    /* Si existen estrellas y ocurre un resize, se borran las entrellas existentes antes de crear nuevas */
    if (container.childElementCount > 0) container.textContent = ""

      for (let i = 0; i < NUM_STARS; i++) {
        /* se crea un elemento star con el estilo del css*/
        let star = document.createElement("div");
        star.classList.add("star");

        // posicion aleatoria en viewport - coordenadas aleatorias
        /* numero entre 0 y 1, por la altura o ancho de la pantalla*/
        star.style.top = Math.random() * window.innerHeight + "px";
        star.style.left = Math.random() * window.innerWidth + "px";

        // tamaño aleatorio (entre 1 y 3px)
        let size = Math.random() * 2 + 1;
        star.style.width = size + "px";
        star.style.height = size + "px";

        // retraso aleatorio para la animación, entre 0-5s(parpadeo desfasado), evita que parpadeen al mismo tiempo
        star.style.animationDelay = Math.random() * 5 + "s";

        // agrega la estrella al container
        container.appendChild(star);
      }
  }

  /* si cambia el tamano de la pantalla, se vuelve a ejecutar la funcion que crea las estrellas*/
  window.addEventListener('resize', createStarsBackground)
  createStarsBackground()
}

main();


