// 1. Elementos principales de tu página
const botonNuevo = document.getElementById("newProject");
const preview = document.querySelector(".preview");
const alien = document.querySelector(".alien");

// 2. Estado de la animación
let animando = false;
let posicionY = 0;
let direccion = 1;
let intervaloAnimacion = null;

// 3. Al tocar "+ Nuevo proyecto", activamos/pausamos una animación de flotar del alien
botonNuevo.textContent = "▶ Iniciar / Pausar animación";

botonNuevo.addEventListener("click", function () {
    if (!animando) {
            animando = true;
                    // Mueve al alien suavemente arriba y abajo
                            intervaloAnimacion = setInterval(() => {
                                        posicionY += direccion * 2;
                                                    if (posicionY > 20 || posicionY < -20) {
                                                                    direccion *= -1;
                                                                                }
                                                                                            alien.style.transform = `translateY(${posicionY}px)`;
                                                                                                    }, 30);
                                                                                                        } else {
                                                                                                                animando = false;
                                                                                                                        clearInterval(intervaloAnimacion);
                                                                                                                            }
                                                                                                                            });

                                                                                                                            // 4. Al tocar directamente al alien, da un giro rápido (útil para enfatizar una idea)
                                                                                                                            alien.style.cursor = "pointer";
                                                                                                                            alien.style.transition = "transform 0.3s ease";

                                                                                                                            alien.addEventListener("click", function () {
                                                                                                                                alien.style.transform = "scale(1.2) rotate(15deg)";
                                                                                                                                    setTimeout(() => {
                                                                                                                                            alien.style.transform = `translateY(${posicionY}px) scale(1) rotate(0deg)`;
                                                                                                                                                }, 300);
                                                                                                                                                });
                                                                                                                                                