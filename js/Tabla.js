const botonesFiltro = document.querySelectorAll(".filtro-btn");
const filasDestino = document.querySelectorAll("tbody tr");

botonesFiltro.forEach(function (boton) {
    boton.addEventListener("click", function () {
        const filtro = boton.dataset.filtro;

        botonesFiltro.forEach(function (b) {
            b.classList.remove("activo-filtro");
        });
        boton.classList.add("activo-filtro");

        filasDestino.forEach(function (fila) {
            const tipo = fila.dataset.tipo;
            const estado = fila.dataset.estado;

            const coincide =
                filtro === "todos" ||
                (filtro === "nacional" && tipo === "nacional") ||
                (filtro === "internacional" && tipo === "internacional") ||
                (filtro === "disponible" && estado === "disponible");

            fila.style.display = coincide ? "" : "none";
        });
    });
});