// Mensaje de bienvenida
console.log("Bienvenido a mi portafolio profesional");

// Cambiar texto de un párrafo
const btnCambiar = document.getElementById('btn-cambiar-texto');
const parrafoBio = document.getElementById('parrafo-bio');

btnCambiar.addEventListener('click', () => {
    parrafoBio.textContent = "¡Gracias por interesarte en mi perfil! He trabajado con Python, PHP y ahora estoy dominando el desarrollo Frontend con CSS Grid y Flexbox.";
    btnCambiar.style.display = 'none'; // Ocultar botón después de usarlo
});

// Interacción en el formulario
const btnEnviar = document.getElementById('btn-enviar');
btnEnviar.addEventListener('click', (e) => {
    e.preventDefault();
    alert("¡Gracias por tu mensaje! Me pondré en contacto contigo pronto.");
});