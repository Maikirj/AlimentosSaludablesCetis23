function respuesta(num, opcion) {
  let resultado;

  if (num === 1) {
    resultado = document.getElementById("resultado1");
    if (opcion === "Correcta") {
      resultado.textContent = "✅ Correcto: las enfermedades metabólicas son trastornos en el procesamiento de nutrientes.";
      resultado.style.color = "green";
      resultado.style.animation = "bounce 0.6s";
    } else {
      resultado.textContent = "❌ Incorrecto, intenta de nuevo.";
      resultado.style.color = "red";
      resultado.style.animation = "shake 0.6s";
    }
  }

  if (num === 2) {
    resultado = document.getElementById("resultado2");
    if (opcion === "Correcta") {
      resultado.textContent = "✅ Correcto: diabetes tipo 2, obesidad, hipertensión y cardiovasculares son ejemplos.";
      resultado.style.color = "green";
      resultado.style.animation = "bounce 0.6s";
    } else {
      resultado.textContent = "❌ Incorrecto, intenta de nuevo.";
      resultado.style.color = "red";
      resultado.style.animation = "shake 0.6s";
    }
  }
}

/* Animaciones extra */
const style = document.createElement("style");
style.textContent = `
@keyframes bounce {
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

@keyframes shake {
  0% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  75% { transform: translateX(-5px); }
  100% { transform: translateX(0); }
}
`;
document.head.appendChild(style);

function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('show');
}

