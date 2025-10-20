//Cambia de sesión
document.addEventListener("DOMContentLoaded", function () {
  const btnSesion = document.getElementById("btnSesion");

  btnSesion.addEventListener("click", function () {
    if (btnSesion.textContent === "Iniciar sesión") {
      btnSesion.textContent = "Cerrar sesión";
    } else {
      btnSesion.textContent = "Iniciar sesión";
    }
  });
});

//Oculta botón
document.addEventListener("DOMContentLoaded", function () {
  const btnDefinicion = document.getElementById("btnDefinicion");

  btnDefinicion.addEventListener("click", function () {
    btnDefinicion.style.display = "none";
  });
});

//Da alerta al dar "Me gusta" y aumenta contador
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".btnMg").forEach((boton) => {
    boton.addEventListener("click", () => {
      const contenedor = boton.closest("div");
      const titulo = contenedor.querySelector("h2").textContent;
      alert(`¡Te gustó la definición de "${titulo}"!`);
      const contador = boton.querySelector("span");
      contador.textContent = (parseInt(contador.textContent) || 0) + 1;
    });
  });
});
