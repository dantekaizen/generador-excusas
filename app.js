// 1. Nuestra lista secreta de excusas
const excusas = [
    "Mi perro se comió el cable del internet.",
    "Me abdujeron los aliens y acaban de regresarme.",
    "Hubo una falla en la matrix y me quedé atrapado.",
    "Mi pez dorado necesitaba atención médica urgente.",
    "Me perdí en el pasillo de mi propia casa.",
    "Google se cayó y no sabía cómo buscar la dirección.",
    "Un mapache me robó las llaves del coche."
];

// 2. Buscamos el texto y el botón en el HTML
const textoExcusa = document.getElementById("excusa");
const botonGenerar = document.getElementById("boton-generar");

// 3. Le decimos al botón qué hacer cuando le hagan clic
botonGenerar.addEventListener("click", () => {
    // Genera un número aleatorio entre 0 y el total de excusas
    const indiceAleatorio = Math.floor(Math.random() * excusas.length);
    
    // Cambia el texto de la pantalla por la excusa aleatoria
    textoExcusa.textContent = excusas[indiceAleatorio];
});